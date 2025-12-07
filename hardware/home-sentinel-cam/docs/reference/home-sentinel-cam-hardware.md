# Home Sentinel Cam - Hardware Reference & BOM

## 1. Bill of Materials (BOM)

### Tier A – Indoor Pet Tracking MVP (~$165)

| Component | Specification / Notes | Preferred Vendor (ships to OK) | Est. Price (USD) | Link |
| --- | --- | --- | --- | --- |
| Compute Module | Raspberry Pi 5 (8GB) or Pi 4 (4GB if 5 unavailable); supports GPU-accelerated CV | Adafruit / SparkFun (Pi 5 often via Micro Center pickup) | $80 | <https://www.adafruit.com/product/5812> |
| Camera | 8MP HQ camera with IR-cut filter switch | Adafruit / Digi-Key | $35 | <https://www.adafruit.com/product/4561> |
| IR Illumination | 850nm IR LED ring, 5V @ 500mA | SparkFun | $12 | <https://www.sparkfun.com/products/9570> |
| Audio Input | I2S MEMS microphone (SPH0645LM4H) | Adafruit | $7 | <https://www.adafruit.com/product/3421> |
| Audio Output | 3W 4Ω weather-rated speaker + MAX98357A I2S amp | Adafruit | $10 | <https://www.adafruit.com/product/3006> |
| Storage | 64GB A2 microSD card (UHS-I) | Digi-Key | $12 | <https://www.digikey.com/en/products/detail/sandisk/ SDSQXCD-064G-GN6MA/5419236> |
| Power | USB-C 5V/3A PSU with inline switch | SparkFun / Mouser | $12 | <https://www.sparkfun.com/products/16744> |
| Enclosure | 3D-printed PETG planter shell + lens window (local print) | Local makerspace | $15 | N/A |
| Misc | JST connectors, ribbon cables, fasteners | Digi-Key | $12 | Example kit: <https://www.digikey.com/en/products/detail/adafruit-industries-llc/5521/6820970> |

### Tier B – Outdoor/Solar + Servo Prototype (~$235)

| Component | Specification / Notes | Vendor | Est. Price | Link |
| --- | --- | --- | --- | --- |
| Compute | NVIDIA Jetson Orin Nano 8GB dev kit (for heavier models) or Raspberry Pi CM4 + Coral USB accelerator | Mouser / SparkFun | $199 (Orin Nano) / $150 (CM4+Coral) | <https://www.sparkfun.com/products/22847> |
| Camera | 12MP global shutter module + weatherproof lens | Arducam via Digi-Key | $60 | <https://www.digikey.com/en/products/detail/arducam/BOB0037/14890053> |
| Servo Gimbal | 2-axis pan/tilt servo kit (metal gear) | SparkFun / Actobotics | $35 | <https://www.sparkfun.com/products/16836> |
| Motor Driver | PCA9685 16-channel PWM board | Adafruit | $15 | <https://www.adafruit.com/product/815> |
| Battery Pack | 4-cell 18650 Li-ion sled + 10A BMS (14.8V nominal) | Mouser / Batteryspace | $40 | <https://www.batteryspace.com/li-ion-18650-4s2p-14-8v-5-2ah-battery-pack.aspx> |
| Charge Controller | Victron SmartSolar MPPT 75/10 or Drok 10A | Mouser | $90 | <https://www.mouser.com/ProductDetail/Victron-Energy/SCC075010060R> |
| Solar Panel | Anker 625 (100W foldable) or Goal Zero Boulder 50 | Anker / Amazon | $329 (street) | <https://www.anker.com/products/a2431> |
| Weather Enclosure | IP66 polycarbonate junction box + silicone gasket | Digi-Key | $25 | <https://www.digikey.com/en/products/detail/bud-industries/NBF-32018/3677970> |
| Heater Pad (cold climates) | 12V 5W silicone heater with thermostat | SparkFun | $18 | <https://www.sparkfun.com/products/11289> |

### Tier C – Production-Oriented BOM Target (<$140 in qty 100)

| Subsystem | Direction |
| --- | --- |
| Compute | Custom SOM (ESP32-S3 + Himax HM01B0 sensor) + external NPU (Kendryte K230) for low-power inference |
| Power | Custom PCB with USB-C PD in, 2x18650 slots, integrated BMS + coulomb counter |
| Audio | Board-mounted PDM mic + IP67 micro speaker; conformal coated |
| Connectivity | Dual-band Wi-Fi + BLE 5; optional LTE daughter card |
| Enclosure | Injection-molded ABS with UV stabilizer; magnetic battery door |
| Estimated BOM | $95-$120 (excluding tooling) |

## 2. Ordering Guidance

