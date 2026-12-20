# Execution and Reconciliation Specification

## ADDED Requirements

### Requirement: Authorized Gateway Dispatch and Read-Back
The simulated command gateway SHALL verify that a dispatch request references a valid, unexpired CCRC lease and matching fencing token before applying changes to the simulated site and returning a read-back confirmation.

#### Scenario: Lost command acknowledgement
- **WHEN** a command is dispatched under the `lost_ack` scenario
- **THEN** the gateway holds the outcome status as `UNKNOWN` and does not blindly retry or release the lease until physical read-back confirms state.

### Requirement: Immutable Reconciliation Ledger
Every executed or attempted action SHALL append a reconciliation record preserving the original predicted resource vector alongside the actual measured read-back outcome and variance.

#### Scenario: Successful dispatch appends ledger entry
- **WHEN** a certified plan is reserved and dispatched with valid read-back
- **THEN** the reconciliation ledger records both predicted and actual power, water, temperature, and carbon deltas linked to the original `snapshot_id` and `lease_id`.
