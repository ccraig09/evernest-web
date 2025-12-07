# Home Sentinel Cam - Intake Brief

## Transcript JSON Summary

```json
{
  "project_name": "Home Sentinel Cam",
  "session_type": "founder_call",
  "date": "2025-11-19",
  "participants": ["Carlos Craig (Founder)"],
  "summary": "A custom-built smart security camera platform that pairs computer vision, pet awareness, two-way audio, and modular enclosures so it can serve as a Ring-like camera with richer features such as dog tracking, nap detection, outdoor-ready housings, and optional pan/tilt via servo control.",
  "business_goals": [
    "Build an ownable alternative to Ring/Blink with deeper feature control",
    "Track specific actors (humans vs household dog) and surface tailored alerts",
    "Enable two-way audio for quick check-ins and deterrence",
    "Offer discreet, customizable housings including 3D-printed plant pot shells",
    "Support indoor/outdoor deployments with night vision and weather protection",
    "Prototype power flexibility (plug-in, rechargeable packs, solar-assisted charging) to minimize daily swaps",
    "Lay groundwork for higher-end models with servo-based tracking"
  ],
  "primary_users": [
    "Homeowner/founder monitoring residence",
    "Pet owners wanting per-room dog visibility",
    "Household members needing two-way drop-in audio",
    "Future buyers seeking privacy-preserving DIY cameras"
  ],
  "critical_features": [
    "Human vs pet detection with activity history",
    "Motion alerts with saved clips",
    "Two-way microphone + speaker communications",
    "Extendable detection models (intruders, unknown guests)",
    "Optional servo pan/tilt for follow mode",
    "3D-printable discrete casings (indoor plant pot, outdoor housing)",
    "Night vision for low-light capture",
    "Flexible power (plug, swappable rechargeable cells, solar charging workflow)",
    "Battery management system that preserves uptime while enabling advanced features",
    "Outdoor weatherization and stealth placement"
  ],
  "constraints": {
    "budget": "Not specified; appears to be hobbyist R&D with component purchases as needed",
    "timeline": "Not stated; exploratory phase",
    "compliance": "Must account for local recording/privacy laws and safe battery handling"
  },
  "integrations": [
    "Computer vision stack for on-device/person detection",
    "Microphone and speaker modules for two-way audio",
    "Servo motor control (advanced model)",
    "3D-print workflows for casings",
    "Solar charging accessories (e.g., Anker panels)",
    "Battery management + charging dock"
  ],
  "open_questions": [
    "What compute platform (e.g., Raspberry Pi + camera, ESP32-S3, Jetson Nano) best balances AI workloads and power budget?",
    "How precise should the dog tracking be (room-level heatmap vs continuous localization)?",
    "What retention rules apply to motion alert recordings?",
    "How rugged must outdoor casings be (IP rating targets)?",
    "What is the acceptable recharge interval for swappable batteries?",
    "Should intruder/unrecognized guest detection run locally or via cloud service?",
    "Will there be a companion app or rely on existing home automation hubs?",
    "What regulatory constraints govern two-way audio + recording in the deployment region?"
  ],
  "attachments": {
    "audio": "Not provided",
    "slides": "None"
  }
}
```

## Business Context

- The founder wants to “build it from the ground up” to unlock dog-aware awareness rather than rely on closed Ring/Blink ecosystems.
- Differentiation hinges on sensing nuance: “It can detect humans and my dog, so I can know where my dog is moving… or if my dog is napping.”
- Safety and deterrence remain table stakes: “Save motion alerts… alert when motion’s detected” paired with optional intruder recognition.
- Physical customization matters, from stealth plant-based enclosures (“3D printing a plant base with a hidden camera”) to outdoor housings.
- Energy resilience is critical: “I don’t want to keep swapping out batteries every day… maybe solar powered panels from Anker… proper battery management system.”

## User Archetypes & Jobs-to-Be-Done (JTBD)

### Persona 1: Vigilant Founder

- **JTBD**: “Help me monitor my home and pet with more granular control than off-the-shelf cams.”
- **Needs**: Multi-zone monitoring, custom alert logic, privacy over cloud vendors.
- **Signals**: Wants to “expand to more detection features” and servo-enabled tracking.

### Persona 2: Pet Guardian

- **JTBD**: “Show me where my dog is moving or napping so I can check in quickly.”
- **Needs**: Pet detection timeline, gentle alerts, ability to talk to dog via speaker.
- **Signals**: “It can detect humans and my dog… so I can know where my dog is moving.”

### Persona 3: Stealth Decor Integrator

