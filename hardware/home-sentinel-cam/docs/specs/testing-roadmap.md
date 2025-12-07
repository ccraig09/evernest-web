# Testing & Review Roadmap

## Overview

This tracker operationalizes the TDD requirement pack by sequencing design reviews, prototype sprints, and verification runs. Owners/dates are placeholders until staffing is finalized.

## Milestone Tracker

| ID    | Target Window | Scope                                  | Deliverables                                                                      | Owner                    |
| ----- | ------------- | -------------------------------------- | --------------------------------------------------------------------------------- | ------------------------ |
| DR-01 | Week 2        | Architecture + enclosure design review | Sign-off on compute stack (Pi 5 primary, Jetson backup) + enclosure thermal model | Product + Hardware leads |
| DR-02 | Week 4        | Power & retention policy review        | Approval of retention durations, consent UX, power schedule                       | Product + Legal          |
| SP-01 | Weeks 5–6     | Core platform sprint                   | Working motion detection + alert pipeline, CLI provisioning                       | Firmware lead            |
| SP-02 | Weeks 7–8     | Pet awareness sprint                   | Pet classifier model v0, dataset iteration report, heatmap UI stub                | CV team                  |
| SP-03 | Weeks 9–10    | Audio & integrations sprint            | Two-way audio loopback <400 ms, Home Assistant MQTT prototype                     | Embedded + App teams     |
| SP-04 | Weeks 11–12   | Power & solar sprint                   | Battery hot-swap demo, solar harvest log, BMS telemetry API                       | Hardware team            |
| QA-01 | Week 13       | Servo/Advanced SKU review              | Servo follow demo, noise profile log                                              | Mech team                |

## Test Plan Matrix

| Test Category              | Entry Criteria            | Responsible   | Tooling                                    | Exit Criteria                                           |
| -------------------------- | ------------------------- | ------------- | ------------------------------------------ | ------------------------------------------------------- |
| Unit Tests                 | Module interfaces frozen  | Firmware lead | PyTest/Vitest, mocks                       | ≥85 % logic coverage, no P1 failures                    |
| Integration (Camera/Audio) | SP-01 complete            | Embedded QA   | GStreamer test harness, Audio loopback jig | Pass/fail report with latency metrics                   |
| Integration (Power/BMS)    | SP-04 in progress         | Hardware QA   | INA219 logs, battery cycler                | Runtime ≥48 h, swap events logged                       |
| E2E Journeys               | SP-02 + SP-03 complete    | QA lead       | Playwright + mobile beta app               | Pet nap alert + outdoor alert + battery swap flows pass |
| Performance                | Dataset v1 & Pi 5 build   | CV ops        | Profiling scripts, thermal camera          | FPS ≥15, SoC temp <80 °C sustained                      |
| Security/Privacy           | Retention policy approved | Security lead | TLS audit, storage encryption tests        | AES-256 at rest verified, TLS 1.3 enforced              |

## Action Items

- Publish weekly status in project standup; update table with actual dates.
- Link each milestone/test to GitHub issues once repos exist.
- Capture deviations (e.g., FPS shortfall) in risk register and feed back into PRD.

## Open Questions

1. Who will own QA automation infrastructure (shared vs dedicated engineer)?
2. Do we need third-party penetration testing before beta launch?
3. Should servo SKU undergo separate regulatory testing due to moving parts/noise?
