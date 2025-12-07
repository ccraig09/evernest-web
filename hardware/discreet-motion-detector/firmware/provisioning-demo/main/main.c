#include <inttypes.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>

#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#include "esp_err.h"
#include "esp_event.h"
#include "esp_log.h"
#include "esp_netif.h"
#include "esp_system.h"
#include "esp_wifi.h"
#include "nvs_flash.h"

#include "wifi_provisioning/manager.h"
#include "wifi_provisioning/scheme_softap.h"

static const char *TAG = "dmotion-prov";

typedef enum {
    DMOTION_STATE_IDLE = 0,
    DMOTION_STATE_PROVISIONING,
    DMOTION_STATE_STA_CONNECTING,
    DMOTION_STATE_STA_CONNECTED,
    DMOTION_STATE_FAILOVER,
} dmotion_state_t;

static dmotion_state_t s_state = DMOTION_STATE_IDLE;
static TaskHandle_t s_publish_task = NULL;
static bool s_prov_mgr_initialized = false;
static int s_sta_retry_count = 0;
static int s_publish_failures = 0;
static uint32_t s_publish_counter = 0;

static void start_wifi_station(void);
static void begin_provisioning_cycle(bool force_new_credentials);

static const char *state_to_string(dmotion_state_t state) {
    switch (state) {
    case DMOTION_STATE_IDLE:
        return "idle";
    case DMOTION_STATE_PROVISIONING:
        return "provisioning";
    case DMOTION_STATE_STA_CONNECTING:
        return "sta_connecting";
    case DMOTION_STATE_STA_CONNECTED:
        return "sta_connected";
    case DMOTION_STATE_FAILOVER:
        return "failover";
    default:
        return "unknown";
    }
}

static void set_state(dmotion_state_t new_state) {
    if (s_state == new_state) {
        return;
    }
    s_state = new_state;
    ESP_LOGI(TAG, "state → %s", state_to_string(new_state));
}

static void provisioning_mgr_init(void) {
    if (s_prov_mgr_initialized) {
        return;
    }
    wifi_prov_mgr_config_t config = {
        .scheme = wifi_prov_scheme_softap,
        .scheme_event_handler = WIFI_PROV_EVENT_HANDLER_NONE,
    };
    ESP_ERROR_CHECK(wifi_prov_mgr_init(config));
    s_prov_mgr_initialized = true;
}

static void provisioning_mgr_deinit(void) {
    if (!s_prov_mgr_initialized) {
        return;
    }
    wifi_prov_mgr_deinit();
    s_prov_mgr_initialized = false;
}

static void mqtt_publish_stub(const char *uri, const char *payload, bool is_primary) {
    if (!uri || strlen(uri) == 0) {
        ESP_LOGW(TAG, "MQTT stub skipped (%s unavailable)", is_primary ? "cloud" : "hub");
        if (is_primary) {
            s_publish_failures++;
        }
        return;
    }

    // Simulate deterministic failure every Nth publish on the cloud path to exercise logs.
    bool simulate_failure = is_primary &&
                            (++s_publish_counter % (CONFIG_DMOTION_FAILOVER_THRESHOLD + 1) == 0);

    if (simulate_failure) {
        s_publish_failures++;
        ESP_LOGW(TAG, "[stub] Failed to publish to %s (simulated)", uri);
    } else {
        if (is_primary) {
            s_publish_failures = 0;
        }
        ESP_LOGI(TAG, "[stub] Published to %s → %s", uri, payload);
    }
}

static void evaluate_failover_state(void) {
    if (s_publish_failures >= CONFIG_DMOTION_FAILOVER_THRESHOLD) {
        set_state(DMOTION_STATE_FAILOVER);
    } else if (s_state == DMOTION_STATE_FAILOVER && s_publish_failures == 0) {
        set_state(DMOTION_STATE_STA_CONNECTED);
    }
}

static void dual_publish_task(void *param) {
    const TickType_t delay = pdMS_TO_TICKS(CONFIG_DMOTION_DUAL_PUBLISH_INTERVAL_MS);

    while (true) {
        mqtt_publish_stub(CONFIG_DMOTION_CLOUD_BROKER_URI, "{\"event\":\"heartbeat\"}", true);
        mqtt_publish_stub(CONFIG_DMOTION_HUB_BROKER_URI, "{\"event\":\"heartbeat\"}", false);
        evaluate_failover_state();
        vTaskDelay(delay);
    }
}

static void start_dual_publish_task(void) {
    if (s_publish_task != NULL) {
        return;
    }
    BaseType_t created =
        xTaskCreate(dual_publish_task, "dual_publish", 4096, NULL, 5, &s_publish_task);
    if (created != pdPASS) {
        ESP_LOGE(TAG, "Failed to create dual_publish task");
    }
}

static void stop_dual_publish_task(void) {
    if (s_publish_task == NULL) {
        return;
    }
    vTaskDelete(s_publish_task);
    s_publish_task = NULL;
}

static void start_wifi_station(void) {
    ESP_ERROR_CHECK(esp_wifi_set_mode(WIFI_MODE_STA));
    ESP_ERROR_CHECK(esp_wifi_start());
}

static void start_provisioning_service(void) {
    provisioning_mgr_init();
    wifi_prov_security_t security = WIFI_PROV_SECURITY_1;
    wifi_prov_security1_params_t sec_params = {
        .username = (uint8_t *)CONFIG_DMOTION_PROV_SEC1_USERNAME,
        .pop = (uint8_t *)CONFIG_DMOTION_PROV_SEC1_POP,
    };

    ESP_ERROR_CHECK(wifi_prov_mgr_start_provisioning(
        security, &sec_params, CONFIG_DMOTION_PROV_SERVICE_NAME, CONFIG_DMOTION_PROV_SERVICE_KEY));
    set_state(DMOTION_STATE_PROVISIONING);
}

