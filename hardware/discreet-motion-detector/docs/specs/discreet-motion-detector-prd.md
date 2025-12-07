# Discreet Motion Detector – PRD & Artifact Ladder

## Vision
- Deliver a family-friendly sensing system that quietly monitors hallway and doorway movement, alerts adults in real time (phone + ambient lights), and logs pet routes without resorting to conspicuous cameras.
- Embed flexibility (hub vs direct Wi-Fi, battery vs plug) so deployments scale across rooms and future homes.

## Objectives & KPIs
- **Doorway alert latency**: <3 seconds from motion event to LED/push signal (P0).
- **False positive rate**: <5% per day after calibration; track separately for pets vs humans.
- **Battery runtime**: ≥30 days per charge/swappable pack; telemetry surfaced in app.
- **Adoption**: ≥3 nodes per household within 6 months; ≥80% of journeys logged with location labels.
- **Satisfaction proxy**: ≥90% of alerts acknowledged within 30 seconds during pilot.

### Clarifications Needed
- Target households per pilot? (Defines scale for KPI baselines.)
- Acceptable latency if routed via cloud vs local hub?

### Validation Hooks
- Field test script comparing LED alert timestamps vs motion capture reference.
- A/B calibration sessions for pet/human sensitivity thresholds.

## Personas
1. **Night Watch Parent (Primary)**  
   - Needs subtle but reliable alerts when kids roam near bedroom or stairs.  
   - Pain: can’t keep phone handy (e.g., shower). Looking for discreet LED cue.
2. **Pet Guardian (Secondary)**  
   - Tracks dog’s path across rooms to detect anxiety or hazards.  
   - Wants history timeline accessible in app.
3. **Co-Owner/Partner (Influencer)**  
   - Shares control; expects attractive hardware and minimal setup fuss.

## User Journeys
1. **Bedtime Guardrail**  
   - Context: Parents in bedroom, sensors along hallway.  
   - Flow: Node detects motion → LED in bathroom pulses amber → mobile push shows “Hallway approaching bedroom” → parent acknowledges.  
   - Success Criteria: Alert within 3 seconds, dwell detection prevents duplicate spam.
2. **Pet Patrol Review**  
   - Context: Workday recap; owner opens app timeline.  
   - Flow: App displays dog path (bedroom → stairs → kitchen) with timestamps; owner flags unusual detour.  
   - Success Criteria: Location transitions accurate within ±1 room; history available for ≥72 hours.
3. **Deployment & Calibration**  
   - Context: Add new hallway node.  
   - Flow: User scans QR, assigns zone, runs motion calibration (walk vs crawl).  
   - Success Criteria: Setup <10 minutes; prompts clarify hub/wifi selection.

## Feature Slices
| Slice | Description | Notes | Clarifications |
|-------|-------------|-------|----------------|
| Sensing Core | PIR + mmWave fusion for human/pet detection, tamper sensor, discreet enclosure. | Must support zone naming + LED indicator bus. | Confirm mmWave vs PIR-only for MVP. |
| Alert Orchestrator | Configurable push + LED workflows, quiet hours, escalation. | Local fallback via Raspberry Pi MQTT hub even if cloud offline. | Define LED color semantics. |
| Path Logging | Event pipeline storing room transitions, pet tagging, history viewer. | Lightweight on-device buffering when offline. | Retention period & export needs. |
| Power & BMS | Swappable 18650 Li-ion pack + BQ24074-class charger, optional wired mode. | Quick-swap cartridge; BMS telemetry to app + USB-C cradle guidance. | Confirm spare-pack inventory expectations. |
| Connectivity Layer | Wi-Fi onboarding (SoftAP/BLE via ESP-IDF provisioning) with optional hub bridging to MQTT cloud/app. | Commission Wi-Fi per node; hub handles LED failover + future mesh experiments. | Hub ownership model for households? |

## System Context & Capability Matrix

### Textual Diagram – Signal & Alert Flow
```
[Motion Node] → (Edge detection + classification) → [Home Wi-Fi Router]
   → (MQTT/WebSocket event) → [Cloud Event Broker]
      → [Mobile App Push Service]
      → [LED Accessory Controller (bathroom module)]
[Optional] [Motion Node] → [Local Pi MQTT Hub] → (LED failover + mirrored cloud relay)
```

### Textual Diagram – Power & Data Sync
```
Battery Pack ↔ BMS ↔ MCU (ESP32-class)
MCU Sensors (PIR, mmWave, IMU) → Feature Extraction → Encrypt → Send via Wi-Fi/BLE
Local Cache (Ring buffer) → Sync to Cloud when connectivity stable
```

### Capability Matrix
| Domain | Capability | CRUD/Workflow Notes | Owners |
|--------|------------|---------------------|--------|
| Sensing | Motion classification (human/pet), tamper alerts | Workflow: sample → filter → classify → event emit | Firmware |
| Connectivity | Wi-Fi provisioning, hub relay, OTA | CRUD: register node, update firmware, deactivate, pair hub | Firmware + App |
| Alerts | Push notifications, LED scenes | Workflow: event → rules engine → channel fan-out | Cloud/App |
| History | Room transitions, pet path timeline | CRUD: create events, query range, purge old data | Cloud/Data |
| Power | Battery state, swap reminders, spare-pack rotation | CRUD: log cycles, alert low capacity, schedule reminders | Firmware/App |

