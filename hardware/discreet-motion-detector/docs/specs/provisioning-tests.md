# Provisioning Test & Verification Checklist

Targets ESP32-S3 provisioning firmware + companion app described in the sprint plan. Use real hardware whenever possible; simulator acceptable for app-only steps.

## Test Matrix
| ID | Scenario | Steps | Expected | Notes/Instrumentation |
|----|----------|-------|----------|-----------------------|
| T1 | First-time provisioning (SoftAP Security 1) | 1) Power on unprovisioned node. 2) Scan QR in app. 3) Join `DMotion-XXXX` SSID. 4) Submit credentials. | App reaches success screen in <120 s; node transitions to STA mode; LED pulses cyan 3x; heartbeat payload logged. | Capture timestamps for each step; verify `wifi_prov_mgr_is_provisioned=true` via UART logs. |
| T2 | Credential failure retry | 1) Provide wrong password once. 2) Re-enter correct value. | App shows friendly error copy; LED flashes magenta; second attempt succeeds without reboot. | Verify `WIFI_PROV_CRED_FAIL` reason code in logs. |
| T3 | Auto reprovision after STA retries | 1) Provision with valid router. 2) Power down router to trigger disconnects. | After `CONFIG_DMOTION_STA_MAX_RETRY` attempts, firmware stops STA, restarts provisioning, LED returns to amber breathing; app banner invites re-setup. | Use UART log for `STA retries exhausted` message. |
| T4 | Dual publish heartbeat | 1) Provision node with both cloud + hub URIs set. 2) Observe UART logs for stub publishes. | Every `CONFIG_DMOTION_DUAL_PUBLISH_INTERVAL_MS`, payload appears for both URIs; failover counter reset when cloud path succeeds. | For real MQTT integration later, verify topics on brokers. |
| T5 | Hub failover | 1) Start with both brokers reachable. 2) Block cloud endpoint (firewall) but leave hub online. | After `CONFIG_DMOTION_FAILOVER_THRESHOLD` simulated failures, state changes to `failover`, LED goes blue, but hub publish continues. Once cloud restored, state returns to `sta_connected`. | Monitor `state → failover` logs + LED status. |
| T6 | Security 1 handshake | 1) During provisioning, sniff traffic to ensure SoftAP uses POP/username handshake. | Session uses Security 1 (x25519 + AES-CTR). No plaintext credentials observed. | Reference ESP-IDF docs; confirm config values hashed into session. |
| T7 | BLE fallback smoke test | 1) On iOS device, deny SoftAP join. 2) Accept BLE fallback CTA. | App switches to BLE flow, displays permission rationale, and completes provisioning. | Firmware uses same POP; ensure fallback limit stored. |

## Regression Checklist
- [ ] `wifi_prov_mgr_reset_provisioning` clears creds on force reprovision.  
- [ ] `WIFI_PROV_EVENT` handler always de-inits manager before calling `start_wifi_station`.  
- [ ] `dual_publish_task` never runs twice (task handle reused).  
- [ ] `CONFIG_DMOTION_*` strings respected (menuconfig).  
- [ ] Companion app logs include RSSI, retry count, POP ID for analytics.

## Tooling & Logs
- UART console @ 115200 via USB Serial/JTAG (default config).  
- App analytics event schema: `{ sessionId, step, timestamp, rssi, retryCount }`.  
- Optional Wireshark capture (monitor SoftAP channel) for Security 1 validation.  
- Use Mosquitto broker on Raspberry Pi to validate hub flow; capture `mosquitto_sub -v -t '#'`.

## Exit Criteria
1. All test IDs T1–T7 pass on at least two hardware samples.  
2. Regression checklist signed off.  
3. Companion-app screenshots archived for onboarding doc.  
4. Known defects logged with reproduction steps + severity.

