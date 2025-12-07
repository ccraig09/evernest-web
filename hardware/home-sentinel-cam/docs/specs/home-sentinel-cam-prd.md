# Home Sentinel Cam - Product Requirements Document

## 1. Vision One-Pager

### Problem Statement
Commercial smart cameras (Ring, Blink, etc.) offer limited customization, minimal pet specificity, and rigid cloud dependencies. The founder wants an ownable, extensible platform that can tailor detection for both humans and a beloved dog, support discreet deployments (e.g., hidden plant enclosures), and flex between plug-in, battery, or solar power without frequent swaps.

### Outcome Vision
Deliver a modular indoor/outdoor security node that combines on-device computer vision, pet-specific insights, two-way audio, and flexible power plus enclosure options. The system should scale from a single DIY unit to a multi-camera mesh while remaining privacy-forward and hardware-hackable.

### Key Differentiators
- **Pet-first awareness**: Built-in “know where my dog is moving or napping” telemetry.
- **Extensible detection stack**: Roadmap for intruder/unrecognized guest classification.
- **Adaptive hardware shells**: 3D-printable plant pots and outdoor housings.
- **Flexible energy story**: Plug, rechargeable packs, and “solar powered panels from Anker.”
- **Upgradeable SKU ladder**: Servo-driven follow mode for higher-end model.

**Clarifications Needed**: Confirm top deployment (indoor pet vs outdoor security) and priority differentiators for MVP messaging.

**Validation Hooks**: Early adopter interviews to measure perceived differentiation vs Ring/Blink; prototype demo capturing dog nap detection.

## 2. Objectives & KPIs

| Objective | KPI | Target | Validation Hook |
| --- | --- | --- | --- |
| Deliver reliable monitoring | Motion alert delivery success | ≥ 98% within 5 seconds on LAN | Synthetic motion test bench |
| Pet awareness | Correct dog vs human classification | ≥ 90% precision/recall indoors | Annotated dataset validation run |
| Power autonomy | Battery-only runtime | ≥ 48 hours on balanced settings | 2-day unplugged soak test |
| Stealth deployment | User satisfaction with enclosure | ≥ 4.5/5 rating for discretion | Unboxing + placement study |
| Audio channel | Two-way latency | ≤ 400 ms round trip | Loopback test harness |

**Clarifications Needed**: KPI for solar recharge cadence (hours of sun required) and desired clip retention duration.

## 3. Personas

### A. “Home Sentinel” (Founder/Homeowner)
- Wants direct control vs SaaS vendor lock-in.
- Quote: “Build it from the ground up… expandable to more detection features.”
- Success = custom alert logic, privacy, hacking flexibility.

### B. “Pet Guardian”
- Focused on monitoring a specific dog’s movement and naps.
- Quote: “It can detect humans and my dog… or if my dog is napping.”
- Success = timeline heatmap, gentle notifications, two-way soothing.

### C. “Stealth Decorator”
- Needs invisible cameras (planter casings) for HOA-friendly setups.
- Quote: “3D print discrete casings… plant base with a hidden camera.”
- Success = multiple shell options, easy swap between indoor/outdoor.

### D. “Power Optimizer”
- Minimizes manual swaps, leverages solar panels (“anchor/Anker”).
- Quote: “I don’t want to keep swapping out batteries every day… proper battery management system.”
- Success = BMS insights, swappable packs, solar docking.

**Clarifications Needed**: Are there enterprise/commercial personas (e.g., small business) to consider?

## 4. User Journeys

### Journey 1 – Indoor Pet Tracking Setup
1. 3D-print plant pot shell; insert camera module + IR ring.
2. Pair device via Wi-Fi provisioning UI.
3. Calibrate dog recognition (capture baseline images).
4. Set nap/movement alert thresholds.
5. Observe first alert when dog naps on couch; review heatmap timeline.

### Journey 2 – Outdoor Security Deployment
1. Assemble weatherproof casing + optional solar panel.
2. Mount near entryway; connect to mains with battery backup.
3. Configure human motion zones + intrusion alerts.
4. Receive push + audio chime when person detected.
5. Talk through speaker to delivery person or intruder deterrence.