- **Lead times**: Pi 5 boards fluctuate; Mouser often restocks weekly but sells out within hours—set stock alerts. Jetson Orin Nano typically ships within 3-5 business days. Servo kits usually in stock.
- **Regional shipping**: Adafruit ships from NYC; 2-day UPS Ground to Oklahoma. SparkFun (Colorado) ships 1-2 days via USPS Priority. Mouser (Texas) often arrives next day via ground.
- **Bundling tips**: Combine passive components (headers, cables) in a single Digi-Key order to minimize shipping. Order spare ribbon cables; CV work benefits from hot spares.
- **Certification**: For battery packs, prioritize UL-listed cells when possible to simplify eventual compliance.
- **Solar gear**: Anker panels usually sourced via Amazon with Prime fulfillment; verify connectors (often XT60) and adapt to MPPT input.

## 3. Hardware Diagram Narratives

### Signal Chain
```
Lens → Image Sensor (CSI) → MIPI CSI Ribbon → Edge Compute ISP
                                      ↓
                                   GPU/NPU
                                      ↓
                        Detection Engine (pet/human/intruder)
                                      ↓
                          Event Buffer → Storage → Alerts/App
```

### Power Management State Machine
```
Solar/USB Input → MPPT/PD Negotiation → BMS → Battery Pack
      ↑                                     ↓
      └────── Telemetry MCU ←→ App (battery %, cycles, swap ETA)

States: 
 1. Grid Power (5V) 
 2. Battery Discharge 
 3. Solar Charge + Pass-through 
 4. Hot-Swap (secondary pack engaged) 
 5. Deep Sleep (servo + IR off, CV at 5 FPS)
```

### Servo Follow Loop
```
Target Detection → Position Error Calculation → PID Controller → PWM Driver (PCA9685) → Pan/Tilt Servos
                                                                ↓
                                                      IMU Feedback (optional) → Stabilization
```

## 4. Vendor Comparisons & Selection Heuristics

- **Compute**: Start with Raspberry Pi 5 for dev (broad community support). If supply issues arise, pivot to ESP32-S3 (low power) for static cams or Jetson Orin Nano for heavy CV workloads.
- **Camera Pipeline**: Arducam modules provide interchangeable lenses; choose global shutter for servo tracking to reduce motion blur.
- **Audio**: Adafruit’s MAX98357A breakout integrates I2S amp + speaker connector—ideal for quick prototypes. For outdoor units, swap speaker with IP67-rated driver from CUI (Mouser).
- **Power**: For plug-in units, high-quality USB-C PD bricks (Anker, iWalk) reduce noise. For solar, prefer MPPT controllers with Bluetooth telemetry (Victron) for easier debugging.
- **Mechanical**: PETG for indoor prints (heat resistant), ASA or ABS for outdoor to handle UV. Use brass heat-set inserts for repeated access panels.

## 5. Prototyping & Testing Checklist

1. **Bench Bring-Up**
   - Validate camera stream at 30 FPS with IR LEDs cycling.
   - Run thermal profile for 30 minutes; record temps near SoC and IR driver.
2. **Detection Calibration**
   - Collect 200+ dog samples (sitting, walking, sleeping); label using CVAT.
   - Train TensorFlow Lite model; verify inference speed (<35ms/frame) on Pi 5.
3. **Audio Subsystem**
   - Loopback latency test (two laptops + oscilloscope) to hit <400 ms.
   - Speaker distortion test at 80 dB @ 1m.
4. **Power Trials**
   - Battery runtime measurement at ambient 22°C and 35°C.
   - Solar recharge test: 4-hour Oklahoma sun (≈700 W/m²) to log charge curve.
5. **Environmental**
   - Spray test (IP54) for outdoor enclosure.
   - Vibration test for servo mount when device rotates repeatedly for 1 hr.

### 5.1 Dog Classifier Dataset Plan

| Step | Description | Owner | Tooling |
| --- | --- | --- | --- |
| **Data Inventory** | Compile existing pet footage + stock datasets (Stanford Dogs, COCO) and tag for licensing; prioritize founder’s dog in multiple rooms. | CV lead | Google Drive + catalog spreadsheet |
| **Capture Campaign** | Record 7 days of footage across lighting conditions (day/night IR, indoor/outdoor). Use Pi 5 prototype + GoPro as backup. | Founder + hardware lead | Shotlist + checklist |
| **Privacy & Consent** | Log consent from household members/guests; blur faces before sharing externally. | PM/legal | Retention policy doc |
| **Annotation** | Upload clips to CVAT/Label Studio; annotate bounding boxes + pose (sitting, walking, napping, jumping). Target ≥2,000 labeled frames, 400 nap samples. | CV contractors | CVAT, Label Studio |
| **Augmentation** | Generate synthetic variants (motion blur, low light, occlusions) to improve robustness. | CV engineer | Albumentations pipeline |
| **Dataset Split & Storage** | Maintain train/val/test split (70/20/10) stored in MinIO/S3 bucket with versioning; checksum each release. | DevOps | DVC + S3-compatible storage |
| **Model Registry Hooks** | Tag dataset versions with semantic commits that map to deployed models for traceability. | ML Ops | DVC + Git |

