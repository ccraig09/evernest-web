# Soil Monitor Automation - Hardware Reference & BOM

## 1. Bill of Materials (BOM)

### Tier A – Single Planter Encouragement MVP (~$125)

| Component         | Specification / Notes                                                                                                    | Preferred Vendor (ships to OK) | Est. Price (USD) | Link                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------ | ---------------- | ---------------------------------------------------------------------------------------------- |
| Microcontroller   | ESP32 DevKitC or NodeMCU-32S running ESPHome; Wi-Fi + BLE for provisioning                                               | Adafruit / Digi-Key            | $18              | <https://www.adafruit.com/product/3405>                                                        |
| Soil Probe        | Capacitive moisture sensor v2.0 (3.3–5 V, corrosion-resistant)                                                           | SparkFun / Amazon              | $7               | <https://www.sparkfun.com/products/13322>                                                      |
| Pump              | 12 V peristaltic pump (100–300 mL/min) with silicone tubing                                                              | Adafruit / OSEPP               | $15              | <https://www.adafruit.com/product/1150>                                                        |
| Pump Driver       | Dual MOSFET or L298N board rated ≥ 2 A                                                                                   | Adafruit / Mouser              | $6               | <https://www.adafruit.com/product/2927>                                                        |
| Reservoir         | Opaque 1.5 L HDPE or amber glass bottle with bulkhead fitting; reference Amazon ASIN B07TLRYGT1 for purchased item specs | Amazon                         | $18              | <https://www.amazon.com/dp/B07TLRYGT1>                                                         |
| Level Sensor      | Ultrasonic JSN-SR04T or float switch for low-reservoir alert                                                             | Digi-Key / Amazon              | $12              | <https://www.digikey.com/en/products/detail/seeed-technology-co-ltd/101020050/5353629>         |
| Tubing & Fittings | 1/4" OD food-safe silicone tubing, quick-disconnects, drip emitter                                                       | Digi-Key                       | $10              | <https://www.digikey.com/en/products/detail/volt-polymers/TUBING-SILICONE-1-4IN/6564159>       |
| Power             | 12 V 2 A wall wart + USB-C buck converter for ESP32                                                                      | SparkFun                       | $16              | <https://www.sparkfun.com/products/15313>                                                      |
| Enclosure         | 3D-printed PETG sleeve or planter insert with cable glands                                                               | Local makerspace               | $10              | N/A                                                                                            |
| Misc              | JST-VH connectors, waterproof gland, heat-shrink, mounting hardware                                                      | Digi-Key                       | $13              | Example kit: <https://www.digikey.com/en/products/detail/adafruit-industries-llc/5521/6820970> |

#### WayinTop Kit (Amazon ASIN B07TLRYGT1) Reference

| Subcomponent                    | Key Specs                                                                           | Integration Notes                                                                                                            |
| ------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Capacitive Soil Moisture Sensor | 3.3–5.5 VDC supply, 0–3.0 V analog output, PH2.54-3P header, 98×23 mm PCB           | Tie VCC to ESP32 3V3/5V rail, route analog pin to filtered ADC input, conformal-coat traces to reduce corrosion.             |
| 1-Channel 5 V Relay Module      | VCC 5 V, opto-isolated input recommended, supports pump currents up to relay rating | Works for simple on/off but replace with MOSFET for silent operation; ensure flyback diode if driving inductive loads.       |
| Mini Water Pump                 | Brushless DC, 3–5 V input, 0.17 in (4.5 mm) outlet ID, ~0.29 in OD, inlet 5 mm      | Rated continuous life ≈ 300 hours; mount below reservoir waterline to maintain prime, add inline filter to protect impeller. |
| Vinyl Tubing                    | PVC, ID 0.22 in (5.5 mm), OD 0.32 in (8.2 mm), length 1 m                           | Use short run between pump and plant; consider silicone adapters to mate with drip emitters or barbed fittings.              |

**Operational guardrails**

- Keep pump duty cycles short (<45 s) to preserve the 300-hour lifetime; log runtime to anticipate replacements.
- Observe relay switching limits; mechanical relays may stick after high-cycle use, so migrate to MOSFET/H-bridge for long-term builds.
- Moisture sensor outputs <3 V, so configure ADC attenuation accordingly and run periodic calibration to compensate for soil chemistry drift.
- PVC tubing may leach plasticizers—swap to food-safe silicone for edible plants or long-term deployments.

### Tier B – Multi-Planter / Shared Reservoir Kit (~$210)