### Journey 3 – Servo Follow Mode (Advanced SKU)
1. Enable “follow target” in app; define privacy guard rails.
2. Servo rotates camera to keep moving dog centered indoors.
3. Device logs track path; user replays for fun/pattern insights.

**Validation Hooks**: Journey-based usability tests with founders/pet owners; capture time-on-task and satisfaction.

**Clarifications Needed**: Should there be guest access flows (family members monitoring) in MVP?

## 5. Feature Slices & Prioritization

| Slice | Scope | Rationale | Dependencies |
| --- | --- | --- | --- |
| **Slice 0: Core Platform** | Video capture, motion detection, local storage, Wi-Fi provisioning, web dashboard skeleton | Needed baseline | Camera module, compute board |
| **Slice 1: Pet Awareness MVP** | Dog/human classifier, nap detection heuristics, pet timeline view | Delivers unique value | Labeled dataset, on-device inference |
| **Slice 2: Alerts & Audio** | Two-way mic/speaker, push notifications, clip review | Table stakes security | Cloud messaging, audio amp |
| **Slice 3: Power Flex Pack** | Battery sled, BMS telemetry, solar input support | Addresses power pain | Electronics design, battery safety |
| **Slice 4: Advanced Detection** | Unknown guest/intruder logic, servo follow mode, multi-cam orchestration | Stretch differentiators | Additional sensors, servo drivers |

**Clarifications Needed**: Acceptable gap between Slice 1 and servo-enabled Slice 4? Is multi-camera sync required before servo release?

## 6. System Context & Capability Matrix

### Textual System Diagram
```
[Sensors: Camera + IR + Mic + PIR] 
      ↓
[Edge Compute Module (e.g., Pi/Jetson)]
      ↓ (GPU/NPU inference)
[Detection Services: motion, pet classifier, intruder model]
      ↓
[Event Router] → [Local Storage Ring Buffer] → [Clip Uploader (optional cloud)]
      ↓                            ↓
[Alert Engine] → [Notifications / Home Assistant / SMS]
      ↓
[Two-Way Audio Service] ↔ [Mobile/Web App]
      ↓
[Power Subsystem: AC adapter | Battery pack | Solar charge controller | BMS MCU]
```

### Capability Matrix

| Domain | CRUD | Workflow | Realtime | AI/ML |
| --- | --- | --- | --- | --- |
| Device Provisioning | CR | Onboard → Secure Pair → Update | Optional | OTA anomaly detection |
| Detection Engine | R | Frame ingest → Inference → Tag event | Yes (30 FPS) | CV models (pet/human/intruder) |
| Alerting | C R | Threshold → Alert → Escalation | Yes (push/audio) | Priority scoring |
| Audio Channel | C R | Request talk → Stream → End | Yes | Echo cancellation |
| Power Mgmt | C R U | Sense → Predict → Notify | Near realtime | Battery health ML (future) |
| Storage | CRUD | Buffer → Encrypt → Upload | No | Compression tuning |
| Multi-Cam Coordination | CRUD | Device join → Sync → Review | Near realtime | Track stitching |

**Clarifications Needed**: Do we require LTE/Cellular actor for remote-only deployments?

## 7. User Stories & Acceptance Criteria (Samples)

### Epic A – Pet Detection
- **Story A1**: As a pet owner, I receive a push alert labeled “Bella started napping” when prolonged stillness occurs on the sofa.
  - *Given* dog calibration completed  
  - *When* stillness > configurable threshold and pet classification confidence ≥ 0.9  
  - *Then* system sends pet nap alert with clip link.
- **Story A2**: As a user, I can view a 24-hour heatmap of dog movement.
  - *Given* device has run for ≥ 24 hours  
  - *When* I open the dashboard  
  - *Then* I see hourly segments with motion intensity and nap segments annotated.

### Epic B – Two-Way Audio & Speaker
- **Story B1**: As a homeowner, I can tap “Speak” in the app and talk through the camera with <400 ms latency.
  - Accepts symmetrical audio handshake, cancels echo, auto-ends after configurable timeout.

### Epic C – Power Flexibility
- **Story C1**: As a user, I can hot-swap the rechargeable battery sled without rebooting the device.
  - Requires supercap buffer or dual battery path; BMS notifies app when swap needed.

