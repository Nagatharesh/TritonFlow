<div align="center">

# TritonFlow

**An Agentic Environmental Operating Layer for AI Data Centres**

Six specialist AI agents coordinate compute, cooling, power, and water over a shared facility model. An independent deterministic governance kernel verifies cross-boundary impacts before any authorized action executes.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=080b10)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-R3F-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Architecture](https://img.shields.io/badge/Architecture-6--Layer%20Agentic%20OS-22D3EE?style=flat-square)
![Status](https://img.shields.io/badge/Status-Interactive%20Prototype-4ADE80?style=flat-square)

<br />

<img src="docs/agents-society.jpg" alt="TritonFlow — Meet the Six Specialist Agents" width="760" />

</div>

---

## Why TritonFlow?

AI data centres are coupled physical-computational systems. IT workloads generate heat; cooling consumes electricity and often water; power generation consumes water upstream and emits carbon. Fixing one metric in isolation (for example, switching to dry cooling to cut on-site water) can **shift the burden** to higher electricity use, upstream water, and carbon emissions.

**TritonFlow** sits above existing schedulers, BMS, EPMS, GPU managers, and safety PLCs as a supervisory environmental decision and governance layer.

> **Non-negotiable design rule:** AI agents may propose and coordinate. Deterministic verification, authorization policy, and independent local safety interlocks govern whether actions execute.

---

## System Architecture

```mermaid
flowchart LR
    Obs["01 Observer"] & Pred["02 Predictive"] & Cmp["03 Compute"] & Thm["04 Thermal & Energy"] & Env["05 Environmental"] & Res["06 Resilience"]
    Obs & Pred & Cmp & Thm & Env & Res <--> RNE["Resource Negotiation Engine"]
    RNE --> GK["Governance Kernel (CEBC / CERV / EVC / CCRC)"]
    GK -->|"CERTIFY only"| EG["Execution Gateway"]
    EG -->|"Read-back & Reconcile"| Obs
```

| Principle | Design Guarantee |
| :--- | :--- |
| **Hard limits before optimization** | No weighted score can override a safety, water, grid, or SLA hard cap. |
| **Separate environmental dimensions** | Electricity, direct water, indirect water, and carbon are tracked separately—never collapsed into one score. |
| **Approval ≠ Execution** | Governance authorization and physical dispatch/read-back are strictly separate states. |
| **Explicit uncertainty** | Missing or stale telemetry produces `UNKNOWN`—never an assumed zero. |
| **Local safety authority** | Relays, PLC interlocks, UPS, and fire systems remain independent and authoritative. |

---

## Key Modules Included

| Module | What It Demonstrates |
| :--- | :--- |
| **Landing Page** | Parallax data-centre backdrop, Agentic OS emblem, interactive Wet/Dry/Hybrid cooling canvas, exact 6 specialist agent orbs, and roaming agents |
| **Overview** | Shared-state efficiency KPIs (`PUE`, `WUE`, `CUE`, GPU Load, IT Power, Avg Temp), auto-rotating 3D Campus preview, circular Agent Communication Loop with live speech bubbles, 24h Power chart, Environmental Impact comparison, and Recent Activity |
| **Digital Twin** | 37-asset, 4-zone interactive 3D campus (18 GPU racks, Network Spine, 3 CDUs, 4 Cooling Towers, Dry Cooler Bank, Substation, PDUs, UPS, Backup Generators, 3 Battery ESS units) with `Physical` / `Thermal` / `Energy` views, 5 camera presets, `Glass / X-Ray` walls, and click-to-inspect linked to specialist agents |
| **Agents Hub & Workspaces** | Interactive network graph, clickable **Message Inspector**, runtime status cards, live stream, active negotiation (`INC-001`), searchable history, and 6 reusable 7-tab Agent Workspaces (including Gantt timeline, What-If forecast slider, and 10-step Incident Simulator) |
| **Action Plans** | Option A / B / C comparison cards + trade-off matrix, 5-step Negotiation & Governance Pipeline, Final Action Plan Output with simulated dispatch, and searchable history |
| **Policies** | 6 policy categories, `POL-001..POL-006` registry with thresholds and applicable agents, Evaluation Engine, Violation Monitoring, and Change History |
| **Activity Log** | Chronological audit trail with category/severity/status filters, CSV/JSON export, Event Inspector with SHA-256 hash-chain preview, and `INC-001` Incident Timeline |
| **Simulations** | Full-width 3D Campus stage with 6 articulated **walking 3D agent bots** and dynamic speech bubbles, custom scenario sliders with instant predicted outcome preview, Scenario Library, Agent Execution Flow, report export, and history with Replay |
| **Settings** | Persistent local configuration (`Agent Configuration`, `AI & Intelligence`, `Digital Twin`, `Simulation`, `Notifications & Alerts`) |

---

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/Nagatharesh/TritonFlow.git
cd TritonFlow/frontend

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

> **Windows PowerShell note:** If script execution policy blocks `npm`, use `npm.cmd install` and `npm.cmd run dev`.

Open **`http://localhost:5173`** and click **Open Platform**.

---

## Repository Structure

```text
TritonFlow/
├── frontend/
│   ├── public/
│   │   ├── datacenter-bg.jpg        # Architectural corridor hero backdrop
│   │   └── agents/                  # Exact 6 specialist agent orb assets
│   └── src/
│       ├── data/                    # Shared facilityState, agentOps, decisions, policies, logs, simulations
│       ├── components/
│       │   ├── twin/                # 3D CampusAssets, MiniCampusPreview, WalkingAgents3D
│       │   ├── agents/              # NetworkGraph, MessageInspector, WorkspaceShell, Workspaces
│       │   └── *.jsx                # PlatformShell, Overview, DigitalTwin, ActionPlans, Policies, ActivityLog, Simulations, Settings
│       ├── App.jsx
│       └── index.css
├── docs/
│   └── agents-society.jpg           # Six specialist agents overview artwork
├── openspec/                        # Spec-driven design & planning artifacts
├── PROJECT_OVERVIEW.md              # Full system specification
└── *.pdf                            # Research & architecture blueprint documents
```

---

## Evidence & Simulation Notice

This frontend is an **interactive prototype**. All metrics, agent runs, proposals, policy evaluations, and simulation outputs use illustrative simulated data clearly marked as **`SIMULATION MODE` / `SIMULATED` / `PREDICTED`** and are structured behind clean data modules ready to connect to a FastAPI backend.

---

## Roadmap

- [x] Interactive Landing Page & 6 exact specialist agent orbs
- [x] Shared-state Overview, 37-asset 3D Campus Digital Twin & Walking 3D Agent Bots
- [x] Agent Operations Hub, 6 reusable 7-tab Workspaces & Message Inspector
- [x] Action Plans, Policies, Activity Log (CSV/JSON export) & Simulations (Replay)
- [ ] FastAPI backend with deterministic CEBC / CERV / EVC / CCRC engine
- [ ] Live WebSocket / SSE telemetry stream & PostgreSQL persistence

---

<div align="center">

*Local safety controls (PLC, BMS, UPS interlocks) always retain final authority.*

</div>
