# Prototype Bench Setup Guide

## 1. Prep & Safety
- Work on an ESD mat with grounded wrist strap.
- Keep Li-ion cells in fireproof bag until needed; inspect for swelling.
- Verify bench PSU and USB-C adapters are set to 5 V before connecting.
- Label all harnesses (camera, mic, power) to prevent miswiring.

## 2. Wiring Checklist
1. **Compute & Camera**
   - Attach HQ camera via CSI ribbon (blue tab toward Ethernet port).
   - Secure lens + IR-cut switch; mount to tripod or fixture plate.
2. **Audio Path**
   - SPH0645 I2S mic → Pi pins: `3V3`, `GND`, `SCK (GPIO18)`, `WS (GPIO19)`, `SD (GPIO20)`.
   - MAX98357A amp → `5V`, `GND`, `BCLK (GPIO18)`, `LRCLK (GPIO19)`, `DIN (GPIO21)`.
   - Connect speaker leads; add 470 µF capacitor across amp supply.
3. **Power**
   - Dual-18650 sled → boost converter → Pi 5 USB-C (or 5 V/GND header via PD board).
   - Insert INA219 sensor between battery pack and boost input for current sensing.
4. **Peripherals**
   - Plug USB keyboard + HDMI for first boot (or use serial console).
   - Optional USB Ethernet for reliable flashing.

## 3. Software Bring-Up
1. Flash Raspberry Pi OS (Bookworm Lite, 64-bit) to 64 GB microSD.
2. Enable SSH, I2C, SPI via `raspi-config`.
3. Update packages and install dependencies:
   ```
   sudo apt update && sudo apt upgrade -y
   sudo apt install -y python3-pip python3-venv git mosquitto-clients i2c-tools
   ```
4. Clone firmware repo (placeholder) and install Python requirements in venv.
5. Run `libcamera-hello --timeout 10000` to verify video feed.
6. Record baseline power draw:
   ```
   i2cset -y 1 0x40 0x00 0x3f      # INA219 calibration example
   i2cget -y 1 0x40 0x04 w         # bus voltage
   i2cget -y 1 0x40 0x02 w         # current
   ```

## 4. Quick Functional Test
1. Start motion detection service (script TBD) and confirm logs show FPS ≥15.
2. Play audio tone through speaker (e.g., `aplay tone.wav`) and confirm mic loopback.
3. Trigger IR LEDs, capture frame in low light to ensure exposure adjustments.
4. Hot-swap power source: transition from bench PSU to battery sled while pinging Pi; verify no reboot.

## 5. Power Telemetry & Hot-Swap Notes
1. **INA219 Calibration**
   - Example Python snippet:
     ```python
     from adafruit_ina219 import INA219
     import board, busio
     i2c = busio.I2C(board.SCL, board.SDA)
     ina = INA219(i2c)
     ina.configure(rshunt_ohms=0.1, max_expected_amps=3.2)
     print(ina.bus_voltage, ina.current, ina.power)
     ```
   - Publish readings every 5 s to MQTT topic `sentinel/power/<device_id>`.
2. **MQTT Publishing**
   ```
   mosquitto_pub -h <broker> -t sentinel/power/pi5-01 -m '{"voltage":5.1,"current":1.2,"power":6.1}'
   ```
   - Automate via systemd service running telemetry script.
3. **Hot-Swap Procedure**
   - Ensure secondary source (bench PSU or second battery) is active and at 5 V before disconnecting primary.
   - Log swap event:
     ```
     mosquitto_pub -h <broker> -t sentinel/power/pi5-01/event -m '{"event":"hotswap","time":"<ISO8601>"}'
     ```
   - Verify `dmesg` shows no undervoltage warnings (`vcgencmd get_throttled` should return `0x0`).
4. **Alerts**
   - Set MQTT rule to alert when current >2.5 A for >3 s or voltage <4.8 V.
   - Record alert ID in prototype test log.

## 5. Shutdown & Storage
- Use `sudo shutdown -h now`; wait for LEDs to stop before removing power.
- Disconnect Li-ion pack; store at ~50% charge if not used within 24 h.
- Log results in prototype test log template.

