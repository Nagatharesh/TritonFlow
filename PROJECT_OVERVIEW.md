# TritonFlow — Complete Project Specification

> **Product Definition:** TritonFlow is an agentic environmental operating layer for AI data centres. It coordinates specialist agents over a shared facility model, evaluates candidate actions across coupled compute and physical resources, and requires an independently verified Environmental Viability Certificate (EVC) and atomic resource contract (CCRC) before authorized supervisory execution.

---

## 1. Problem Framing & Design Principles

AI data centres are coupled physical-computational systems: IT workloads drive heat; cooling consumes power and sometimes water; electricity generation consumes water upstream and emits carbon; batteries and thermal storage shift demand with losses; workload changes affect latency, quality, integrity, and equipment life. A local improvement can transfer burden to another resource, place, time, or lifecycle stage.

### Non-Negotiable Design Rule
> **AI agents may propose and coordinate. Deterministic verification, authorization policy, and independent physical protection govern whether actions can be executed.**

| Principle | Design Implication |
| :--- | :--- |
| Hard limits before optimization | No weighted score can compensate for violating a safety, permit, water, grid, or service hard cap. |
| Matched useful output | Compare baseline and candidate with equivalent accepted work, quality, latency, and deadline. |
| Separate environmental dimensions | Keep electricity, water withdrawal, water consumption, upstream water, carbon, air pollutants, cost, wear, and resilience as separate ledgers. |
| Uncertainty is explicit | Missing factors or stale telemetry produce `UNKNOWN` or conservative bounds, never an assumed zero. |
| Boundary-aware accounting | Every factor states time, geography, boundary, unit, source, and uncertainty. |
| Safety authority remains local | Relays, PLC interlocks, UPS, fire systems, and emergency procedures remain independent and authoritative. |
| Measured reconciliation | Predicted savings are not measured savings. Preserve original forecasts and append actual outcomes. |

---

## 2. Six-Layer Agentic OS Architecture

TritonFlow does not replace BMS, EPMS, DCIM, Kubernetes, GPU managers, or safety PLCs—it sits above them as an independent environmental decision and governance layer.

| Layer | Components | Responsibility |
| :--- | :--- | :--- |
| 1. **Perception & Evidence** | OT/IT adapters; telemetry ingestion; asset registry; environmental factor registry; quality checks | Collect timestamped, unit-aware observations and validate trustworthiness and freshness. |
| 2. **Shared World Model** | Facility knowledge graph; digital twin; state estimator; capability manifest; dependency graph | Maintain one versioned view of assets, topology, current state, legal action space, and uncertainty. |
| 3. **Agent Society** | 6 specialist agents | Create candidate actions, explain constraints, forecast consequences, and negotiate priorities. |
| 4. **Negotiation & Planning** | Resource negotiation engine; scenario simulator; robust MPC; multi-objective/lexicographic optimizer | Compare complete trajectories, resolve resource conflicts, and preserve hard constraints. |
| 5. **Governance Kernel** | CEBC; CERV; EVC verifier; CCRC; policy and authorization service | Compile boundaries, verify physical/service/environmental claims, certify/reject/mark unknown, reserve resources. |
| 6. **Execution & Learning** | Command gateway; local controllers; read-back; reconciliation ledger; operator console | Dispatch only authorized actions, observe actual state, reconcile usage, and update models with evidence. |

---

## 3. Six Specialist Agents (Proposals Only)

| Agent | Allowed Job | Must Not Do |
| :--- | :--- | :--- |
| **Infrastructure Observer** | Detect anomalies, stale sensors, topology changes, and asset availability | Declare a physical condition safe from one sensor or LLM guess |
| **Predictive Intelligence** | Forecast load, temperature, renewable output, water availability, and failure risk | Treat forecasts as guaranteed facts |
| **Compute Orchestrator** | Propose admission, batching, checkpointing, placement, routing, deferral, and validated precision modes | Break workload quality, integrity, deadline, or tenant policy |
| **Thermal & Energy** | Propose cooling modes, setpoints, storage dispatch, and power allocation within capability limits | Override local equipment interlocks |
| **Environmental Impact** | Compute local/upstream water, carbon, air, and lifecycle deltas with provenance and uncertainty | Collapse all dimensions into one hidden sustainability score |
| **Resilience & Maintenance** | Evaluate maintenance, compound failures, redundancy, recovery, and fallback plans | Approve permits or perform physical maintenance |

### Typed Proposal Schema (Minimum Fields)
`proposal_id`, `agent_id`, `snapshot_id`, `baseline_id`, `candidate_action_set`, `horizon`, `workload_envelope_id`, `expected_resource_vector`, `constraint_ids`, `uncertainty_bounds`, `evidence_ids`, `model_version`, `expiry`, `rationale`, `fallback_id`.

---

## 4. Governance Kernel Mechanisms

