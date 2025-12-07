# Bench Prototype Test Sheet

## 1. Pre-Test Checklist
- [ ] Inspect wiring vs pinout table (GPIO34 sensor, GPIO26 pump, shared ground).
- [ ] Reservoir filled with 500–750 mL water; lines primed and check valve installed if reservoir above plant.
- [ ] Soil cups prepared: one bone-dry (Scenario A), one saturated (for calibration reference), optional third for repeats.
- [ ] `dry_cal` and `wet_cal` values recorded from latest calibration session.
- [ ] ESP32 connected to bench supply/USB; serial monitor open (115200 baud) for logs.
- [ ] MQTT broker reachable (if logging events) or fallback to serial logging enabled.
- [ ] Safety gear nearby (towels, tray) to catch spills.

## 2. Test Scenarios
### Scenario A – Dry Soil Trigger
1. Insert sensor into dry soil cup (~3 cm depth); confirm moisture reading < threshold.
2. In ESPHome dashboard, set `test_mode = 0` (dry run) and `dry_threshold` to desired %.
3. Start data capture sheet (Table 1). Hit "Start" by toggling a switch or letting interval loop run.
4. Measure dispensed water by weighing cup before/after or collecting drips into graduated cylinder.
5. After pump stops, record moisture after 5 minutes. Ensure `watering_end` event logged.

### Scenario B – Reservoir Empty Abort
1. Drain reservoir (leave tubing primed) or pinch inlet line to simulate empty tank.
2. Set `test_mode = 1`.
3. Force watering command; verify pump does **not** run (or runs <1 s) and `reservoir_low` alert fires.
4. Observe LED/serial log; confirm state machine prevents retries until reservoir refilled.

### Scenario C – Pump Stall / Overcurrent
1. Fill reservoir again. Route tubing through clamp you can tighten mid-run.
2. Set `test_mode = 2`; start watering.
3. Mid-cycle, pinch tubing to stall pump; confirm current spike triggers timeout and `pump_fault` event.
4. Verify pump shuts off within 2 s and firmware logs fault code.

## 3. Data Logging Template

### Table 1 – Scenario A Runs
| Run | Dry Threshold (%) | ADC Dry | ADC Wet | Pre-water Moisture (%) | Pump Runtime (s) | Volume (mL) | Post-water Moisture (%) | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 |  |  |  |  |  |  |  |  |
| 2 |  |  |  |  |  |  |  |  |
| 3 |  |  |  |  |  |  |  |  |

### Table 2 – Scenario B (Reservoir Empty)
| Run | Trigger Method (empty/pinch) | Pump Actuation Observed | Alert Received (Y/N) | Time to Alert (s) | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 |  |  |  |  |  |
| 2 |  |  |  |  |  |

### Table 3 – Scenario C (Pump Stall)
| Run | Stall Method | Current Spike (A) | Timeout (s) | Fault Logged | Recovery Action | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 |  |  |  |  |  |  |
| 2 |  |  |  |  |  |  |

## 4. Metrics & Acceptance Criteria
- Moisture sensor variance: ±3% vs reference probe across three runs.
- Pump delivery error: ±10 mL relative to target for each run.
- Reservoir abort latency: < 2 s between command and fault alert.
- Stall protection: pump shutoff < 2 s; fault broadcast to MQTT/serial with unique code.

## 5. Post-Test Actions
- [ ] Update `dry_cal`/`wet_cal` values if drift observed.
- [ ] Log consumable usage (pump runtime total vs 300 h lifetime, tubing wear).
- [ ] Capture photos/video for documentation.
- [ ] File observations and data tables back into project docs (commit or attach to issue).
