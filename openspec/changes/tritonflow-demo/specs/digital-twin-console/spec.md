# Digital Twin Console Specification

## ADDED Requirements

### Requirement: Stylized Isometric 3D Data Centre Digital Twin
The frontend SHALL render an interactive 3D data-centre scene in React Three Fiber showing server racks (critical inference and flexible training), cooling units (wet, dry, hybrid, maintenance), animated coolant/airflow indicators, and a battery/thermal store with live SOC visualization.

#### Scenario: Cooling mode visually reflects burden shift
- **WHEN** the user selects or previews Plan B (dry cooling) vs Plan A (wet cooling)
- **THEN** the 3D scene updates cooling unit animations, pipe flow colors, and hard-cap gauges to reflect lower local water and higher grid power draw.

### Requirement: Click-to-Inspect and Governance HUD
Clicking any 3D asset (rack, cooling unit, battery) SHALL open an inspector drawer displaying live telemetry, quality flags, and active CCRC lease state. Surrounding HUD panels SHALL display the 6-agent proposal trace, Plan A/B/C comparison with EVC verdict badges, one-click scenario toggles, and the reconciliation ledger.

#### Scenario: Switching scenarios updates both 3D twin and HUD
- **WHEN** the user clicks any of the 5 demo scenario toggles
- **THEN** the frontend fetches the new backend state, updates the 3D twin visual states, and refreshes the agent trace and EVC verdict panels.