| Mechanism | Role | Output |
| :--- | :--- | :--- |
| **Environmental Truth Layer + Capability Manifest** | Validate telemetry, units, time, topology, calibration, uncertainty, allowed actions, and maintenance state | Versioned evidence snapshot and legal action space |
| **CEBC** (Counterfactual Environmental Boundary Compiler) | Trace proposed actions across electricity, water, carbon, air, storage, workload, network, lifecycle, and community boundaries vs. matched baseline | Paired impact intervals, hard limits, burden-shift map, and reason codes |
| **CERV** (Compute-Elastic Resource Viability) | Evaluate workload quality/deadline and physical plant constraints jointly over the full trajectory including transitions and recovery | Feasible candidate trajectories and infeasibility witnesses |
| **EVC** (Environmental Viability Certificate) | Independently verify the candidate and scope the claim to evidence, models, policies, and uncertainty | `CERTIFY` / `REJECT` / `UNKNOWN` + separate environmental label |
| **CCRC** (Compositional Counterfactual Resource Contracts) | Atomically reserve overlapping power, water, thermal headroom, workload, and storage budgets; fence stale commands | Lease/contract with assumptions, guarantees, measurement plan, fallback, and expiry |
| **Reconciliation Ledger** | Compare actual meter/actuator read-back with predictions; preserve original certificate and append measured outcomes | Actual debit, variance, audit trail, and model update evidence |

### EVC Verdicts (Separate from Environmental Label)
- **`CERTIFY`:** Required candidate checks pass under stated model, evidence, uncertainty, policy, scope, and validity period.
- **`REJECT`:** A required constraint is proven violated or the candidate is infeasible.
- **`UNKNOWN`:** Material evidence is missing/stale, model is outside validated domain, verification times out, or bounds are inconclusive.
- **Environmental Label:** Separately reports `improvement`, `non-worse`, `trade-off`, `worsening`, or `unresolved`.

---

## 5. Physical & Computational Models + Standards

- **Electricity:** Facility import, IT, cooling, auxiliary, charging/discharging, transformer/UPS losses (MW, MWh, ramp/reserve limits).
- **Cooling:** Rack/zone temperatures, coolant flow/pressure, chiller curves, COP, ambient wet/dry bulb, dwell/hotspot limits.
- **Water:** Withdrawal, consumption, evaporation, blowdown, drift, reuse, treatment, discharge, basin scarcity, permits.
- **Carbon & Air:** Time/location-specific grid factors, direct fuel, upstream, embodied emissions, local pollutant exposure.
- **Storage:** Battery and thermal SOC, power vs. usable energy, round-trip loss, degradation, temperature, emergency reserve.
- **Workloads:** Accepted useful output, quality, latency, deadlines, precision modes, checkpoints, retries, integrity, tenant priority.
- **Lifecycle:** Manufacture, repair, reuse, replacement, transport, retirement with functional unit and uncertainty.
- **Resilience:** Dependency graph, fault tree, redundancy, common-mode failures, maintenance, recovery sequence.
- **Standards:** ISO/IEC 30134 family — PUE (`30134-2:2026`), CUE (`30134-8:2022`), WUE (`30134-9:2022`).

---

## 6. Recommended Tech Stack & Trust Zones

- **Agent Orchestration:** LangGraph or explicit bounded Python state machine
- **Backend / API:** Python + FastAPI
- **Event Transport:** Redis Streams (MVP) / Kafka or NATS (scale)
- **Transactional State:** PostgreSQL (asset registry, policy versions, certificates, CCRC reservations)
- **Time-Series:** TimescaleDB or Prometheus
- **Knowledge Graph:** Relational tables (MVP) / Neo4j (optional)
- **Optimization:** OR-Tools / Pyomo / robust MPC
- **GPU & Workload Integration:** NVIDIA DCGM / DPS, Kubernetes scheduler extensions
- **Frontend:** React + Three.js (3D facility digital twin, agent trace, plan comparison, audit view)
- **Security:** OIDC/mTLS, RBAC, signed policy/config, allowlisted commands, fencing tokens

**Trust Zones:** Read Zone → Planning Zone → Governance Zone → Execution Zone → Independent Safety Zone.

---

## 7. Core Product Modules

1. **Facility Twin:** Live facility state, topology, asset capabilities, workload envelopes, and evidence quality.
2. **Agent Runtime:** Six specialist agents for observation, prediction, compute, thermal/energy, environmental impact, and resilience.
3. **Negotiation Engine:** Candidate plan generation, conflict resolution, and multi-objective/lexicographic planning.
4. **Environmental Governance Kernel:** `CEBC` + `CERV` + `EVC` verifier + policy checks.
5. **Resource Contract Service:** `CCRC` atomic reservations, expiry, fencing, escrow, and revocation.
6. **Execution Gateway:** Allowlisted supervisory actions, local read-back, operator approval, and fallback.
7. **Accountability Ledger:** Immutable decision history, predicted-vs-actual reconciliation, and evidence provenance.
8. **Operator Console:** Digital twin, agent trace, plan comparison, hard-cap slack, uncertainty, and approval workflows.

---

## 8. Existing Ecosystem & Differentiation

TritonFlow integrates rather than rebuilds proven tools:
- **Cooling:** Google DeepMind cooling control
- **Carbon-aware scheduling:** Google Carbon-Intelligent Compute Management, CASPER, CATS, Carbon Aware Computing, Compute Gardener, S.C.A.L.E., GreenestRoute
- **GPU & LLM energy:** Zeus (ML.ENERGY), Perseus, TAPAS, SLIT, Green-LLM, NVIDIA DCGM & DPS
- **Water / cooling design:** Microsoft closed-loop direct-to-chip cooling

**Defensible differentiation:** An independent, uncertainty-aware environmental certification (`EVC`) and atomic resource-contract (`CCRC`) layer that wraps existing schedulers and plant controllers, checks cross-boundary impacts before authorized execution, and reconciles measured outcomes afterward.
