# Provisioning UX Notes

Companion-app flow that mirrors the ESP-IDF SoftAP provisioning steps implemented in `firmware/provisioning-demo`. Designed for busy parents with minimal hardware experience.

## 1. Happy Path Flow
1. **Scan QR (Home screen CTA)**
   - Content: “Add hallway sensor” → camera view with bounding box.
   - QR encodes device UUID + POP (Security 1) + fallback instructions URL.
2. **Device Detected**
   - Modal sheet: “DMotion hallway sensor found” + last 4 of MAC.
   - CTA: `Continue`.
3. **Join Temporary Network**
   - OS deep-link to Wi-Fi panel (iOS) or auto join (Android) using `WIFI:T:WPA;S:DMotion-XXXX;P:dmotion-pass;;`.
   - Instruction copy: “Stay near the hallway sensor; LED breathing amber means it is ready.”
4. **Credential Entry**
   - Screen fields: SSID dropdown from scan + password input.
   - Toggles: `Remember network`, `Use advanced network (WPA2-Enterprise)`.
   - CTA: `Send credentials`.
5. **Credential Validation**
   - Progress UI with steps: `Connecting`, `Verifying`, `Finalizing`.
   - LED cue: solid green while waiting for IP, pulses cyan after success.
6. **Zone Assignment**
   - Prompt to pick zone icon (Hallway, Stairs, Bedroom door).
   - Optional label for LED (e.g., “Shower light A”).
7. **Success Summary**
   - Copy: “Hallway sensor is online. Heartbeats every 15s. Battery at 94%.”
   - CTA 1: `Test LED pulse`.
   - CTA 2: `Add another sensor`.

## 2. Error States & Copy
| Scenario | Trigger | Copy | User Action |
|----------|---------|------|-------------|
| Wrong credentials | `WIFI_PROV_CRED_FAIL` w/ reason auth error | “Can’t join Wi-Fi. Double-check the password or move closer to your router.” | Provide retry link, show show-password toggle |
| Timeout | No IP after 120s | “Still waiting for the hallway sensor. LED is flashing magenta → ready to try again.” | CTAs: `Retry provisioning`, `Send logs` |
| STA retries exhausted | Device re-enters provisioning | “We lost the Wi-Fi connection 5 times. Let’s set it back up.” | Auto-advance to QR screen |
| WAN offline but hub reachable | Failover state | Banner: “Cloud is offline. Alerts limited to local LED until internet returns.” | CTA: `View troubleshooting` |

Suggested microcopy tone: calm, action oriented, fewer than 2 sentences per card.

## 3. Screen Wires (Textual)
- **QR Scan**: full-screen camera, top-left back arrow, bottom sheet with instructions (“Aim at the back of the sensor”).  
- **Wi-Fi Credentials**: card with Wi-Fi icon, SSID dropdown, password field, toggle row for advanced options; primary button anchored bottom.  
- **Progress**: timeline dots (3) with descriptions; spinner sits inside card; ambient gradient background to imply waiting.  
- **Success**: confetti icon, KPI chips (Latency, Signal -65 dBm, Battery 94%), quick test button (outlined) next to primary CTA.

## 4. LED / Haptic Cues Mapping
| State | LED | App feedback |
|-------|-----|--------------|
| Ready to provision | Amber breathe | Banner: “Ready to join `DMotion-XXXX`” |
| Credentials sent | Solid green | Toast: “Verifying credentials…” |
| Provision failure | Magenta blink (2 Hz) | Error banner (see table) |
| STA connected | Cyan pulse (3x) then off | Success confetti |
| Failover (hub-only) | Blue slow pulse | Banner with troubleshooting link |

## 5. BLE Fallback Checklist
1. Detect if OS denies SoftAP join (iOS 14+ private Wi-Fi).  
2. Offer “Use Bluetooth instead” CTA; switch to BLE provisioning scheme (same POP).  
3. Show Bluetooth permission rationale screen before scanning.  
4. Pairing progress indicator should mirror SoftAP steps for consistency.  
5. Store preference so future sensors default to BLE if SoftAP previously failed.

## 6. Accessibility Notes
- Provide text alternative for LED states (“LED is blue and pulsing slowly”).  
- Support larger text sizes; ensure buttons remain ≥48 px height.  
- VoiceOver order: instructions → fields → CTA.  
- Haptic feedback when credentials succeed or fail (short success tap vs error triple tap).

## 7. Telemetry
- Log timestamps for each step (scan, join, credentials sent, IP received).  
- Capture RSSI + retry count; surface in analytics dashboard for install quality.  
- Tag session with user profile + zone to link with path-tracking history.