### Epic D – Servo Follow Mode (Advanced)
- **Story D1**: As a premium user, I enable “follow” so the camera rotates min ±90° to keep the dog centered with smooth speed <30°/s.

**Validation Hooks**: Automated regression for classifier accuracy, integration tests for audio handshake, bench tests for power swap.

**Clarifications Needed**: Which platforms (iOS, Android, web) must support full story set at MVP?

## 8. TDD Requirement Pack

### Test Categories & Targets
- **Unit**: 85% coverage on detection + alert logic.
- **Integration**: 70% coverage on hardware (camera, mic, servo, BMS).
- **E2E**: Critical journeys (pet nap alert, outdoor alert, battery swap).
- **Performance**: FPS, alert latency, thermal + battery soak.
- **Security**: Encryption at rest/in transit, auth flows.

### Representative Test Scenarios (Gherkin format)
```gherkin
Scenario: Pet nap detection
  Given PetClassifierConfidence >= 0.9
  And MotionVariance < 0.05 for 5 minutes
  When AlertEngine evaluates event
  Then AlertType == "Pet Nap" and ClipSaved == true

Scenario: Battery swap without reboot
  Given DeviceRunningOnBattery == true
  And BMS reports SecondaryPackReady == true
  When PrimaryPackRemoved
  Then UptimeDrop == 0 and EventLogged == "HotSwap"

Scenario: Two-way audio latency
  Given MobileApp initiates talk session
  When RoundTripAudioLatency measured
  Then Latency <= 400ms for 95 percentile
```

### Non-Functional Requirements
- **Privacy**: AES-256 at rest, TLS 1.3 in transit, optional local-only mode.
- **Reliability**: 99.5% uptime target per device (excluding power loss).
- **Maintainability**: OTA updates with rollback slot.
- **Environmental**: Operating -10°C to 45°C, humidity 10-90% non-condensing.

**Validation Hooks**: Continuous integration gating on performance harness; nightly soak tests; compliance checklists for battery safety.

## 9. Risks & Mitigations

| Risk | Type | Probability | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| Inaccurate pet detection due to similar humans | Technical | Medium | High | Collect diverse dataset, allow manual tag corrections |
| Battery swaps still too frequent | Hardware | High | High | Increase pack capacity, add solar trickle, optimize firmware sleep |
| Servo noise disturbs pets | UX | Medium | Medium | Use low-noise servos, limit speed, add acoustic dampening |
| Outdoor casing fails under weather | Hardware | Medium | High | Target IP65 design, gasket testing, UV-resistant materials |
| Regulatory hurdles for audio recording | Compliance | Medium | High | Provide consent indicators, geofence features by locale |
| Supply constraints (Pi/Jetson) | Operations | Medium | Medium | Evaluate ESP32-S3 + NPU alternatives, maintain dual BOM |

**Clarifications Needed**: Acceptable risk appetite for DIY battery packs vs certified modules.

## 10. Roadmap (Tentative)

| Phase | Timeline | Milestones |
| --- | --- | --- |
| **Phase 0 (Weeks 0-2)** | Discovery | Finalize requirements, choose compute + camera module |
| **Phase 1 (Weeks 3-8)** | Core Prototype | Assemble board + camera, implement baseline motion detection & alerts |
| **Phase 2 (Weeks 9-14)** | Pet Intelligence | Build classifier, collect dog dataset, deliver nap/movement timeline |
| **Phase 3 (Weeks 15-20)** | Audio & App | Ship two-way audio, release companion app/web dashboard, clip review |
| **Phase 4 (Weeks 21-26)** | Power & Enclosures | Design battery sled, integrate solar panel workflow, release indoor/outdoor shells |
| **Phase 5 (Weeks 27-32)** | Advanced SKU | Add servo follow mode, multi-cam coordination, intruder detection beta |

**Validation Hooks**: Phase gates require demo videos + test reports per KPI.

## 11. Data Retention & Integrations

### Hybrid UX Approach
- **Primary interface**: Proprietary mobile + web client responsible for provisioning, alert review, pet timeline, and privacy controls.
- **Optional integrations**: Expose MQTT + WebSocket APIs for Home Assistant; offer HomeKit Secure Video bridge via Thread/Matter gateway (stretch) so households can reuse existing automations.
- **Data flow**:
  1. Edge recording buffered on-device (encrypted ring buffer on microSD/NVMe).
  2. Event metadata (pet nap, human motion) pushed to local broker; app subscribes via LAN/WebRTC tunnel for remote access.
  3. Optional cloud relay stores clips/metadata per retention policy below.