| Component          | Specification / Notes                                                | Vendor              | Est. Price | Link                                                                                            |
| ------------------ | -------------------------------------------------------------------- | ------------------- | ---------- | ----------------------------------------------------------------------------------------------- |
| Controller         | ESP32-S3 + IO expander (MCP23017) for up to 8 pumps/valves           | Digi-Key            | $28        | <https://www.digikey.com/en/products/detail/espressif-systems/ESP32-S3-DEVKITC-1-N8R2/15926206> |
| Pump Manifold      | 4-channel peristaltic array or 12 V diaphragm pump + solenoid valves | Adafruit / SparkFun | $60        | <https://www.adafruit.com/product/4897>                                                         |
| Flow Sensor        | I2C-based flow meter (Adafruit 828) for per-zone verification        | Adafruit            | $15        | <https://www.adafruit.com/product/828>                                                          |
| Reservoir          | 5 L jerry can with quick-release lid + bulkhead                      | Amazon / Uline      | $22        | <https://www.amazon.com/dp/B09C231M7H>                                                          |
| Solar Assist       | 10 W panel + CN3791 Li-ion MPPT module feeding 3S 18650 pack         | Mouser / SparkFun   | $45        | <https://www.sparkfun.com/products/15208>                                                       |
| Battery Pack       | 3x18650 holder + 10 A BMS + XT60 harness                             | Batteryspace        | $25        | <https://www.batteryspace.com/18650-holder-3s.aspx>                                             |
| Distribution Board | Custom PCB or perma-proto board with fuses for each pump             | Adafruit            | $9         | <https://www.adafruit.com/product/1609>                                                         |
| Enclosure          | IP54-rated planter pedestal or ABS project box with water tray       | Digi-Key            | $18        | <https://www.digikey.com/en/products/detail/bud-industries/PN-1359/948688>                      |

### Tier C – Production-Oriented Target (<$160 in qty 100)

| Subsystem     | Direction                                                                                                    |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| Compute       | Custom ESP32-S3 module with integrated ADC buffering, dedicated pump MOSFET array, shunt for current sensing |
| Sensors       | Injection-molded capacitive probe with replaceable tip, differential measurement to mitigate drift           |
| Fluidics      | Peristaltic cartridge or pinch-valve design for tool-less maintenance                                        |
| Power         | Combined USB-C PD input, Li-ion pack bay, solar XT60 jack, coulomb counter                                   |
| Enclosure     | Two-piece ABS clamshell shaped like planter saucer; hidden cable raceway                                     |
| Estimated BOM | $95–$120 excluding tooling                                                                                   |

## 2. Ordering Guidance

- **Lead times**: ESP32 boards usually restock weekly at Adafruit; SparkFun ships to Oklahoma in 2–3 days via USPS Priority. Batteryspace ground shipping is ~3 business days to OKC; plan ahead for hazmat rules.
- **Bundling**: Combine connectors, tubing, and probes into a single Digi-Key order to minimize shipping; they ship from Texas and typically arrive next day ground.
- **Amazon ASIN B07TLRYGT1**: Capture specs (volume, materials, thread type) as soon as the package arrives to ensure fittings match. Keep packaging in case of returns.
- **Solar gear**: SparkFun’s 10 W panels pair well with CN3791 charge boards. For larger arrays, consider Anker 625 (Prime fulfillment, 2-day shipping) but budget for XT60 adapters.
- **3D printing**: Local makerspaces (OU Innovation Hub, Tulsa Fab Lab) offer PETG/ASA printing; request food-safe settings if parts contact water lines.
- **Compliance**: If scaling beyond personal use, migrate to UL-listed wall adapters and certified battery packs to simplify insurance/fire safety.

## 3. Hardware Diagram Narratives

### Moisture-to-Water Control Loop

```
[Soil Probe]
   ↓ (Analog voltage)
[ESP32 ADC → Filter]
   ↓
[Moisture Logic]
   → (if dry) [Pump Driver MOSFET]
       ↓
[Peristaltic Pump]
       ↓
[Tubing Drip Emitter]
       ↓
[Plant Root Zone]
```

### Power Management State Machine

```
Inputs: [AC Adapter] [Battery Pack] [Solar Panel]
        ↓            ↓             ↓
   [Power OR-ing + Charge Controller]
        ↓
   [5V Buck] → [ESP32 + Sensors]
        ↓
   [12V Rail] → [Pumps]

States:
1. Plug-In (AC supplies load, charges battery)
2. Battery Discharge (solar absent, pumps limited to duty cycle)
3. Solar Assist (panel > load, charges battery)
4. Deep Sleep (ESP32 low-power, pumps locked out)
5. Protection (undervoltage or over-temp, notify user)
```

