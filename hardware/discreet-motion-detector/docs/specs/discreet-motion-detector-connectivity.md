# Discreet Motion Detector – Connectivity & Power Implementation Guide

## 1. Wi-Fi Onboarding Flow (ESP-IDF Provisioning)
1. **Boot states**
   - Factory reset or first boot enters provisioning manager (`wifi_prov_mgr_start_provisioning`) using SoftAP scheme with temporary SSID `DMotion-XXXX`.
   - If the device was previously provisioned (`wifi_prov_mgr_is_provisioned`), skip onboarding and attempt STA connect immediately.
2. **Mobile companion app steps**
   - Scan QR code containing device UUID + proof-of-possession key.
   - App joins SoftAP (or BLE) session, collects SSID/password from user, and calls `set_config`.
   - Apply config; node reboots into STA mode and publishes success/fail via provisioning events (`WIFI_PROV_CRED_SUCCESS` / `WIFI_PROV_CRED_FAIL`).
3. **Security considerations**
   - Use ESP-IDF Security 1 (x25519 + AES-CTR) for SoftAP provisioning where possible.
   - Auto-expire provisioning session after 10 minutes; user can long-press reset to re-enable.
4. **Fallback AP mode**
   - If STA connection fails 5 consecutive times (tracked by `attempts_remaining`), fall back into provisioning mode automatically and notify user via LED magenta pulse.
5. **NVS storage & reset**
   - Wi-Fi credentials stored encrypted; `wifi_prov_mgr_reset_provisioning` clears when user holds reset 8 seconds.

### Textual Diagram – Onboarding Sequence
```
User App → (QR scan) → Device UUID
   ↓                              ↑
Connect to SoftAP/BLE  ←→  ESP32-S3 Provisioning Manager
   ↓                              ↑
Send SSID/password (set_config)   |
   ↓                              |
Apply config → Station connects → Reports status → Service end
```

## 2. Optional MQTT Hub & LED Failover
1. **Hub purpose**
   - Raspberry Pi Zero 2 W (or similar) runs Mosquitto broker + lightweight rules engine.
   - Receives mirrored events for low-latency LED triggers when WAN/cloud path is unavailable.
2. **Network topology**
   - Sensors always connect to home Wi-Fi; when Pi hub present on same LAN, they publish duplicate topics (`alerts/hallway`).
   - Pi subscribes and relays to LED accessory via wired or BLE connection.
3. **Failover behavior**
   - If cloud publish fails twice consecutively, firmware marks node “hub-only” mode; LED cues still fire locally.
   - Once WAN returns, events flush from ring buffer to cloud for history continuity.
4. **Commissioning**
   - App detects hub presence via mDNS service `_dmotion-hub._tcp`.
   - User can toggle “LED failover” per node; provisioning stores hub endpoint in NVS.

### Textual Diagram – Dual-Path Alerts
```
[Motion Node] → Home Wi-Fi → Cloud MQTT/WebSocket → Mobile Push
         ↘
           ↘→ Local Pi Hub → LED Accessory (bathroom module)
```

## 3. Battery Swap & Power Workflow
1. **Swappable 18650 packs**
   - Each node ships with Pack A (installed) + Pack B (charging cradle).
   - BQ24074-based cradle provides USB-C input, charge status LEDs (amber/green).
2. **Alerting**
   - Firmware reports SOC every heartbeat; app notifies at 20% and displays estimated hours remaining.
   - LED indicator can pulse blue to remind swap pending.
3. **Swap procedure**
   - Flip magnetic latch, remove pack (spring eject), insert charged spare aligned to keyed rails.
   - Device boots, reports new cycle count, resumes monitoring within 30 seconds.
4. **Safety**
   - BMS monitors temp; if >55 °C, app instructs user to remove pack and wait before charging.
5. **Future wired mode**
   - Enclosure includes hidden USB-C port plug; users comfortable with wiring can keep node continuously powered, bypassing swap reminders.

## 4. Prototyping Checklist
1. **Firmware bring-up**
   - Implement ESP-IDF provisioning manager sample (`scheme_softap` + Security 1); verify transitions and events.
   - Add dual publish logic (cloud + hub) with configurable broker endpoints.
2. **App pairing mock**
   - Build low-fidelity mobile screen flow: QR scan → SoftAP join instructions → credential entry → success screen with LED test button.
3. **LED failover test**
   - Use Raspberry Pi hub to trigger LED pulses while router WAN unplugged; ensure <3s latency.
4. **Battery swap drill**
   - Time user swap; goal <60 seconds; log telemetry before/after to confirm cycle tracking.
5. **Environmental verification**
   - Run shower steam test to ensure LED enclosure + battery compartment remain sealed when swapping packs.

## 5. Outstanding Actions
1. Define data retention policy for mirrored hub events (cache duration before purge).  
2. Finalize mobile UX copy for swap reminders and provisioning error states.  
3. Decide whether WPA2-Enterprise support is required for pilot homes.  
4. Evaluate need for BLE-based provisioning fallback for users who cannot join temporary SoftAP (iOS restrictions).  
5. Document factory reset key combo for installers.

