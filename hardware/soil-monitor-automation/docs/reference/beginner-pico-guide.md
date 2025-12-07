# Beginner Visual Guide: Soil Monitor with Pico W

This guide maps your WayinTop sensor kit and SunFounder breadboard components to a simple, visual workflow.

## 1. Your Parts Table

| Part Name | Source | Look For... | Role |
| --- | --- | --- | --- |
| **Pico W** | SunFounder Kit | Green board, USB connector | The "Brain" |
| **Soil Sensor** | WayinTop Kit | Long black PCB fork + small circuit board | The "Nose" (sniffs moisture) |
| **Water Pump** | WayinTop Kit | Small white motor with tubes | The "Hands" (moves water) |
| **Relay Module** | WayinTop Kit | Blue cube on a small board | The "Switch" (controls pump power) |
| **Power Supply** | Your House | USB wall charger (5V) | The "Energy" |

---

## 2. The Wiring Map (ASCII Art)

Imagine your breadboard rails are power lines:
- **Red Rail (+)**: 5V Power (from USB/VBUS)
- **Blue Rail (-)**: Ground (GND)

```text
       [ USB CABLE FROM WALL ]
              |
      +-------|-------+
      |  RPi Pico W   |
      |               |
      |   VBUS (40) --+------------> RED RAIL (+) [5V Power]
      |    GND (38) --+------------> BLUE RAIL (-) [Ground]
      |               |
      |   GP26 (31) --+----[Signal Wire]----> [SOIL SENSOR "AOUT"]
      |   GP15 (20) --+----[Signal Wire]----> [RELAY "IN"]
      +---------------+

          [ SOIL SENSOR ]                       [ RELAY MODULE ]
          |  VCC  | -> 3V3 (Pico Pin 36)        |  VCC  | -> RED RAIL (+)
          |  GND  | -> BLUE RAIL (-)            |  GND  | -> BLUE RAIL (-)
          |  AOUT | -> Pico GP26                |  IN   | -> Pico GP15
                                                |       |
                                                +--[NO]-+---> [PUMP RED WIRE]
                                                |       |
                                         +----->+--[COM]+---> RED RAIL (+)
                                         |
                                  [ PUMP MOTOR ]
                                         |
                                         +------------------> BLUE RAIL (-)
```

**Safety Check:**
1. **PUMP BLACK WIRE** goes directly to Blue Rail (-).
2. **PUMP RED WIRE** goes to Relay "NO" (Normally Open).
3. **RELAY COM** goes to Red Rail (+).
4. *Result*: The pump only gets power when the relay clicks "ON".

---

## 3. How It Works (The "Comic Strip")

### Frame 1: The Daily Check
**Scene**: It's 9:00 AM. The Pico wakes up.
```text
   [ Pico ]
      | "Hey Sensor, how dry is it?"
      v
   [ Sensor in Soil ]
      | "Reading: 2.8 Volts (Very Dry!)"
      v
   [ Pico ]
      | "Uh oh. Threshold is 2.0 Volts. Time to water."
```

### Frame 2: Action Time
**Scene**: Pico sends the command.
```text
   [ Pico ]
      | "GPIO 15: GO HIGH!"
      v
   [ Relay ]
      | *CLICK* (Connects power)
      v
   [ Pump ]
      | *WHIRRRRR*
      | (Water flows from bowl -> plant)
```

### Frame 3: The Soak
**Scene**: Water hits the soil. The sensor reacts.
```text
   [ Water ]
      | (Soaks into dirt around probe)
      v
   [ Sensor ]
      | "Whoa! Resistance dropping!"
      | "Reading: 1.5 Volts (Nice and damp)"
```

### Frame 4: Mission Complete
**Scene**: Pico sees the new number.
```text
   [ Pico ]
      | "Reading is safe now."
      | "GPIO 15: GO LOW!"
      v
   [ Relay ]
      | *CLICK* (Disconnects power)
      v
   [ Pump ]
      | *Silence*
      v
   [ Pico ]
      | "Good job team. Sleeping for 1 hour."
```

---

## 4. Next Steps for You
1. **Build the circuit** on your breadboard following the ASCII map.
2. **Prime the pump**: Suck a little water into the tube so the pump isn't spinning air.
3. **Test safely**: Keep the electronics (Pico/Breadboard) on a table, and the water bowl on the floor or a tray.
4. **Code it**: Open Thonny, use the basic `AnalogIn` code for the sensor and `DigitalInOut` for the relay.