static void begin_provisioning_cycle(bool force_new_credentials) {
    provisioning_mgr_init();

    bool provisioned = false;
    ESP_ERROR_CHECK(wifi_prov_mgr_is_provisioned(&provisioned));
    if (force_new_credentials && provisioned) {
        ESP_LOGW(TAG, "Forcing reprovisioning after repeated STA failures");
        ESP_ERROR_CHECK(wifi_prov_mgr_reset_provisioning());
        provisioned = false;
    }

    if (!provisioned) {
        start_provisioning_service();
    } else {
        provisioning_mgr_deinit();
        start_wifi_station();
        set_state(DMOTION_STATE_STA_CONNECTING);
    }
}

static void wifi_prov_event_handler(void *arg, esp_event_base_t event_base, int32_t event_id,
                                    void *event_data) {
    switch (event_id) {
    case WIFI_PROV_START:
        ESP_LOGI(TAG, "Provisioning started");
        set_state(DMOTION_STATE_PROVISIONING);
        break;
    case WIFI_PROV_CRED_RECV:
        ESP_LOGI(TAG, "Credentials received");
        break;
    case WIFI_PROV_CRED_FAIL: {
        wifi_prov_sta_fail_reason_t *reason = (wifi_prov_sta_fail_reason_t *)event_data;
        ESP_LOGW(TAG, "Provisioning failed, reason: %d", *reason);
        break;
    }
    case WIFI_PROV_CRED_SUCCESS:
        ESP_LOGI(TAG, "Credential validation succeeded, connecting STA");
        set_state(DMOTION_STATE_STA_CONNECTING);
        break;
    case WIFI_PROV_END:
        ESP_LOGI(TAG, "Provisioning complete, stopping service");
        wifi_prov_mgr_stop_provisioning();
        provisioning_mgr_deinit();
        start_wifi_station();
        break;
    case WIFI_PROV_DEINIT:
        ESP_LOGI(TAG, "Provisioning manager deinit");
        break;
    default:
        ESP_LOGD(TAG, "Unhandled provisioning event id=%" PRId32, event_id);
        break;
    }
}

static void wifi_event_handler(void *arg, esp_event_base_t event_base, int32_t event_id,
                               void *event_data) {
    if (event_base == WIFI_EVENT && event_id == WIFI_EVENT_STA_START) {
        ESP_LOGI(TAG, "STA start → connecting");
        esp_wifi_connect();
        s_sta_retry_count = 0;
        set_state(DMOTION_STATE_STA_CONNECTING);
    } else if (event_base == WIFI_EVENT && event_id == WIFI_EVENT_STA_DISCONNECTED) {
        ESP_LOGW(TAG, "STA disconnected (retry %d/%d)", s_sta_retry_count,
                 CONFIG_DMOTION_STA_MAX_RETRY);
        stop_dual_publish_task();
        if (s_sta_retry_count < CONFIG_DMOTION_STA_MAX_RETRY) {
            esp_wifi_connect();
            s_sta_retry_count++;
            set_state(DMOTION_STATE_STA_CONNECTING);
        } else {
            ESP_LOGW(TAG, "STA retries exhausted, re-entering provisioning");
            s_sta_retry_count = 0;
            esp_wifi_stop();
            begin_provisioning_cycle(true);
        }
    } else if (event_base == WIFI_EVENT && event_id == WIFI_EVENT_AP_STACONNECTED) {
        ESP_LOGI(TAG, "Provisioning client joined SoftAP");
    }
}

static void ip_event_handler(void *arg, esp_event_base_t event_base, int32_t event_id,
                             void *event_data) {
    if (event_base == IP_EVENT && event_id == IP_EVENT_STA_GOT_IP) {
        ip_event_got_ip_t *event = (ip_event_got_ip_t *)event_data;
        ESP_LOGI(TAG, "Got IP: " IPSTR, IP2STR(&event->ip_info.ip));
        s_sta_retry_count = 0;
        s_publish_failures = 0;
        set_state(DMOTION_STATE_STA_CONNECTED);
        start_dual_publish_task();
    }
}

void app_main(void) {
    esp_err_t ret = nvs_flash_init();
    if (ret == ESP_ERR_NVS_NO_FREE_PAGES || ret == ESP_ERR_NVS_NEW_VERSION_FOUND) {
        ESP_ERROR_CHECK(nvs_flash_erase());
        ESP_ERROR_CHECK(nvs_flash_init());
    }

    ESP_ERROR_CHECK(esp_netif_init());
    ESP_ERROR_CHECK(esp_event_loop_create_default());
    ESP_ERROR_CHECK(esp_event_handler_register(WIFI_EVENT, ESP_EVENT_ANY_ID, &wifi_event_handler,
                                               NULL));
    ESP_ERROR_CHECK(
        esp_event_handler_register(IP_EVENT, IP_EVENT_STA_GOT_IP, &ip_event_handler, NULL));
    ESP_ERROR_CHECK(
        esp_event_handler_register(WIFI_PROV_EVENT, ESP_EVENT_ANY_ID, &wifi_prov_event_handler,
                                   NULL));

    esp_netif_create_default_wifi_sta();
    esp_netif_create_default_wifi_ap();

    wifi_init_config_t cfg = WIFI_INIT_CONFIG_DEFAULT();
    ESP_ERROR_CHECK(esp_wifi_init(&cfg));

    begin_provisioning_cycle(false);
}

