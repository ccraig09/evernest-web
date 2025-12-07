# D-Motion Provisioning Demo (ESP-IDF)

Firmware scaffold that mirrors Espressif’s SoftAP provisioning sample (ESP-IDF ≥5.5, ESP32-S3 target) and adds hooks for:

- Security 1 sessions (x25519 + AES-CTR) with QR/POP credentials.
- Dual MQTT publish stubs (cloud + optional Raspberry Pi hub) with failover logging.
- Auto-reprovisioning after repeated STA failures (default: 5 attempts).

## Repo Layout

```
firmware/provisioning-demo/
├── CMakeLists.txt
├── sdkconfig.defaults      # baseline settings for usb console + demo config
└── main/
    ├── CMakeLists.txt      # component registration + dependencies
    ├── Kconfig.projbuild   # custom menuconfig entries (service name, brokers, etc.)
    └── main.c              # provisioning state machine + dual publish stub
```

## Prerequisites
1. ESP-IDF installed and `IDF_PATH` exported (`. $IDF_PATH/export.sh`).  
2. Target: ESP32-S3 DevKit (USB Serial/JTAG).  
3. Optional: local Mosquitto broker running on Raspberry Pi (for hub failover demo).

## Quick Start
```bash
cd projects/discreet-motion-detector/firmware/provisioning-demo
idf.py set-target esp32s3
idf.py menuconfig      # adjust CONFIG_DMOTION_* values if needed
idf.py flash monitor
```

Important menu options (under “D-Motion Provisioning Demo Configuration”):
- **SoftAP service name / key**: what the mobile app sees during provisioning.
- **Security 1 credentials**: username + proof-of-possession for QR encoding.
- **MQTT URIs**: `mqtts://` cloud endpoint plus optional `mqtt://` hub URI.
- **Retry/failover tuning**: number of STA reconnect attempts and publish failure threshold before hub-only mode.

## Expected Flow
1. Boot checks NVS for Wi-Fi creds via `wifi_prov_mgr_is_provisioned`.  
2. If missing, starts SoftAP provisioning manager and advertises `CONFIG_DMOTION_PROV_SERVICE_NAME`.  
3. Mobile companion app connects, sends SSID/password, device reboots into STA mode.  
4. MQTT heartbeat task publishes JSON payloads to the primary broker and, if configured, the hub endpoint (stubbed logs for now).  
5. Two consecutive publish failures trigger “hub-only” state until the cloud path recovers.  
6. Five consecutive STA disconnects automatically re-enable provisioning mode and flash the status LED (hook in `main.c`).

## Next Steps
- Replace stub MQTT logging with real `esp_mqtt_client` sessions (TLS + cert storage).  
- Wire LED cues + button for user feedback (long-press to reset provisioning).  
- Integrate with the companion-app flow described in `docs/specs/provisioning-ux.md`.  
- Add unit tests via `idf.py test` once CI environment is configured.