### Retention Policy Draft
- **Local Circular Buffer**: Default 72 hours of 1080p motion clips (configurable 24 h–7 d) stored encrypted (AES-256). Aging clips auto-purged unless bookmarked.
- **Cloud Sync**: Opt-in. Defaults to 7-day retention for alerts + thumbnails, extendable to 30 days for paid tier once defined.
- **Pet Analytics**: Aggregated pet movement data stored for 30 days to provide trends; anonymized when exported to integrations.
- **Manual Export**: User can export MP4 + JSON event bundle at any time; export flagged to prevent auto-delete until user confirms.

### Consent & Privacy Considerations
- Onboarding wizard requires confirmation of local recording laws; logs geolocation + user acknowledgment.
- Two-way audio sessions display LED + audible chime to notify nearby occupants; optional signage template provided.
- App exposes per-room privacy modes (suspend video, keep presence detection) and schedules (e.g., disable audio during work hours).
- HomeKit/Home Assistant events share metadata only (actor type, severity) unless user explicitly enables clip streaming.

### Integration Steps (Initial Draft)
1. **Home Assistant**: Provide add-on that subscribes to MQTT topics:
   - `sentinel/<device_id>/event` (payload includes actor type, confidence, clip ID).
   - `sentinel/<device_id>/battery` for power telemetry.
   - Document YAML sample for automations (e.g., flash lights when unknown guest).
2. **HomeKit Secure Video** (stretch):
   - Bridge via ESP32-Matter or Thread border router hosting HKSV service.
   - Map alert types to HKSV notifications; ensure clips comply with Apple encryption pipeline.
3. **Webhook / REST Hooks**:
   - Provide signed webhook for third-party services (IFTTT, Zapier) with clip URL expiring in 15 minutes.
4. **User Controls**:
   - In proprietary app, toggles per integration with inline warning describing data sharing scope.

**Clarifications Needed**
- Final retention durations per tier and jurisdictional requirements.
- Whether HKSV/HomeKit bridges are MVP or post-launch enhancements.
- Need for enterprise integrations (e.g., Milestone, Blue Iris) for future SMB market.

## 11. Success Metrics & Monitoring
- Pet alert precision/recall dashboards with weekly review.
- Power telemetry (avg runtime, solar contribution) aggregated per device.
- MTTR for offline devices < 10 minutes (auto-restart + remote diag).
- User satisfaction surveys around enclosure, audio quality, app UX.
- Security monitoring: alert on auth anomalies, firmware integrity checks.

**Clarifications Needed**: Identify analytics stack (self-hosted Grafana vs SaaS) and privacy posture for telemetry.

## 12. Open Questions & Assumptions
1. **Compute stack**: Are we standardized on Raspberry Pi, or should we evaluate ESP32/Jetson variants for cost/power?
2. **Storage retention**: How long to store motion clips locally/cloud?
3. **Connectivity**: Need for cellular backups for remote property deployments?
4. **Manufacturing intent**: Is this purely personal or aiming for small-batch sales (certification impact)?
5. **App ecosystem**: Build proprietary app or leverage Home Assistant/HomeKit?
6. **Battery sourcing**: Preference for AAA/AA rechargeables vs Li-ion packs?
7. **Solar accessory**: Specific Anker panel models to target for connectors/voltage?

Assumptions currently made:
- Initial deployments within the founder’s home (USA privacy laws).
- Wi-Fi coverage available where devices mount.
- 3D printing capacity accessible (in-house or local makerspace).

## 13. Appendix
- **Transcript references**: “It can detect humans and my dog…” (founder statement) drives pet classifier priority; “two-way communication” drives audio subsystem; “solar powered panels from Anker” drives power roadmap.
- **Hardware/software interplay**: Every feature slice pairs firmware (detection, audio, BMS) with physical modules (camera, speaker, servo, battery) to maintain synchronized releases.
- **Diagram references**: Additional schematics will be detailed in hardware reference doc.

