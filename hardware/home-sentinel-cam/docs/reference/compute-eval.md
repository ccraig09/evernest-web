# Compute & Inference Decision Brief

## Executive Summary
- **Primary MVP Stack**: Raspberry Pi 5 (8 GB) + HQ Camera + TensorFlow Lite/ONNX Runtime targeting 15–20 FPS inference on pet/human classifier while keeping total system draw ≈8–10 W.
- **Backup Stack**: NVIDIA Jetson Orin Nano 8 GB for servo-enabled follow mode and heavier unknown-guest models (>30 FPS, 15–25 W). Retain ESP32-S3 + Himax sensor + external NPU as ultra-low-power satellite option for future battery-only SKUs.
- **Key Rationale**: Pi 5 balances availability, community support, and sufficient GPU/NPU acceleration (2.4 GHz CPU + VideoCore VII) while preserving compatibility with the current hardware BOM and keeping BOM cost < $200. Jetson covers stretch goals; ESP32 addresses room-sensor satellites.

## Option Comparison

| Option | Inference Stack | Typical FPS / Model | Power Envelope | Availability & Cost | Notes |
| --- | --- | --- | --- | --- | --- |
| **Raspberry Pi 5 / 4** | TensorFlow Lite (GPU delegate), ONNX RT, optional Coral USB TPU | 15–20 FPS (MobileNetV3), 8–12 FPS for custom ResNet18 dog tracker | Idle 3 W, load 8–10 W (w/ IR + audio) | Pi 5: $80 board, $35 camera; sporadic but restocked weekly | Reuses existing BOM, broad community, supports CSI camera + PCIe/NVMe, fanless possible with heatsink |
| **Jetson Orin Nano 8 GB** | TensorRT, DeepStream, PyTorch | 40–60 FPS (ResNet18), 120+ FPS (MobileNet) | Idle 7 W, load 15–25 W | Dev kit $199, steady Mouser stock | PCIe, multi-camera, servo/tracking heavy workloads, requires active cooling & higher PSU |
| **ESP32-S3 + external NPU (Kendryte K210/K230 or Himax WE-I Plus)** | uTensor / TensorFlow Lite Micro / MaixPy | 2–5 FPS (tiny CNN) or event-driven detection | Idle 0.15 W, active 0.8–1.2 W | Modules $15–$40, plentiful | Great for ultra-low-power motion/pet presence sensors; limited RGB quality, best as auxiliary node |

## Recommendation Details

### Primary: Raspberry Pi 5 + TensorFlow Lite
1. **Performance Headroom**: Quad-core Cortex-A76 @ 2.4 GHz and VideoCore VII GPU handle MobileNet/YOLO-Nano class models for pet/human detection with acceptable latency (<70 ms per inference). Coral USB TPU can be added later for heavier intruder models without board swap.
2. **Power Alignment**: 8–10 W continuous draw matches existing battery sled assumptions (48 h target using dual 18650 pack + solar trickle) and keeps thermal load manageable inside PETG/ASA shells with passive heatsink + small fan.
3. **Availability**: Pi 5 shipments steadily improving; Pi 4 4 GB remains widely available for fallbacks. Compatible with existing 8 MP HQ camera + IR modules already in BOM Tier A/B.
4. **Software Stack**: Reuse Debian Bookworm + libcamera + GStreamer pipeline; deploy detection as Docker/containerd service. TensorFlow Lite GPU delegate plus ONNX runtime ensures flexibility if models trained in PyTorch.

### Backup: Jetson Orin Nano 8 GB
1. **Use Cases**: Servo follow mode, multi-object tracking, unknown-guest re-ID, advanced analytics. TensorRT acceleration yields <20 ms inference on ResNet18, enabling smooth ±90° servo tracking.
2. **Tradeoffs**: 2–3× power draw; requires 12–20 V PSU or beefier battery pack plus active cooling (Noctua 40 mm). Higher BOM cost but acceptable for premium SKU.
3. **Integration**: Supports same CSI/USB cameras via MIPI/USB3; can still run Home Assistant integrations via Docker.

### Satellite / Future Low-Power: ESP32-S3 + External NPU
1. **Role**: Complementary room sensors streaming lightweight presence/pet events to main Pi/Jetson hub via Wi-Fi or ESP-Now. Enables distributed pet tracking without full-camera BOM per room.
2. **Constraints**: Not suitable for main camera due to limited image fidelity and storage; treat as research spike for future battery-only accessories.

## Decision Signals & Next Actions
| Signal | Implication | Owner |
| --- | --- | --- |
| Confirm Pi 5 supply for 3–5 prototypes | Place standing order / alerts via Adafruit + Micro Center | Hardware lead |
| Benchmark TFLite MobileNetV3 on Pi 5 with sample dataset | Validate latency + thermal profile | CV engineer |
| Evaluate servo + Jetson thermals in outdoor housing | Determine fan/heatsink needs | Mechanical lead |
| Define interface between Pi hub and ESP32 satellites | Document protocol (MQTT/Matter) | Firmware lead |

**Open Questions**
- Need final decision on Coral USB accelerator inclusion in MVP or reserved for premium kit.
- Determine whether Pi 5 NVMe storage is required for extended clip retention or if SD (A2) suffices.