- **JTBD**: “Blend cameras into décor (e.g., plant base) to cover indoor/outdoor spots inconspicuously.”
- **Needs**: Modular casings, weather-ready materials, manageable maintenance.
- **Signals**: “I can probably 3D print discrete casings… plant base with a hidden camera.”

### Persona 4: Power Optimizer

- **JTBD**: “Keep cameras online with minimal manual battery swaps while leveraging solar charging setups.”
- **Needs**: Battery state telemetry, swappable cells, solar dock compatibility.
- **Signals**: “Rechargeable batteries that are very easily interchangeable… solar powered panels… proper battery management system.”

## Feature Inventory

### Vision & Detection

1. **Human/pet classification** – Local CV models to distinguish “humans and my dog” and log dog nap states.
2. **Extended detection roadmap** – Future tuning for “intruders or unrecognized guest” plus additional pet behaviors.
3. **Servo-based tracking** – Advanced SKU with pan/tilt follow mode: “a 2nd model… with a servo that can allow it to rotate.”

### Audio & Alerts

1. **Two-way microphone + speaker** – Enables “two-way communication” for remote calming or warnings.
2. **Motion capture & alerting** – “Save motion alerts, alert when motion’s detected” with clip storage and push notifications.

### Enclosure & Deployment

1. **3D-printed shells** – Indoor discrete housings (plant pots) and weather-proof outdoor mounts.
2. **Night vision module** – IR LEDs/sensors for “night time, night vision at night… good for indoors and outdoors.”
3. **Scalable placements** – Ability to “have one outdoors” and others indoor, with consistent software stack.

### Power & Sustainability

1. **Flexible power modes** – Plug-in baseline plus “battery powered” or “rechargeable batteries… easily interchangeable.”
2. **Solar-assisted charging** – Integrate with “solar powered panels from Anker” for off-grid recharging.
3. **Battery management system (BMS)** – Ensure advanced features run without “swapping out batteries every day.”

## Constraints & Considerations

### Technical

- Edge AI workload vs power budget: on-device inference for pet/human detection and servo control.
- Thermal constraints within sealed enclosures, especially outdoor units with IR emitters.
- Reliable connectivity (Wi-Fi, optional LTE) for timely motion alerts.

### User Experience

- Simple setup comparable to mainstream cameras while exposing expert controls.
- Clear notifications differentiating dog motion vs unknown actors.
- Quiet servo motion and unobtrusive night IR to avoid startling pets.

### Hardware & Environmental

- Outdoor housings need weatherproofing (UV-resistant plastics, gaskets).
- Battery chemistry must remain safe for indoor use with accessible swap slots.
- Solar panel mounting strategy (roofline vs window) should consider Oklahoma sun exposure (per stated vendor preference).

### Compliance & Privacy

- Must obey local recording consent laws for audio/video capture.
- Secure storage for motion clips; consider on-device encryption if cloud sync used.

## Potential Integrations & Dependencies

- **Vision stack**: OpenCV + TensorFlow Lite/MediaPipe for dog/human classification and posture detection.
- **Compute**: Raspberry Pi 5, Jetson Nano, or ESP32-S3 CAM variant depending on required inference speed.
- **Edge storage**: microSD or eMMC with circular buffer for motion clips.
- **Audio path**: MEMS microphone array + class-D amp + weather-rated speaker.
- **Actuation**: Servo or stepper driver board for tracking variant.
- **Power**: DC adapter, Li-ion battery pack, solar trickle charger (Anker), integrated BMS/charge controller.
- **Home automation**: Optional MQTT/Home Assistant hooks for notifications.

## Outstanding Questions & Clarifications Needed

### Product Scope

1. Which deployment is prioritized for MVP—indoor pet tracking or outdoor security?
2. What detection accuracy and latency targets are acceptable for differentiating dog behavior?
3. How many simultaneous camera nodes must be supported at launch?

### Hardware Decisions

1. Preferred compute module? (Raspberry Pi vs ESP32 vs Jetson.)
2. Desired battery runtime when unplugged (hours/days)?
3. Expected weather rating (IP54 vs IP65) for outdoor shell?

### Software & Data

1. Will there be a dedicated mobile/web app or leverage existing platforms (HomeKit, Alexa, Home Assistant)?
2. How long should motion clips be retained locally vs cloud?
3. Are there analytics dashboards desired for dog movement history?

### Operations & Compliance

1. Any geographic restrictions impacting audio recording legality?
2. Should video be encrypted at rest/on transit with specific standards?
3. What backup/monitoring approach is expected for solar/battery health?

### Enablement

1. Is there access to 3D printing equipment in-house or rely on services?
2. Should the design assume integration with specific Anker solar products?
3. Are there plans for manufacturing beyond personal use (affects component sourcing)?
