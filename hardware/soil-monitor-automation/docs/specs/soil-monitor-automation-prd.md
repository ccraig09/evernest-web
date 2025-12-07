# Soil Monitor Automation - Product Requirements Document

## 1. Vision One-Pager

### Problem Statement
Household plant care stalls when daily watering becomes burdensome. The founder wants to “help my wife with watering” so she stays encouraged to own more plants without babysitting soil moisture or wrestling with unattractive automation rigs.

### Outcome Vision
Deliver a discreet, aesthetically pleasing soil sensing and automatic watering pod that sits beside or inside a planter, draws from an adjacent reservoir, and notifies the household when watering begins/ends. The system should scale from one plant to many with modular pumps, sensors, and a lightweight app layer.

### Key Differentiators
- **Encouragement-first UX** – Alerts feel like supportive nudges rather than chores, highlighting success when plants are hydrated.
- **Discreet industrial design** – Electronics and plumbing tuck into vessel-grade shells or pot-like inserts; 3D prints allowed.
- **Reservoir flexibility** – Works with bottles, jugs, or built-in basins with guidance on sizing and sanitation.
- **Power freedom** – Plug-in default with hot-swappable battery sled and optional patio solar trickle charging.
- **Scalable orchestration** – One controller can expand to multi-zone watering with addressable pumps and shared telemetry.

**Clarifications Needed**: Confirm which aesthetic direction (embedded pot vs adjacent to pot) drives MVP design choices.

**Validation Hooks**: User testing with spouse to confirm alerts feel encouraging; moisture-to-watering correlation logged for at least two plant types.

## 2. Objectives & KPIs

| Objective | KPI | Target | Validation Hook |
| --- | --- | --- | --- |
| Maintain healthy soil moisture | Soil readings stay within plant-specific ranges | ≥ 90% of samples per day inside band | Bench tests with calibrated soil + moisture lab probe |
| Reduce manual watering burden | Manual watering sessions per plant/week | ≤ 1 manual intervention | Household diary study |
| Deliver reliable automation | Successful pump cycles without error | ≥ 99% over 30 days | Automated endurance rig |
| Encourage scale | Time to add a second planter | < 10 minutes, no tools | Remote usability test |
| Power autonomy | Runtime on battery-only mode | ≥ 5 days between swaps, ≥ 10 days with solar assist | Patio soak test |

**Clarifications Needed**: Define target moisture ranges per flagship plant (succulent vs tropical) to finalize KPI bands.

## 3. Personas

### A. Encouraged Gardener (Primary)
- Wants to “be encouraged to do more” plants without fearing dry soil.
- Success = notifications of completed watering and confidence in reservoir autonomy.

### B. Automation Caretaker
- Founder building the system; needs clear diagnostics and scalable options to “control multiple” plants.
- Success = modular hardware BOM, firmware hooks, and easy swapping of reservoirs/power modules.

### C. Discreet Designer
- Values “unique, attractive, appealing aesthetic… maybe similar to a pot itself.”
- Success = printable shells, cable routing that hides tubes, curated material palette.

### D. Power Steward
- Wants “interchangeable batteries that can be recharged with solar… cost efficient for electricity.”
- Success = telemetry on battery status, solar charge path, and reasons for any high draw.

**Clarifications Needed**: Are there commercial/office personas beyond the household?

## 4. User Journeys

### Journey 1 – Single Planter MVP
1. Print or assemble discreet shell that hugs planter wall.
2. Insert capacitive soil probe and route tubing from bottle-sized reservoir.
3. Provision controller via BLE/Wi-Fi onboarding and set moisture target.
4. System detects dry soil, runs pump, and sends “Watered 120 mL for Fern A” notification.
5. User reviews history and refills reservoir only when prompted.

### Journey 2 – Patio Solar + Battery Mode
1. Mount small solar panel on patio railing powering charge controller + Li-ion pack.
2. Controller enters low-power ESPHome deep-sleep between readings.
3. When soil dips, device wakes pumps, logs battery usage, and returns to sleep.
4. App notifies if sunlight was insufficient and suggests plug-in backup.

