# Discreet Motion Detector – Hardware Reference

## Bill of Materials

### MVP Tier (per sensing node + LED accessory)
| Item | Spec & Purpose | Est. Price (USD) | Preferred Vendors |
|------|----------------|------------------|-------------------|
| ESP32-S3 module (Adafruit Feather ESP32-S3, Prod #5770) | Dual-core MCU with Wi-Fi + BLE, native USB, deep-sleep current <20 µA | $19.95 | [Adafruit](https://www.adafruit.com/product/5770) |
| Panasonic EKMC1601111 PIR | 5 m detection, low power | $12.00 | [Digi-Key](https://www.digikey.com/en/products/detail/panasonic-electronic-components/EKMC1601111/5036763) |
| SparkFun A111 Pulsed Radar (SEN-16784) | mmWave presence sensing for pet vs human discrimination | $49.95 | [SparkFun](https://www.sparkfun.com/products/16784) |
| BQ24074 LiPo Charger + PowerPath breakout | Handles charging + load sharing for swappable packs | $6.95 | [Adafruit](https://www.adafruit.com/product/4410) |
| 18650 Li-ion 3400 mAh cell + protected holder | ≥30-day runtime target | $12.50 | [Mouser](https://www.mouser.com/ProductDetail/Keystone-Electronics/1043) |
| Waterproof NeoPixel Mini strip (IP67, 30 LED/m) | Shower indicator | $19.95 | [Adafruit](https://www.adafruit.com/product/2842) |
| ABS enclosure 120×60×40 mm with mounting kit | Discreet form factor, matte finish | $9.00 | [PolyCase](https://www.polycase.com/zg-094) |
| Magnetic reed tamper switch | Detect enclosure removal | $2.00 | [SparkFun](https://www.sparkfun.com/products/8642) |
| Optional Hub: Raspberry Pi Zero 2 W + PoE HAT | MQTT bridge, local LED orchestration | $30.00 | [Adafruit](https://www.adafruit.com/product/5291) |

### Advanced / Production Tier
| Item | Spec & Purpose | Est. Price (USD) | Vendors |
|------|----------------|------------------|--------|
| ESP32-C6 module (Wi-Fi 6 + Thread) | Future-proof radio stack, Matter-ready | $16.00 | [Mouser](https://www.mouser.com/ProductDetail/Espressif-Systems/ESP32-C6-MINI-1) |
| Infineon BGT60TR13C radar board | Higher resolution motion & direction sensing | $69.00 | [Digi-Key](https://www.digikey.com/en/products/detail/infineon-technologies/BGT60TR13C) |
| AMS AS7341 spectral light sensor | Ambient light compensation for LED brightness | $15.00 | [Adafruit](https://www.adafruit.com/product/4698) |
| Nordic nPM1300 BMS | Integrated buck, charger, fuel gauge | $12.00 | [Mouser](https://www.mouser.com/ProductDetail/Nordic-Semiconductor/nPM1300-QDAA-R7) |
| Custom Li-ion pack 4200 mAh with JST-PH | Extended runtime, BMS telemetry leads | $14.00 | [Tenergy](https://www.tenergy.com/lithium-ion-battery-packs/) |
| Injection-moldable enclosure w/ light pipe | Premium look, hidden mount | $18.00 | Local contract manufacturer |
| Home Assistant Yellow hub (CM4) | Centralized coordinator, future automation | $195.00 | [Mouser](https://www.mouser.com/ProductDetail/Nabu-Casa/HA-YELLOW-8GB) |
| Qi wireless charging base | Tool-free top-offs for swappable pack | $25.00 | [SparkFun](https://www.sparkfun.com/products/15214) |

> Prices use November 2025 list rates; expect ±15%. Choose vendors with fulfillment centers near Oklahoma (Adafruit, SparkFun, Mouser, Digi-Key) for 2-3 day ground shipping.

## Ordering Guidance
- **Batching**: Order sensing components in multiples of 5 to match PCB panelization; keep 10% spares for calibration casualties.
- **Lead times**: Radar modules (SparkFun A111, Infineon BGT60) can fluctuate up to 6 weeks; place PO early for pilot. Enclosures from PolyCase typically ship within 3 business days; custom molds require 5-6 weeks.
- **Logistics**: Consolidate Mouser + Digi-Key orders to leverage OKC regional ground (<3 days). For Li-ion packs, verify hazmat shipping; Tenergy offers UPS Ground to Oklahoma with <1 week lead time.
- **Kits & alternates**: SunFounder Sensor Kit v2 includes PIR/IMU options for breadboarding; not production-ready but expediates firmware bring-up.
- **Certification prep**: Begin FCC/IC pre-scan scheduling once enclosure + antenna placement freeze (target Sprint 3).

## Hardware Architecture Narratives
1. **Signal Chain**: PIR provides low-power wake; mmWave validates presence and estimates direction → ESP32-S3 aggregates, timestamps, encrypts → sends event to home Wi-Fi router (primary path) and optionally mirrors to Pi MQTT hub for LED failover → LED driver receives rule-based command for local feedback even if cloud unreachable.  
2. **Power State Machine**:  
   - Idle deep sleep (<50 µA).  
   - Motion pre-trigger warms mmWave + MCU for 5s burst.  
   - Transmission window sends packet (<150 ms).  
   - Periodic (hourly) heartbeat reports SOC/BMS telemetry.  
3. **Data Sync**: On hub loss, ESP32 caches last 200 events in FRAM; once MQTT broker reachable, flush with timestamps to preserve path history continuity.

## Component Selection Heuristics
- Prefer combo of PIR + mmWave to reduce false positives; PIR handles macro motion, mmWave differentiates slow pet movement.
- Choose modules with open SDKs (ESP-IDF, Zephyr) to expedite OTA pipeline.
- Match enclosure plastics with antenna placement—ABS with internal patch antenna requires clearance >3 mm to avoid detuning.
- Reserve 20% PCB area for future sensors (temperature, CO2) for roadmap flexibility.

## Battery Swap SOP
1. Ship two labeled 18650 packs per node (A/B). Keep one in cradle, one in device.  
2. App reminder triggers at 20% SOC (or projected <48h) with instructions and LED blink pattern (blue).  
3. Slide rear hatch, remove depleted pack, insert charged spare (keyed polarity).  
4. Place depleted pack into USB-C cradle using BQ24074 board; indicator LED amber = charging, green = ready.  
5. App logs cycle count, resets reminder window (goal: ≥30-day intervals).  
6. Monthly: tap housing to enter diagnostic mode; firmware publishes BMS stats for health analytics.

## Connectivity Validation Checklist
1. **Wi-Fi onboarding**: Use ESP-IDF provisioning manager (SoftAP or BLE) to collect SSID/password, then persist in NVS; block until `wifi_prov_mgr_is_provisioned` reports true.  
2. **Hub optionality**: Configure Raspberry Pi Zero W running Mosquitto; nodes publish to both home broker and Pi topic for LED fallbacks.  
3. **Failover test**: Disconnect WAN; verify Pi-driven LED alerts still fire within 3 seconds.  
4. **RSSI survey**: During install, app surfaces RSSI > -70 dBm requirement; prompt user to reposition or add hub if weaker.  
5. **Security**: Prefer WPA2 at minimum; when SoftAP scheme used, rotate SSID/service key per provisioning session.

## Prototyping & Debugging Checklist
1. Verify PIR baseline noise with enclosure assembled; adjust window frosting to keep discrete look.  
2. Run thermal soak test (40 °C) to ensure BMS throttles charge current.  
3. EMI pre-scan for Wi-Fi + mmWave harmonics; add ground pours as needed.  
4. Test LED module in steam environment (simulate shower) for condensation ingress (IP67 gaskets).  
5. Validate OTA recovery: interrupt firmware upload mid-transfer, confirm watchdog reboots to previous image.

## Vendor Comparison Notes
- **Adafruit**: Fast prototyping boards, strong documentation; ideal for MVP builds.  
- **SparkFun**: Radar + sensor specialties; open-source reference designs for mmWave.  
- **Mouser (Mansfield, TX)**: Closest major distributor to OK, reliable stock for MCU/BMS.  
- **Digi-Key**: 24/7 service, good for last-minute PIR/connector replenishment.  
- **PolyCase vs Hammond**: PolyCase offers shorter custom machining turnaround; Hammond better for metal enclosures if shielding needed.

## Debugging Tips & Formulas
- **Battery life estimate**:  
  ```
  Runtime (days) ≈ (Capacity_mAh × 0.8) / (AvgCurrent_mA × 24)
  ```
  Aim for AvgCurrent ≈ 4 mA to meet 30-day goal with 3400 mAh cell.
- **Link budget sanity**:  
  ```
  RSSI_expected = TxPower + AntennaGain - PathLoss(d) - FadeMargin
  ```
  Keep RSSI > -70 dBm in hallway deployments (use hub extenders if needed).
- **Calibration logging**: Capture 20 samples per persona (adult, child, pet) to build threshold table before deployment.

## Ordering Risks & Mitigations
- Sensor EOLs: Track manufacturer PCNs; stock 6 months of PIR/mmWave modules.  
- Battery shipping restrictions: Pre-qualify carriers; maintain SDS sheets on site.  
- Hub scarcity: Keep Raspberry Pi alternatives (Radxa Zero, ESP32 gateway) validated.

## Future-Proofing Notes
- Design PCB with castellated edges for module swap (ESP32-S3 ↔ ESP32-C6).  
- Provide header for Matter/Thread co-processor if standards adoption accelerates.  
- Consider pogo-pin charging cradle to enable fully sealed enclosures (no USB port).  
- Logging format should align with future ML privacy reviews (anonymized event tuples).

