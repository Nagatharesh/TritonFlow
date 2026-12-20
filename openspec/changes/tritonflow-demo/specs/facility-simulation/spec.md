# Facility Simulation Specification

## ADDED Requirements

### Requirement: Immutable Versioned Facility Snapshot
The system SHALL generate an immutable, versioned facility snapshot containing asset states, telemetry values with units, quality flags (`OK`, `STALE`, `MISSING`), hard caps (45 MW grid import, 500 m³/day local water), cooling modes, battery SOC, and workload classes.

#### Scenario: Default One Hot Afternoon snapshot
- **WHEN** the simulator loads the `hot_afternoon` scenario
- **THEN** the snapshot includes IT demand of 40 MW, grid import cap of 45 MW, local water budget of 500 m³/day, ambient temperature of 42 °C, one cooling unit marked `MAINTENANCE`, and all sensor quality flags set to `OK`.

### Requirement: Explicit Sensor Quality and Uncertainty
Missing or stale telemetry SHALL be flagged explicitly as `MISSING` or `STALE` and MUST never be silently defaulted to zero.

#### Scenario: Stale sensor scenario
- **WHEN** the `stale_sensor` scenario is activated
- **THEN** affected temperature/water telemetry entries carry quality flag `STALE` and remain distinguishable from valid measurements.