### Fluid Path with Shared Reservoir

```
[Reservoir]
  ↓ (Bulkhead fitting)
[Check Valve]
  ↓
[Pump Manifold]
  ↙      ↘
[Valve A] [Valve B] ...
  ↓          ↓
[Tubing]   [Tubing]
  ↓          ↓
[Plant A] [Plant B]

Return sensors (flow or moisture) feed back to controller for each branch.
```

### Wiring & Pinout Reference (Bench Prototype)

| Subsystem                    | Component               | ESP32 Pins / Wiring                                                                                 | Notes                                                                                       |
| ---------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Soil sensing                 | Capacitive probe V2     | `VCC → 3V3`, `GND → GND`, `OUT → GPIO34 (ADC1_CH6)` with RC filter (10 kΩ series, 0.1 µF to ground) | Use shielded cable or twisted pair to reduce noise; conformal coat tip except sensing area. |
| Pump drive (preferred)       | N-channel MOSFET module | `Gate → GPIO26` via 100 Ω resistor, `Source → GND`, `Drain → Pump -`                                | Place flyback diode (1N5819) across pump leads (cathode to +). Tie pump + to 5 V supply.    |
| Pump drive (kit relay)       | 1-ch relay IN pin       | `IN → GPIO26`, `VCC → 5 V`, `GND → GND`                                                             | Set `relay` LOW-level active in firmware; expect audible clicks.                            |
| Reservoir sensing (optional) | Float switch            | `Switch → GPIO32` with pull-up                                                                      | Mount near minimum water line.                                                              |
| Status LED                   | WS2812 or single LED    | `GPIO2` (built-in) or external pin with 330 Ω resistor                                              | Useful for indicating scenario tests.                                                       |
| Power rails                  | 5 V / 3V3               | 5 V from bench supply → pump + relay; ESP32 USB for 5 V and on-board 3V3 LDO                        | Common ground between pump supply and ESP32 is mandatory.                                   |

**Tubing routing**: Reservoir (below ESP32) → pump inlet via shortest possible path → pump outlet to drip emitter; keep tubing secured to avoid siphon when pump off. Add check valve near reservoir if it sits higher than pot.

**Safety notes**

- Never power the pump without water; prime lines first.
- If using the relay, ensure total pump current < relay rating (usually 10 A but derate significantly).
- Keep flyback diode oriented correctly; reverse wiring will short the supply.
- Label alligator clips or Dupont leads to prevent swapping VCC/GND on the capacitive sensor (can permanently damage it).

## 4. Vendor Comparisons & Selection Heuristics

- **Controllers**: ESP32 offers Wi-Fi, OTA, and ESPHome compatibility per Context7 docs. Use Raspberry Pi Pico W only if MicroPython workflows are preferred; it lacks native ADC filtering for long leads.
- **Soil Probes**: Choose capacitive over resistive to reduce corrosion. For high-end installs, Vegetronix VH400 (Mouser) offers deeper accuracy but costs ~$50.
- **Pumps**: Peristaltic models protect water quality (tubing only contact) and self-prime; diaphragm pumps move more water but need valves to prevent siphoning.
- **Reservoirs**: Opaque HDPE jugs resist algae; glass is better indoors if aesthetics matter. Keep openings wide enough for cleaning brushes.
- **Tubing**: Silicone is flexible but permeable; use polyurethane for long runs or patio installs.
- **Power**: For battery-first builds, pick 18650 cells from reputable vendors (Keeppower, Samsung 30Q). Pair with smart charger plus BMS that exposes I2C telemetry if possible.

## 5. Prototyping & Testing Checklist

1. **Bench Bring-Up**
   - Validate soil probe readings in dry, damp, and saturated soil cups; log ADC deltas.
   - Prime peristaltic pump with dyed water to ensure flow direction and leak-free fittings.
2. **Safety & Failover**
   - Simulate empty reservoir; confirm float sensor halts pump and triggers alert.
   - Run pump stall test (pinched tube) to ensure overcurrent detection trips.
3. **Power Trials**
   - Measure idle vs active current; verify deep sleep draws < 200 µA.
   - Battery runtime test at 22 °C and 35 °C for patio scenarios.
4. **Environmental**
   - Condensation test inside enclosure after watering cycle.
   - UV exposure test on 3D-printed shell (place outdoors for 48 hours) to observe discoloration.
