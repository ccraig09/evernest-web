# Discreet Motion Detector Intake Brief

```json
{
  "project_name": "Discreet Motion Detector",
  "session_type": "founder_call",
  "date": "2025-11-19",
  "participants": ["Founder", "Spouse (secondary stakeholder)"],
  "summary": "Design a discreet, battery-friendly in-home motion sensing system that can alert adult occupants and optionally log pet movement history without resembling an obvious security camera.",
  "business_goals": [
    "Increase household awareness of hallway/door movement without obtrusive cameras.",
    "Provide peace of mind for parents (alerts while in shower/bedroom).",
    "Extend to pet activity tracing for safety insights."
  ],
  "primary_users": [
    "Adult residents who want subtle hallway presence alerts.",
    "Pets as tracked entities, with owners reviewing paths/history."
  ],
  "critical_features": [
    "Discreet motion detection tuned for humans/pets.",
    "Phone and/or in-room LED alerts when someone approaches the bedroom door.",
    "History tracking by zone (e.g., bedroom to hallway, stairs).",
    "Swappable 18650 battery packs with onboard BMS plus optional wired mode."
  ],
  "constraints": {
    "budget": "Not stated; expect consumer-grade BOM (<$200 per node target).",
    "timeline": "Not specified; assume rapid prototype within 1-2 quarters.",
    "compliance": "Home IoT best practices, privacy-first (no cameras).",
    "power_strategy": "Primary: swappable 18650 Li-ion packs charged via USB-C cradle; secondary: future wired adapter option.",
    "connectivity": "Primary: direct-to-home Wi-Fi for each node; optional Raspberry Pi MQTT hub for local LED fallback."
  },
  "integrations": [
    "Mobile companion app for alerts/history and battery swap reminders.",
    "Wi-Fi onboarding flow (ESP-IDF provisioning) with optional MQTT hub bridge for low-latency LED control."
  ],
  "open_questions": [
    "What data retention is acceptable for movement history?",
    "Any third-party ecosystems to integrate with (HomeKit, Alexa, etc.)?"
  ],
  "attachments": {
    "transcript": "Live discovery conversation (2025-11-19)."
  }
}
```

## Business Context
- Need: discreet hallway/door presence notification without visible camera hardware. The founder noted, "instead of seeing an obvious security camera, there's some sort of motion detector that can detect human and movement."
- Parents need alerts even when unavailable ("I might be in the shower... an LED light in the shower... someone's outside of your bedroom door").
- Secondary value: pet movement tracking for safety ("protect my dog... trace its path").

## User Archetypes & JTBD
1. **Nighttime Guardians (Parents)**  
   - JTBD: Know when kids approach the bedroom or stairs without installing intrusive cameras.  
   - Signals: Need bright but discreet indicators (phone push, LED).  
   - Quote: "We can know if they're coming to our door or if they're going down the stairs."
2. **Pet Safety Monitors**  
   - JTBD: Monitor dog's path (bedroom to other rooms) to ensure wellbeing.  
   - Quote: "Can trace its path and say it walks from the bedroom, downstairs..."
3. **Household Ops (Partner/Spouse)**  
   - JTBD: Share control/visibility via app; coordinate responses.

## Feature Inventory
- **Motion Sensing Nodes**: Human + pet sensitivity, discreet form factor, zone tagging.
- **Alert Channels**: Mobile push, optional LED light modules (e.g., waterproof indicator in shower).
- **History & Path Tracking**: Room-to-room timeline (bedroom→stairs, etc.).
- **Power/Battery Management**: Swappable 18650 packs with BQ24074-class BMS, USB-C cradle, future wired option.
- **Connectivity & Hub Control**: Default Wi-Fi onboarding (ESP-IDF provisioning) with optional Raspberry Pi MQTT hub for LED failover.
- **Scalability Hooks**: Repeatable deployment, ability to add more nodes/hubs as needed.

## Constraints
- Physical discretion and aesthetic appeal ("Attractive, maybe not too obvious, more discrete").
- Swappable battery workflow must support ≥30-day runtime and easy USB-C charging.
- Wi-Fi provisioning UX should be beginner-friendly; optional hub cannot add setup friction.
- Indoor coverage for hallways, bedrooms, stairs—needs multi-node coordination.
- Privacy-forward (no cameras, focus on motion data).

## Integrations
- **Mobile App**: Real-time alerts, history logs, battery swap reminders, device management.  
- **Connectivity Stack**: Wi-Fi onboarding (SoftAP/BLE provisioning) with optional MQTT hub for local LED scenes; future Thread/Matter noted but not MVP.  
- **LED Accessory**: Local indicator in bathroom/shower for immediate awareness.

## Outstanding Questions
1. Data granularity: For pet tracking, what temporal/spatial resolution is useful?
2. App ecosystem: Should system integrate with existing smart-home platforms?
3. Privacy/compliance: Are there household members/guests who need opt-out controls?
4. Wi-Fi credentials storage: any enterprise networks (WPA2-Enterprise) to support?
5. Battery swap cadence: do users prefer app scheduling or on-demand telemetry alerts?

*Hardware relevance*: Motion sensor nodes, BMS, and optional hub classify this as a hardware-inclusive project; subsequent artifacts will include BOMs and hardware guidance per template.

