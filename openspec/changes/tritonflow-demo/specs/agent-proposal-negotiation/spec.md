# Agent Proposal and Negotiation Specification

## ADDED Requirements

### Requirement: Six Narrow Proposal-Only Specialist Agents
The system SHALL run six specialist agents (Observer, Predictive, Compute, Thermal & Energy, Environmental, Resilience) against the same immutable `snapshot_id`. Each agent MUST emit a typed proposal containing `proposal_id`, `agent_id`, `snapshot_id`, `candidate_action_set`, `expected_resource_vector`, `uncertainty_bounds`, `evidence_ids`, and `rationale`. Agents MUST NOT reserve resources or dispatch commands.

#### Scenario: All agents read the same snapshot
- **WHEN** an evaluation is triggered for a snapshot
- **THEN** every returned agent proposal references that identical `snapshot_id` and contains no write/dispatch authority.

### Requirement: Candidate Plan Generation vs Matched Baseline
The negotiation engine SHALL construct three complete candidate plans (Plan A: wet cooling + flexible deferral, Plan B: dry cooling + compute reduction, Plan C: hybrid cooling + battery dispatch) and compare them against a matched no-change baseline over the same horizon and useful work envelope.

#### Scenario: Dry cooling burden-shift plan is generated
- **WHEN** candidate plans are evaluated under `hot_afternoon`
- **THEN** Plan B (dry cooling) is returned alongside Baseline, Plan A, and Plan C with separate local water and upstream electricity/water/carbon deltas.