## User Stories & Acceptance Criteria
1. **As a parent, I receive an LED pulse when hallway motion approaches bedroom during quiet hours.**  
   - AC:  
     - Given sensor in hallway, when motion flagged as human between 9pm-6am, then LED module pulses within 3s.  
     - LED stops after 15s unless new motion occurs.  
     - Alert logged in app timeline.
2. **As a user, I view my dog’s last 24h path segmented by room.**  
   - AC:  
     - Timeline groups consecutive events in same room.  
     - Transitions show timestamp ±5s accuracy.  
     - User can label tracked pet; filter by entity.
3. **As an installer, I add a node via QR and assign it to a zone.**  
   - AC:  
     - App discovers device within 60 seconds.  
     - User selects connectivity mode (hub vs Wi-Fi).  
     - Calibration wizard confirmed before node becomes active.
4. **As an owner, I get notified when a battery nears depletion.**  
   - AC:  
     - BMS sends warning at 15% SOC.  
     - App displays estimated hours remaining and swap instructions.  
     - If wired mode, alert suppressed.

## TDD Requirement Pack
### Given/When/Then Seeds
1. *Doorway Alert*  
   - Given a hallway node with quiet hours enabled,  
   - When motion classified as human at 22:15,  
   - Then backend emits `alert.hallway.bedroom` event and LED module pulses amber within 3s.
2. *Pet Path Logging*  
   - Given pet tracking enabled and nodes assigned to rooms,  
   - When device sequence detects Bedroom → Stairs → Kitchen within 5 minutes,  
   - Then timeline aggregates transitions with timestamps and stores for ≥72h.
3. *Battery Warning*  
   - Given node battery drops below 15%,  
   - When BMS reports SOC,  
   - Then user receives push + intuitive CTA to swap/recharge.

### Non-Functional Requirements
- Security: AES-256 transport, tamper detection triggers alert (no video data stored).
- Reliability: >99% uptime for alert service; offline buffering up to 200 events.
- Maintainability: OTA updates with rollback; logs streamed to observability stack.
- Accessibility: App alerts include text + haptics; LED colors meet contrast guidelines for steam/fog visibility.

### Validation Hooks
- Bench tests comparing real motion vs classification output (confusion matrix review).  
- Battery soak tests to confirm 30-day runtime assumption with mixed motion load.  
- OTA regression suite before pushing firmware to fleet.

## Risks & Mitigations
| Risk | Impact | Mitigation | Owner |
|------|--------|------------|-------|
| Wi-Fi congestion/interference | Alert latency >3s | Provide channel scan + RSSI health checks; optional hub caches LED alerts locally | Firmware/Hardware |
| Battery swelling/thermal issues | Safety & reputation hit | Use certified cells + BMS with temp sensors; add enclosure venting | Hardware Lead |
| False positives from pets | User trust erosion | Multi-sensor fusion, calibration steps, ML threshold tuning | Firmware |
| Privacy concerns | Adoption blocker | Keep data local when possible; anonymize logs; transparent policies | Product |
| Waterproof LED reliability | Missed alerts in shower | IP67-rated indicator, redundant push fallback | Hardware/App |

## Roadmap (Indicative)
- **Sprint 0 (2 weeks)**: Wi-Fi provisioning flow (SoftAP/BLE) per ESP-IDF guide, BOM validation for swappable packs, Raspberry Pi hub spike.
- **Sprint 1-2**: Build sensing firmware MVP, LED accessory prototype, implement Wi-Fi onboarding + hub failover test harness.
- **Sprint 3-4**: Implement alert orchestration + quiet hours, BMS telemetry with swap reminders, OTA pipeline.
- **Sprint 5**: Path logging analytics, pet tagging UX, pilot readiness checklist with battery swap SOP.
- **Pilot (Month 3)**: Deploy to internal household, collect KPI baselines, refine thresholds.

## Success Metrics
- ≥90% of motion events correctly classified (precision/recall tracked).  
- ≤2 manual reboots per household per month.  
- Pilot NPS ≥40.  
- Battery swap actions complete within 24h of alert 95% of time.

## Open Questions & Clarifications
1. Preferred connectivity default (hub, Wi-Fi, Thread)?  
2. Acceptable BOM cost per node + hub?  
3. Desired history retention window + export options?  
4. Any regulatory constraints (child privacy, data residency)?  
5. Should alerts integrate with third-party smart-home ecosystems?

## Appendix
- Transcript reference (2025-11-19 founder call).  
- Benchmark devices for inspiration: Aqara FP2, Wyze Sense (non-camera).  
- Glossary: SOC = State of Charge; OTA = Over-the-Air update.