### Journey 3 – Multi-Planter Expansion
1. Add second soil probe and pump manifold to same reservoir or new jug.
2. App wizard names new plant, inherits baseline settings, and adds scheduling offset.
3. Alerts include per-plant moisture snapshots, plus low-reservoir broadcast.

**Validation Hooks**: Journey-based usability tests with spouse to observe friction in setup, power, and reservoir management.

**Clarifications Needed**: Should onboarding assume Home Assistant integration or proprietary app first?

## 5. Feature Slices & Prioritization

| Slice | Scope | Rationale | Dependencies |
| --- | --- | --- | --- |
| **Slice 0: Sensor + Pump Core** | Soil probe calibration, peristaltic pump control, single reservoir safety (dry-run detection) | Baseline viability | Capacitive probes, microcontroller, plumbing kit |
| **Slice 1: Encouragement UX** | Notification service (start/finish, low reservoir), moisture history sparkline, positive reinforcement copy | Directly addresses user motivation | Mobile/app layer, data persistence |
| **Slice 2: Aesthetic Shell Toolkit** | Printable pot inserts, cable/tube routing guides, finish suggestions | Ensures discrete deployment | CAD assets, material research |
| **Slice 3: Power Flex Pack** | Plug-in + Li-ion battery sled, solar trickle path, telemetry | Avoids “swap every other day” pain | Charge controller, ESPHome deep sleep |
| **Slice 4: Multi-Node Scaling** | MQTT topic map, pump addressing, shared reservoir logic, fault alerts | Enables “start with one… scalable options” | Network stack, manifold hardware |

**Clarifications Needed**: Determine release sequencing between Slice 2 (aesthetic) and Slice 3 (power) based on spouse feedback.

## 6. System Context & Capability Matrix

### Textual System Diagram
```
[Soil Probe + Temp Sensor]
        ↓
[ESP32 Controller running ESPHome]
        ↓ (Moisture readings via ADC)
[Automation Logic]
        ↓               ↘
[Pump Driver]      [Notification Service / App]
        ↓
[Peristaltic Pump → Tubing → Soil]
        ↓
[Reservoir Level Sensor]
        ↓
[Alert Engine → Low Reservoir / Fault]

Power Path: [AC Adapter | Battery Pack | Solar Controller] → [5V Regulator] → [Controller + Pump]
```

### Capability Matrix

| Domain | CRUD | Workflow | Realtime | AI/ML |
| --- | --- | --- | --- | --- |
| Device Provisioning | CR | Onboard → Calibrate → Save profile | Optional | Future: adaptive moisture tuning |
| Soil Monitoring | R | Sample → Filter → Threshold compare | Near realtime (minutes) | Moisture drift prediction |
| Pump Control | C R | Trigger → Flow verify → Log | Near realtime during cycles | None MVP |
| Notifications | C R | Event → Message → Acknowledge | Yes (push/SMS) | Sentiment tuning later |
| Reservoir Mgmt | C R U | Level check → Alert → Guide refill | Optional | Forecast usage |
| Power Mgmt | C R | Telemetry → Low-power state | Near realtime | Battery lifetime prediction |
| Multi-Plant Orchestration | CRUD | Add node → Schedule → Monitor | Optional | Future load balancing |

**Clarifications Needed**: Should there be API access for third-party automation (e.g., Alexa routines)?

