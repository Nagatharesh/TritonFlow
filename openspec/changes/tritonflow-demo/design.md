# Design

## Context

TritonFlow is a greenfield hackathon demo translating the research blueprint (`TritonFlow_Integrated_Agentic_Environmental_OS_Research.pdf`) and visual architecture brief (`TritonFlow_Agentic_Architecture.pdf`) into a working, single-laptop web application. There is no existing application code.

## Goals / Non-Goals

**Goals:**
- Enforce the non-negotiable separation: specialist agents emit typed proposals only; deterministic code handles verification (`CEBC`/`CERV`/`EVC`), atomic reservation (`CCRC`), and dispatch.
- Make the dry-cooling **burden shift** (lower local water, higher upstream electricity/water/carbon) immediately visible in both data and 3D visuals.
- Provide zero-setup local execution (Python FastAPI + React/Vite/Three.js, SQLite/in-memory state).
- Deliver a smooth 60 FPS stylized isometric 3D Data Centre Digital Twin using `@react-three/fiber` and `@react-three/drei` with no external `.glb` downloads.

**Non-Goals:**
- Connecting to real BMS/PLC/DCGM hardware or production Kubernetes clusters.
- Deploying PostgreSQL, Redis Streams, or TimescaleDB for the hackathon demo.
- Guaranteeing real-world energy/water savings (all numbers are explicitly labeled as illustrative simulation inputs).

## Decisions

1. **Backend: FastAPI + pure-Python deterministic governance engine**
   - *Rationale:* Fast to develop, strongly typed with Pydantic schemas, matches the blueprint's recommended backend, and guarantees deterministic `CERTIFY`/`REJECT`/`UNKNOWN` behavior without LLM hallucination risk.
   - *Alternative considered:* Full multi-service stack (Postgres/Redis/LangGraph) — rejected for hackathon reliability and setup friction.

2. **Frontend: React + Vite + Tailwind + React Three Fiber (`three`, `@react-three/fiber`, `@react-three/drei`)**
   - *Rationale:* Procedural low-poly stylized isometric geometry (glowing server racks, cooling units with animated fans/mist, pipes, battery SOC column, hard-cap gauges) gives an instant sci-fi control-room aesthetic at 60 FPS with zero external asset failures.
   - *Alternative considered:* Photorealistic GLTF/PBR models — heavier to load and slower on demo laptops.

3. **State & Reconciliation: In-memory simulation engine + optional SQLite ledger**
   - Each simulation tick or scenario trigger creates an **immutable `Snapshot` (`snapshot_id`)**.
   - All 6 agents read the exact same `snapshot_id`.
   - `CCRC` uses a Python `threading.Lock` (or atomic transaction) to guarantee all-or-none reservation across overlapping power, water, thermal headroom, and workload budgets.
   - Lost command acknowledgements hold the lease and mark execution status `UNKNOWN` until read-back confirms physical state.

## Architecture Overview

```text
frontend/ (React + Vite + R3F 3D Twin + HUD)
    |  REST JSON
    v
backend/ (FastAPI)
    |-- sim/          (telemetry, asset manifest, 5 scenarios, immutable snapshots)
    |-- agents/       (6 proposal-only specialist agents -> TypedProposal)
    |-- planner/      (baseline + Plan A wet, Plan B dry, Plan C hybrid)
    |-- governance/   (CEBC, CERV, EVC verifier, CCRC atomic lock & lease)
    |-- gateway/      (allowlisted dispatch, read-back, reconciliation ledger)
    +-- main.py       (FastAPI routes)
```

## Key API Endpoints

- `GET /api/state` — current immutable snapshot, asset statuses, quality flags, and active CCRC leases.
- `POST /api/scenario/{scenario_id}` — switch scenario (`hot_afternoon`, `missing_factor`, `stale_sensor`, `concurrent_tenant`, `lost_ack`) and reset snapshot.
- `POST /api/evaluate` — run the 6 agents, build Baseline + Plans A/B/C, execute CEBC/CERV/EVC, return proposals, deltas, and verdicts.
- `POST /api/reserve/{plan_id}` — attempt atomic CCRC reservation (only succeeds if EVC verdict is `CERTIFY`).
- `POST /api/dispatch/{lease_id}` — dispatch through simulated Gateway, perform read-back, append to Reconciliation Ledger.
- `GET /api/ledger` — immutable predicted-vs-actual reconciliation records.
