# Governance Kernel Specification

## ADDED Requirements

### Requirement: Deterministic EVC Verdict Separation
The deterministic governance kernel (CEBC + CERV + EVC) SHALL evaluate each candidate plan independently of the agents and return a verdict of `CERTIFY`, `REJECT`, or `UNKNOWN`, plus a separate environmental label (`improvement`, `trade-off`, `worsening`, or `unresolved`).

#### Scenario: Missing upstream factor produces UNKNOWN
- **WHEN** an upstream environmental factor is missing (`missing_factor` scenario)
- **THEN** the EVC verifier returns `UNKNOWN` with a reason code and blocks resource reservation instead of assuming zero impact.

#### Scenario: Dry cooling labeled as trade-off
- **WHEN** Plan B (dry cooling) reduces local water usage while increasing upstream electricity/water/carbon under `hot_afternoon`
- **THEN** CEBC reports local and upstream dimensions separately and labels the environmental outcome as `trade-off`.

### Requirement: Atomic CCRC Resource Reservation
The CCRC service SHALL atomically reserve all required power, water, thermal headroom, and workload capacity for a `CERTIFY` plan and issue a time-limited lease with a fencing token. Non-certified plans (`REJECT` or `UNKNOWN`) MUST NOT be reserved.

#### Scenario: Concurrent tenant requests prevent overspend
- **WHEN** two concurrent tenant requests compete for the same remaining shared budget (`concurrent_tenant` scenario)
- **THEN** at most one reservation succeeds atomically and the competing request is rejected without partial allocation.
