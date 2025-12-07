# Soil Monitor Automation - Intake Brief

## Transcript JSON Summary

```json
{
  "project_name": "Soil Monitor Automation",
  "session_type": "founder_call",
  "date": "2025-11-19",
  "participants": ["Carlos Craig (Founder)", "Household gardener (wife)"],
  "summary": "Design a soil moisture monitoring and automatic watering system with attractive, discreet hardware so the founder can help his wife keep multiple plants hydrated without manual effort.",
  "business_goals": [
    "Encourage wife's gardening by removing the stress of remembering to water",
    "Automate soil moisture sensing and watering with real-world reliability",
    "Offer aesthetic, possibly pot-integrated enclosures that remain discreet",
    "Provide actionable notifications when watering starts/finishes",
    "Support scalable control for multiple planters and reservoirs",
    "Advise on cost-efficient yet dependable power options (plug-in, solar-assisted, rechargeable)"
  ],
  "primary_users": [
    "Household gardener managing existing and future plants",
    "Founder acting as automation caretaker",
    "Future household members who want easy oversight"
  ],
  "critical_features": [
    "Capacitive soil moisture sensing with calibration",
    "Automatic watering loop tied to local reservoir (bottle/jug) recommendations",
    "Mobile/app notifications for watering sessions and alerts",
    "Attractive, possibly 3D-printed enclosure that blends with pots",
    "Power flexibility (plug-in, swappable batteries, solar topping)",
    "Scalability to multiple nodes with centralized control",
    "Alerting playbook for common plant care issues (dry soil, low reservoir, stuck pump)",
    "Hardware suggestions referencing existing Amazon purchase (B07TLRYGT1)"
  ],
  "constraints": {
    "budget": "Not stated; implied frugal but open to Amazon purchases for basic parts",
    "timeline": "Start with one prototype now, keep scalable path open",
    "compliance": "Safe indoor water handling, low-voltage power, battery safety"
  },
  "integrations": [
    "Mobile companion app or lightweight notification service",
    "Battery/solar charging modules",
    "3D printing workflow for discreet housings",
    "Reservoir + pump plumbing components",
    "Home automation hooks (MQTT/Home Assistant) for future expansion"
  ],
  "open_questions": [
    "Exact specifications of the purchased Amazon component (ASIN B07TLRYGT1) for sensor calibration",
    "Preferred microcontroller stack (ESPHome, Arduino, Raspberry Pi)",
    "Target number of planters for initial deployment",
    "Acceptable watering cadence and soil moisture thresholds per plant type",
    "Aesthetic direction (hidden pot insert vs visible sculptural piece)",
    "Power preference between plug-in, rechargeable battery, or solar docking"
  ],
  "attachments": {
    "audio": "Not provided",
    "slides": "Amazon product listing https://www.amazon.com/dp/B07TLRYGT1"
  }
}
```

## Business Context

- “Sometimes she either maybe forgets or it's a lot when she's doing things... I want her to be encouraged to do more,” so reliability and gentle automation must prevent discouragement.
- Founder will “start with a soil monitor” that “would be able to detect soil and automatically water,” anchoring MVP scope.
- Desires guidance on reservoirs (“some sort of water reservoir next to it from a water bottle or jug... what’s best recommended”) and aesthetics (“unique, attractive, appealing... maybe discreet or built in similar to a pot”).
- Wants usage transparency via an app that can “get a notification when plants are watering when they're finished.”
- Power strategy must avoid maintenance burden: “I don't want to swap out batteries every other day… whatever is cost efficient for electricity,” including portable, swappable, or solar-assisted options.

## User Archetypes & JTBD

### Persona 1: Encouraged Gardener (Wife)
- **JTBD**: “Let me expand my plant collection without worrying about watering lapses.”
- **Signals**: Needs trust that automation keeps soil within safe moisture bands, stays discreet, and communicates results.

### Persona 2: Automation Caretaker (Founder)
- **JTBD**: “Build and maintain an automation rig that scales from one planter to many and reassures my spouse.”
- **Signals**: Requests recommendations on reservoirs, power, and multi-node control plus debugging insights.

### Persona 3: Aesthetic Integrator
- **JTBD**: “Blend sensors, pumps, and reservoirs seamlessly into décor—possibly masquerading as a pot.”
- **Signals**: Mentions “unique, attractive, appealing aesthetic” and potential 3D-printed shells.

### Persona 4: Power Steward
- **JTBD**: “Keep the system running with minimal swaps using plug-in, rechargeable battery, or patio solar inputs.”
- **Signals**: Open to “portable batteries… rechargeable with solar on my patio” while balancing cost-efficiency.

## Feature Inventory

1. **Soil Sensing Stack** – Capacitive probes, calibration, drift detection, and moisture thresholds per plant.
2. **Automated Water Delivery** – Per-plant pumps/valves pulling from modular reservoirs (bottle, jug, shared tank) with flow feedback to prevent over/under watering.
3. **Aesthetic Enclosure System** – Pot-integrated or discreet covers with 3D-print-ready guidance for hiding electronics/pumps.
4. **Notification & App Layer** – Provisioning flow, watering start/finish alerts, reservoir low warnings, and simple history view.
5. **Power Flex Pack** – Plug-in baseline with optional Li-ion pack + solar trickle charger to avoid daily swaps.
6. **Scalability Framework** – Multi-node orchestration (addressable valves, MQTT topics) to add planters steadily.
7. **Care Playbooks** – Suggested alerts for common issues (dry soil, clogged emitter, low battery) referencing real-world plant care scenarios.

## Constraints & Considerations

- **Technical**: Moisture readings must be reliable despite soil type variance; pumps must self-prime and resist blockage from sediment/fertilizer.
- **User Experience**: App should feel like encouragement, not nagging—clear success messages when watering completes.
- **Hardware**: Reservoir placement must consider indoor aesthetics and spill containment; enclosures should allow easy refill/maintenance access.
- **Environmental**: Components must tolerate patio temperatures and humidity; consider food-safe tubing when near edible plants.
- **Power**: Battery/solar path must support multi-day autonomy without frequent swaps; plug-in should remain GFCI-safe near water.

## Integrations

- **Firmware**: ESPHome/Arduino stack for soil sensors and pumps, leveraging MQTT (per ESPHome docs) for cloud/app connectivity.
- **Mobile/App**: Lightweight Flutter/React Native front-end or integration with Home Assistant for notifications.
- **Fabrication**: 3D-printed shrouds, possible CNC-cut bases for reservoir mounting.
- **Power**: USB-C PD adapters, Li-ion packs with charge controller, optional solar panel/regulator on patio rail.
- **Water Hardware**: Food-safe tubing, quick-connects, peristaltic pumps or micro diaphragm pumps sized for houseplants.

## Outstanding Questions

1. Which plants (succulents vs tropical) define the baseline moisture schedules?
2. Does the purchased Amazon device (B07TLRYGT1) act as the soil probe, controller, or pump?
3. What is the acceptable reservoir refill cadence (daily vs weekly)?
4. Should the mobile experience be a bespoke app, SMS alerts, or piggyback on an existing platform?
5. How many planters must the MVP handle concurrently, and are they co-located?
6. Are there aesthetic constraints (color palette, materials) for visible components?
7. Which power path is most practical in the home (indoor outlet, patio solar, battery cage)?

