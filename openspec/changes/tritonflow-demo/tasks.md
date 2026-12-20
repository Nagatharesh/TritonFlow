# Tasks

## 1. Backend Foundation & Simulation
- [ ] 1.1 Scaffold `backend/` with FastAPI, Pydantic models (`Snapshot`, `TypedProposal`, `CandidatePlan`, `EVCVerdict`, `CCRCLease`, `ReconciliationRecord`), and CORS config.
- [ ] 1.2 Implement `backend/sim/` with the reference facility model (40 MW IT load, 45 MW grid cap, 500 m³/day water cap, 42 °C ambient, 3 cooling modes, 1 battery store, 2 workload classes) and all 5 scenarios (`hot_afternoon`, `missing_factor`, `stale_sensor`, `concurrent_tenant`, `lost_ack`).

## 2. Agents & Negotiation Engine
- [ ] 2.1 Implement the 6 proposal-only specialist agents (`Observer`, `Predictive`, `Compute`, `ThermalEnergy`, `Environmental`, `Resilience`) reading the same immutable `snapshot_id`.
- [ ] 2.2 Implement `backend/planner/` to build Baseline + Plan A (wet + defer), Plan B (dry + compute reduction), and Plan C (hybrid + battery dispatch).

## 3. Deterministic Governance Kernel & Gateway
- [ ] 3.1 Implement `backend/governance/` with CEBC (cross-boundary local vs upstream deltas), CERV (trajectory feasibility), EVC (`CERTIFY` / `REJECT` / `UNKNOWN` + separate environmental label), and CCRC (atomic lock, lease, fencing token).
- [ ] 3.2 Implement `backend/gateway/` with lease/fencing verification, simulated read-back (including `lost_ack` handling), and immutable Reconciliation Ledger.
- [ ] 3.3 Expose all REST routes in `backend/main.py` (`/api/state`, `/api/scenario/{id}`, `/api/evaluate`, `/api/reserve/{plan_id}`, `/api/dispatch/{lease_id}`, `/api/ledger`).

## 4. Frontend & 3D Data Centre Digital Twin
- [ ] 4.1 Scaffold `frontend/` with React, Vite, Tailwind CSS, `three`, `@react-three/fiber`, and `@react-three/drei`.
- [ ] 4.2 Build the stylized isometric 3D Digital Twin scene (racks colored by temp/workload, cooling units with wet/dry/hybrid/maintenance animations, coolant/airflow pipes, battery SOC column, orbit/reset controls).
- [ ] 4.3 Add click-to-inspect asset drawer and glassmorphic HUD panels (scenario toggles, hard-cap gauges, 6-agent proposal trace, Plan A/B/C comparison with EVC verdict badges, CCRC lease & dispatch controls, Reconciliation Ledger).

## 5. Verification
- [ ] 5.1 Run backend API checks verifying all 5 scenarios (`hot_afternoon` trade-off, `missing_factor` -> `UNKNOWN`, `stale_sensor`, `concurrent_tenant` atomic rejection, `lost_ack`).
- [ ] 5.2 Build and verify the frontend compiles cleanly and connects to the live FastAPI backend.