### Dynamic Plant Data Strategy
- **Metadata ingestion**: During onboarding, users enter species/common name, pot diameter, soil mix, and location (room vs patio). The app stores these fields in a `plant_profiles` table so each pump zone references a structured record rather than free text.
- **Reference libraries**: Pair a lightweight local knowledge base (succulent, tropical, herb templates) with external agronomic feeds to keep thresholds current. The AgroMonitoring Soil Data API exposes `/api/current-soil` and `/api/history-soil` endpoints that return moisture (m³/m³) and soil temperature for a polygon and update twice per day, enabling automatic adjustments to target moisture when outdoor conditions shift ([source](https://agromonitoring.com/api/index)).
- **Workflow**:
  1. Plant wizard forms a polygon (bounding box) or uses city coordinates.
  2. Backend queues a fetch to AgroMonitoring, normalizes Kelvin temperatures to °C, and stores the response under `environment_snapshots`.
  3. A rules engine combines snapshot data with plant template defaults to calculate `moisture_min`, `moisture_max`, and suggested watering volumes.
  4. When new plants are added, the same workflow runs asynchronously; users can override thresholds, but system keeps the API link for seasonal recalibration.
- **Future automation hooks**: Add support for other plant databases (e.g., OpenFarm) by abstracting the data provider behind a “Care Recommendation Service.” Each provider returns a normalized schema (`{species, moisture_band, light_pref, notes}`) so ESPHome configs update automatically when new recommendations arrive.

### Mobile Notification Architecture (React Native)
- **Stack**: React Native app (Expo or bare RN) integrates Firebase Cloud Messaging (FCM) for both iOS and Android push delivery. ESPHome devices publish watering events to MQTT; a lightweight Node/Go backend subscribes, enriches with plant metadata, and triggers FCM via Cloud Functions or AWS Lambda.
- **Event flow**:
  1. `soil-monitor/<plant_id>/events` topic receives `watering_start`, `watering_end`, `reservoir_low`, or `battery_low`.
  2. Backend validates event, queries persistence for plant name + household context, then sends `POST /fcm/send`.
  3. React Native app handles notifications in foreground/background and deep-links into the plant detail screen.
- **Payload schema**:
  ```json
  {
    "type": "watering_end",
    "plantId": "fern-a",
    "plantName": "Fern A",
    "volumeMl": 120,
    "moistureBefore": 22,
    "moistureAfter": 38,
    "timestamp": "2025-11-20T18:12:00Z"
  }
  ```
  - `reservoir_low` adds `estimatedHoursRemaining` and `reservoirId`.
  - `battery_low` adds `socPercent` plus suggested charging instructions.
- **App UX**: Notifications display celebratory copy (“Fern A is happily watered!”) with CTA buttons (`View Details`, `Snooze Alerts`). When multiple events fire, the backend batches them into a digest to prevent alert fatigue.
- **Reliability hooks**: Store delivery receipts + Expo push tickets, implement exponential backoff when FCM quota limits hit, and surface a status indicator in-app showing last push heartbeat.

### ESPHome Bench Firmware Stub
- **Goals**: Provide a minimal yet structured configuration for the single-planter bench test so firmware can toggle Scenario A/B/C without rewriting core automation logic.
- **Key components**:
  ```yaml
  esphome:
    name: soil-bench
    on_boot:
      priority: -10
      then:
        - script.execute: scenario_boot

  wifi:
    ssid: !secret wifi_ssid
    password: !secret wifi_password

  logger:
  api:
  ota:

  sensor:
    - platform: adc
      pin: GPIO34
      id: soil_raw
      update_interval: 5s
      attenuation: 11db
      filters:
        - sliding_window_moving_average:
            window_size: 5
            send_every: 1
        - lambda: return calibrate_linear(x, dry_cal, 0.0, wet_cal, 100.0);
      unit_of_measurement: "%"
      name: "Bench Soil Moisture"

  switch:
    - platform: gpio
      pin: GPIO26
      id: pump_relay
      restore_mode: ALWAYS_OFF

  script:
    - id: scenario_boot
      then:
        - if:
            condition:
              lambda: 'return id(test_mode) == 0;'  # Scenario A
            then:
              - logger.log: "Scenario A: Dry soil trigger"
        - if:
            condition:
              lambda: 'return id(test_mode) == 1;'  # Scenario B: Empty reservoir
            then:
              - logger.log: "Scenario B: Reservoir empty – expect abort"
        - if:
            condition:
              lambda: 'return id(test_mode) == 2;'  # Scenario C: Pump stall
            then:
              - logger.log: "Scenario C: Induce stall and verify timeout"

  interval:
    - interval: 10s
      then:
        - lambda: |-
            if (id(test_mode) != 1 && id(soil_raw).state < id(dry_threshold)) {
              id(pump_relay).turn_on();
              id(event_bus).publish("watering_start");
              id(pump_timer).execute();
            }

  number:
    - platform: template
      name: "Dry Threshold"
      id: dry_threshold
      unit_of_measurement: "%"
      optimistic: true
      min_value: 10
      max_value: 60
      step: 1

    - platform: template
      name: "Test Mode"
      id: test_mode
      optimistic: true
      min_value: 0
      max_value: 2
      step: 1

  script:
    - id: pump_timer
      then:
        - delay: 8s  # target 80–120 mL based on pump flow
        - switch.turn_off: pump_relay
        - lambda: 'id(event_bus).publish("watering_end");'
  ```
- **MQTT scaffolding**: Use ESPHome `mqtt:` component pointing at `soil-monitor/bench` topics; placeholders `watering_start`, `watering_end`, `reservoir_low`, `pump_fault` tie into the notification backend later.
- **Calibration placeholders**: `dry_cal` and `wet_cal` constants stored under `substitutions` or secrets to keep bench runs repeatable. Document actual ADC counts in the bench data sheet (see labs doc).
- **Scenario toggles**: `test_mode` slider accessible via ESPHome dashboard so the operator can quickly switch between dry trigger, empty reservoir (forces fail path), and stall (requires manual pinch plus firmware watchdog).

## 7. User Stories & Acceptance Criteria (Sample)

### Epic A – Soil Sensing
- **Story A1**: As a caretaker, I calibrate the soil probe to my specific soil mix.
  - *Given* I open calibration mode
  - *When* I sample “dry” and “wet” soil cups
  - *Then* the controller stores ADC ranges and displays validation readings.

- **Story A2**: As a gardener, I receive an alert when moisture drops below threshold for 30 minutes.
  - Criteria: Alert includes plant name, moisture %, suggested action if automation paused.

### Epic B – Automatic Watering
- **Story B1**: As a user, the pump delivers metered water until soil reaches target plus hysteresis buffer.
  - *Given* pump has primed line
  - *When* moisture < 30% for Plant A
  - *Then* pump dispenses 80 mL ±10%, waits 5 minutes, samples again, and repeats if still low.

### Epic C – Power Flexibility
- **Story C1**: As a caretaker, I get notified when battery SOC < 20% or solar harvest is insufficient.
  - Criteria: Notification includes estimated runtime remaining and fallback instructions.

### Epic D – Multi-Planter Scale
- **Story D1**: As a user, I can add a second planter within 10 minutes without rewiring.
  - *Given* existing controller online
  - *When* I plug in new pump module and run wizard
  - *Then* system assigns zone ID, duplicates configuration, and tests flow.

**Validation Hooks**: Automated moisture chamber tests; integration harness that simulates dry/wet cycles; Home Assistant MQTT subscription verifying message payloads (per ESPHome MQTT guidance).

**Clarifications Needed**: Define acceptable noise level for pumps operating indoors.

## 8. TDD Requirement Pack

### Test Categories
- **Unit**: Sensor calibration math, pump runtime calculations, notification copy formatting.
- **Integration**: Soil probe to ADC accuracy within ±3% vs reference, pump flow vs commanded ml, reservoir sensor failover.
- **E2E**: “Dry soil → pump → notification” golden path, “Low reservoir → halt pump → alert,” “Battery low → solar recovery.”
- **Performance**: Pump cycle limited to ≤ 45 seconds per 250 mL to prevent soil flooding; latency from threshold breach to alert ≤ 60 seconds.
- **Security/Safety**: OTA firmware signing (ESPHome), watchdog resets on pump stall, moisture sensor isolation to prevent electrolysis.

### Sample Gherkin Scenarios
```gherkin
Scenario: Moisture threshold triggers watering
  Given SoilMoisturePercent <= DryThreshold
  And PumpReady == true
  When ControlLoop executes
  Then PumpStart == true
  And DispensedVolume between TargetVolume - 10 and TargetVolume + 10
  And Notification "Watering started" sent == true

Scenario: Low reservoir aborts pump
  Given ReservoirLevel < MinLevel
  When PumpCommand issued
  Then PumpStart == false
  And AlertType == "Low Reservoir"

Scenario: Battery deep sleep cycle
  Given BatteryMode == true
  And LastSampleAgo >= SampleInterval
  When WakeTimer fires
  Then MoistureSampleTaken == true
  And DeviceReturnsToSleep within 5 seconds
```

### Non-Functional Requirements
- OTA updates via ESPHome API with encryption as documented in ESPHome references (Context7).
- MQTT topic schema must follow ESPHome conventions for compatibility with Home Assistant.
- Cables/tubes must support quick disconnect for maintenance; all wetted parts food-safe when near edible plants.
- Noise budget < 40 dBA at 1 meter during pump operation.

**Validation Hooks**: CI pipeline running ESPHome unit tests, bench instrumentation logging noise + flow, OTA rollback rehearsal.

## 9. Risks & Mitigations

| Risk | Type | Probability | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| Soil readings drift due to probe corrosion | Hardware | Medium | High | Use capacitive probes, add auto-cal reminders, seal connectors |
| Reservoir contamination (algae) | UX | Medium | Medium | Recommend opaque vessels, weekly rinse reminders |
| Pump over-waters due to stuck relay | Safety | Low | High | Add flow sensor / timeout watchdog to cut power |
| Battery swaps still too frequent | Power | Medium | Medium | Optimize firmware sleep, provide solar assist, larger packs |
| Aesthetic expectations unmet | UX | Medium | Medium | Provide style board + modular skins, validate prototypes with spouse |
| Amazon part mismatch | Supply | Medium | Medium | Document actual specs of B07TLRYGT1, design alternate BOM |

**Clarifications Needed**: Determine acceptable response if pump fails mid-cycle (manual fallback?).

## 10. Roadmap (Draft)

| Phase | Timeline | Deliverables |
| --- | --- | --- |
| **Phase 0 (Weeks 0-1)** | Discovery | Confirm plant list, measure pots, document Amazon component specs |
| **Phase 1 (Weeks 2-4)** | Sensor & Pump Bring-Up | ESPHome firmware, soil calibration jig, reservoir + pump assembly |
| **Phase 2 (Weeks 5-7)** | Encouragement UX | Notification service, moisture history view, spouse usability session |
| **Phase 3 (Weeks 8-10)** | Power Flex Pack | Battery sled prototype, solar trickle integration, deep sleep tuning |
| **Phase 4 (Weeks 11-13)** | Multi-Planter Expansion | Pump manifold, zone config wizard, shared reservoir alerts |
| **Phase 5 (Weeks 14-16)** | Aesthetic & Refinement | Final shells, finishing guide, pilot run in patio + indoor settings |

**Validation Hooks**: Each phase concludes with a demo video plus soil moisture/power metrics in Notion log.

## 11. Success Metrics & Monitoring
- Moisture dashboard: daily charts with threshold bands per plant.
- Pump reliability log: number of successful vs aborted cycles, MTBF target ≥ 90 days.
- Reservoir telemetry: time-to-empty predictions, refill suggestions.
- Power telemetry: battery SOC trend, solar contribution percentage.
- UX sentiment: monthly check-in with spouse to rate encouragement level (goal ≥ 4/5).

**Clarifications Needed**: Choose analytics stack (local Grafana vs cloud).

## 12. Open Questions & Assumptions
1. What is the specific sensor/pump already purchased via Amazon ASIN B07TLRYGT1?
2. Does the household prefer SMS, push notification, or on-device LEDs for status?
3. How much visual prominence is acceptable for reservoirs near décor?
4. Are there pets/kids that require extra safety guards around tubing or reservoirs?
5. Should the system log fertilization schedules alongside watering?

**Assumptions**
- Initial deployment indoors near power outlet; patio solar optional but not required Day 1.
- ESP32-class microcontroller with ESPHome firmware provides best balance of Wi-Fi, OTA, and MQTT support (aligned with ESPHome documentation via Context7).
- Plants use potting soil that responds well to capacitive probes once sealed, and peristaltic pumps provide fine control without backflow.

## 13. Appendix
- **Transcript references**: “Start with a soil monitor… detect soil and automatically water,” “Some sort of water reservoir next to it,” “Unique, attractive… maybe similar to a pot,” “Portable batteries… rechargeable with solar,” “Start with the one and have scalable options.”
- **Documentation references**: ESPHome automation and MQTT patterns (Context7 `/websites/esphome_io`) guide firmware choices for sensors, pumps, OTA security, and notification hooks.
- **Future artifacts**: CAD files for shells, wiring harness drawings, and watering playbooks (to be stored under `/projects/soil-monitor-automation/docs/reference/`).