5. **Aesthetic Fit**
   - Place shell adjacent to pots of differing diameters; ensure cable exits remain hidden.

### Bench Prototype Procedure (Single Planter Loop)

1. **Parts list**
   - ESP32 DevKitC flashed with ESPHome test firmware.
   - WayinTop capacitive sensor + relay + pump assembly (or MOSFET driver swap).
   - 500–750 mL reservoir (graduated cylinder preferred), 1 m vinyl tubing, catch tray.
   - Adjustable bench supply or 5 V USB power brick, multimeter, inline ammeter.
2. **Wiring narrative**
   - Connect sensor VCC to ESP32 3V3, GND common, analog output to GPIO34 with RC filter (10 kΩ/0.1 µF).
   - Drive pump through MOSFET (preferred) or included relay; place flyback diode across pump leads.
   - Route tubing from reservoir → pump → drip emitter pointed at soil cup; insert probe ~3 cm deep.
3. **Test script**
   - Calibrate sensor with dry soil sample (`dry_cal`) and saturated sample (`wet_cal`); log ADC counts.
   - Scenario A (dry trigger): Start with oven-dried soil, record baseline moisture, run control loop; confirm pump runtime matches expected volume (measure by graduated cylinder) and soil moisture climbs into target band within 5 minutes.
   - Scenario B (reservoir empty): Drain reservoir, attempt watering; verify firmware raises `reservoir_low` event and locks pump.
   - Scenario C (stuck pump): Pinch tubing mid-run to force stall; confirm current spike trips timeout and logs fault.
4. **Success criteria**
   - Moisture readings stabilize within ±3% of reference probe.
   - Pump delivery error < ±10 mL compared to commanded amount.
   - All safety scenarios emit MQTT/serial logs and prevent runaway watering.

## 6. Debugging Tips

- **Noisy Moisture Readings**: Twist soil-probe wires, add RC filter (~10 kΩ & 0.1 µF) near ADC, enable ESPHome sliding window filters.
- **Pump Not Priming**: Install one-way check valve close to pump, elevate reservoir relative to pump inlet, purge air by manually running pump.
- **Reservoir Alert False Positives**: Add moving-average filter to ultrasonic data or switch to reed float for turbulent water.
- **Battery Drain Too Fast**: Confirm Wi-Fi signal strength (RSSI > -65 dBm) to avoid retries; extend ESPHome deep sleep interval.
- **Solar Underperformance**: Tilt panel to latitude angle (~35° for Oklahoma City), clean dust weekly, log daily Wh via coulomb counter.

## 7. Formulas & Quick References

- **Moisture Calibration**
  ```
  MoisturePercent = (ADC_raw - DryCal) / (WetCal - DryCal) × 100
  ```
- **Water Volume Estimate**
  ```
  Volume_mL = FlowRate_mL_per_min × RunTime_min
  Example: 150 mL/min × 0.6 min ≈ 90 mL
  ```
- **Battery Runtime**
  ```
  Runtime_hours = (Battery_mAh × NominalVoltage × 0.85) / Load_mW
  ```
- **Solar Harvest**
  ```
  Daily_Wh = Panel_W × Peak_Sun_Hours (OK summer ≈ 5.5) × 0.75 efficiency
  ```
- **Reservoir Refill Interval**
  ```
  DaysUntilEmpty = Reservoir_mL / AvgDailyDispense_mL
  ```

## 8. Ordering Notes for Oklahoma

- **Shipping Speed**: Mouser (Dallas) often arrives next business day via ground; Digi-Key requires 2 days. USPS Priority from SparkFun (Colorado) averages 3 days.
- **Weather Considerations**: Avoid leaving Li-ion packages on porch in peak summer heat (>100 °F). Request signature or deliver to office.
- **Local Retail**: micro:bit & robotics shops in OKC sometimes stock ESP32 boards/pumps for emergency replacements.
- **Customs/Regulations**: No special import rules for small electronics, but batteries must ship via ground—factor into timelines before plant vacations.

## 9. Reuse Guidance & Reference Notes

- This document doubles as a reference playbook for future irrigation or hydroponic projects: BOM tiering, state-machine diagrams, and prototyping checklist can be copied outright.
- Keep measured specs (flow per voltage, sensor offsets) logged under `/projects/soil-monitor-automation/docs/reference/labs/` for reuse.
- Document Amazon/marketplace purchases with SKU photos to reduce ambiguity during replacements.