### 5.2 Power/Battery Prototype Schedule

| Week | Milestone | Success Criteria |
| --- | --- | --- |
| Week 1 | Assemble dual-18650 sled + 5 V buck, integrate INA219 sensor for telemetry. | Continuous 12 h bench runtime at 8 W load, telemetry streamed to MQTT. |
| Week 2 | Hot-swap test with supercap buffer; document swap procedure. | Swap completes with <1 s video drop, no reboot, event logged. |
| Week 3 | Solar charge integration using Anker 100 W + Victron MPPT; outdoor test rig. | ≥300 Wh harvested over 5.5 sun hours, battery SOC graph recorded. |
| Week 4 | Outdoor thermal soak (35 °C ambient) with IR + audio active. | Pack temp stays <55 °C, no throttling. |
| Week 5 | Servo SKU stress test (pan/tilt cycles + audio) on battery only. | ≥8 h runtime, pack voltage >12 V at cutoff, servo noise logged. |
| Week 6 | Documentation + BOM update. | Publish report, update hardware ref + power firmware settings. |

## 6. Prototype Stack (Bench v1)

| Subsystem | Selected Parts | Notes |
| --- | --- | --- |
| Compute | Raspberry Pi 5 (8 GB) + active heatsink/fan | Boot Raspberry Pi OS Bookworm Lite; enable PCIe if NVMe sled used later. |
| Camera | 8 MP HQ camera + 6 mm lens + IR-cut switch | Mount to mini tripod; include IR LED ring for low-light testing. |
| Storage | 64 GB A2 microSD | Flash via `rpi-imager`; keep spare card with diagnostic image. |
| Audio | SPH0645 I2S mic + MAX98357A amp + 3 W 4 Ω speaker | Mount mic away from fan noise; drive speaker from 5 V rail with bulk cap. |
| Power | Dual-18650 sled + boost converter (5 V/3 A) + INA219 inline sensor | Include USB-C PD adapter for bench supply fallback. |
| Networking | Onboard Wi-Fi 6E + USB 1 GbE dongle (optional) | Prefer Ethernet during firmware flashing and OTA testing. |
| Actuation (stretch) | PCA9685 PWM board + MG996R or equivalent servos | Only attach when follow-mode firmware ready; add 5 V buck dedicated to servos. |
| Fixture | PETG plant-shell mock + aluminum base plate | Allows airflow + attachment for camera, mic, IR ring. |

**Additional Materials**
- ESD mat + wrist strap
- JST-SH pigtails, Dupont jumpers, heat-shrink assortment
- USB-C inline power meter for quick consumption checks
- Thermal pads/heatsink putty for SoC-to-plate coupling

## 6. Debugging Tips

- **No video feed**: Check CSI ribbon orientation, run `libcamera-hello`; inspect dmesg for sensor detection.
- **Classifier slowdowns**: Enable Pi 5 turbo mode, ensure swap disabled, verify GPU memory split (set to 512MB).
- **False pet alerts**: Review dataset for human-on-floor scenarios; add mask zones to ignore fireplace TV or fan.
- **Audio feedback loops**: Add talk/listen half-duplex gating; ensure amp ground isolated from mic ground.
- **Battery drops on servo motions**: Provide dedicated 5V buck converter for servos; add large electrolytic capacitor (>470 µF) near driver.

## 7. Formulas & Quick References

- **Battery Life Estimate**
  ```
  Runtime_hours = (Battery_mAh × 0.8) / Average_Load_mA
  Example: (5200 mAh × 0.8) / 350 mA ≈ 11.9 hours
  ```
- **Solar Harvest Estimate**
  ```
  Daily_Wh = Panel_Watts × Peak_Sun_Hours × System_Efficiency
  OKC summer example: 100W × 5.5 × 0.75 ≈ 412 Wh (enough for 48h camera at 8.5W)
  ```
- **Servo Torque Margin**
  ```
  RequiredTorque = (CameraMass × ArmLength × 9.81) × SafetyFactor (≥1.5)
  ```
- **Heat Dissipation**
  ```
  ΔT ≈ (Power_W × ThermalResistance_C/W)
  Add copper heat spreader if ΔT > 25°C in sealed enclosure.
  ```

## 8. Ordering Notes for Oklahoma

- **Local resources**: OU Innovation Hub, Tulsa Fab Lab for 3D printing and PCB milling.
- **Retail backups**: Micro Center (Dallas) often stock Raspberry Pi units if online vendors sold out; 3-hour drive from OKC.
- **Logistics**: Avoid shipping Li-ion batteries via air when temperatures exceed 95°F; ground shipping recommended in summer.

## 9. Reuse Guidance

This reference is intentionally modular—future hardware-heavy projects can copy:
- BOM template (Tier structure, vendor emphasis).
- Power management flow (solar + BMS + hot-swap).
- Prototyping checklist and debugging heuristics.
- Formula snippets for quick back-of-the-envelope planning.

