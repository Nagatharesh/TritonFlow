# Proposal

## Why

Most AI data-centre sustainability tools optimize a single metric (typically carbon) or stop at passive dashboards, leaving water-energy-carbon burden shifts unverified before equipment commands execute. TritonFlow needs a working, reproducible hackathon software demo that proves its core governance rule—specialist AI agents propose and coordinate, while a deterministic verification kernel and atomic resource contracts govern execution—paired with an interactive 3D data-centre digital twin.

## What Changes

- Introduce a simulation-first **Python (FastAPI)** backend modeling a single AI data centre with 40 MW IT load, 45 MW grid cap, 500 m³/day local water cap, 42 °C heatwave ambient, 1 battery/thermal store, 2 workload classes (critical inference + flexible training), and 3 cooling modes (wet, dry, hybrid).
- Add **6 narrow specialist agents** (Observer, Predictive, Compute, Thermal & Energy, Environmental, Resilience) that emit typed proposals only—never reserving resources or sending commands.
- Add a **negotiation & planning engine** that builds 3 complete candidate plans (Wet + defer, Dry + compute reduction, Hybrid + battery) against a no-change baseline.
- Add a **deterministic governance kernel**: CEBC (cross-boundary delta accounting), CERV (full trajectory feasibility), EVC (`CERTIFY` / `REJECT` / `UNKNOWN` + separate environmental label), and CCRC (atomic all-or-none reservation with lease and fencing token).
- Add a **simulated execution gateway & reconciliation ledger** comparing predicted vs. actual outcomes after read-back.
- Add a **React + Vite + Three.js (`@react-three/fiber` + `@react-three/drei`) Operator Console** featuring a stylized isometric 3D Data Centre Digital Twin, click-to-inspect asset drawer, agent proposal trace, plan comparison, EVC verdicts, CCRC leases, and reconciliation log.
- Provide **5 one-click demo scenarios**: *One Hot Afternoon* (default burden-shift showcase), *Missing Upstream Factor*, *Stale Sensor*, *Concurrent Tenant Request*, and *Lost Command Ack*.

## Capabilities

### New Capabilities
- `facility-simulation`: Simulated data-centre telemetry, asset registry, capability manifest, immutable versioned snapshots, and quality flags (`OK` / `STALE` / `MISSING`).
- `agent-proposal-negotiation`: Six specialist proposal-only agents emitting typed proposals and a negotiation engine generating candidate plans vs. a matched baseline.
- `governance-kernel`: Deterministic CEBC cross-boundary accounting, CERV feasibility verification, EVC scoped verdicts (`CERTIFY` / `REJECT` / `UNKNOWN`), and CCRC atomic reservations with fencing tokens.
- `execution-reconciliation`: Simulated command gateway enforcing signatures/leases/fencing tokens, local controller read-back, and an immutable predicted-vs-actual reconciliation ledger.
- `digital-twin-console`: Stylized isometric 3D data-centre digital twin in React Three Fiber with live state bindings, click-to-inspect drawer, scenario toggles, and governance HUD panels.

### Modified Capabilities
- None (greenfield project; no existing specs).

## Impact

- New `backend/` directory (Python, FastAPI, Pydantic, SQLite/in-memory state).
- New `frontend/` directory (React, Vite, Tailwind CSS, `@react-three/fiber`, `@react-three/drei`, `three`).
- Zero external infrastructure required (no Docker, Postgres, or Redis) so the demo runs reliably on a single laptop.
