// Structured illustrative Activity Logs & Audit Trail records (Simulation Mode).
// Mirrors the FastAPI event schema: event_id, event_type, category, source, run_id, correlation_id, hash, payload.

export const EVENT_CATEGORIES = [
  'All',
  'Agent',
  'Communication',
  'Decision',
  'Policy',
  'Infrastructure',
  'Execution'
]

export const ACTIVITY_LOGS = [
  {
    event_id: 'EVT-000189',
    event_type: 'policy.evaluated',
    category: 'Policy',
    source: 'Governance Kernel',
    severity: 'Info',
    status: 'Success',
    run_id: 'RUN-00124',
    correlation_id: 'INC-001',
    decision_id: 'DEC-001',
    timestamp: '17:45:08',
    title: 'Policy evaluation completed',
    description: 'POL-001 · Action authorized (Plan C)',
    prev_hash: '7c4e9a...d18b',
    hash: 'a91f3b...8e04',
    payload: { policy_id: 'POL-001', decision_id: 'DEC-001', verdict: 'CERTIFY', hard_caps_ok: true }
  },
  {
    event_id: 'EVT-000188',
    event_type: 'negotiation.completed',
    category: 'Decision',
    source: 'Resource Negotiation Engine',
    severity: 'Info',
    status: 'Success',
    run_id: 'RUN-00124',
    correlation_id: 'INC-001',
    decision_id: 'DEC-001',
    timestamp: '17:45:06',
    title: 'Proposal comparison completed',
    description: 'DEC-001 · 3 proposals evaluated',
    prev_hash: '3f12c0...49aa',
    hash: '7c4e9a...d18b',
    payload: { decision_id: 'DEC-001', evaluated: 3, selected: 'Option C – Hybrid Recovery' }
  },
  {
    event_id: 'EVT-000187',
    event_type: 'proposal.submitted',
    category: 'Agent',
    source: 'Thermal & Energy',
    severity: 'Info',
    status: 'Success',
    run_id: 'RUN-00126',
    correlation_id: 'INC-001',
    decision_id: 'DEC-001',
    timestamp: '17:45:04',
    title: 'Cooling strategy submitted',
    description: 'Hybrid cooling + 6 MW ESS proposal',
    prev_hash: '90b7e1...22fd',
    hash: '3f12c0...49aa',
    payload: { agent: 'thermal', mode: 'hybrid', ess_discharge_mw: 6.0, projected_water_m3: 340 }
  },
  {
    event_id: 'EVT-000186',
    event_type: 'anomaly.detected',
    category: 'Infrastructure',
    source: 'Infrastructure Observer',
    severity: 'Warning',
    status: 'Success',
    run_id: 'RUN-00124',
    correlation_id: 'INC-001',
    decision_id: 'DEC-001',
    timestamp: '17:45:02',
    title: 'GPU temperature anomaly detected',
    description: 'Rack A1 · 88 °C (threshold 85 °C)',
    prev_hash: '5d28aa...10c9',
    hash: '90b7e1...22fd',
    payload: { component: 'GPU_CLUSTER_01', parameter: 'temperature', observed_value: 88, unit: 'celsius', severity: 'high' }
  },
  {
    event_id: 'EVT-000185',
    event_type: 'message.sent',
    category: 'Communication',
    source: 'Predictive Intelligence',
    severity: 'Info',
    status: 'Success',
    run_id: 'RUN-00125',
    correlation_id: 'INC-001',
    decision_id: 'DEC-001',
    timestamp: '17:44:58',
    title: 'Thermal risk forecast generated',
    description: 'Forecast sent to Thermal & Energy (Rack A1)',
    prev_hash: '11a4f7...b3e2',
    hash: '5d28aa...10c9',
    payload: { message_id: 'MSG-TR-00125', receiver: 'thermal', horizon_min: 30, predicted_temp_c: 91.4 }
  },
  {
    event_id: 'EVT-000184',
    event_type: 'execution.rejected',
    category: 'Execution',
    source: 'Execution Gateway',
    severity: 'Critical',
    status: 'Failed',
    run_id: 'RUN-00120',
    correlation_id: 'INC-000',
    decision_id: 'DEC-003',
    timestamp: '17:44:51',
    title: 'Execution request rejected',
    description: 'Required authorization missing (POL-005)',
    prev_hash: '000000...genesis',
    hash: '11a4f7...b3e2',
    payload: { policy_id: 'POL-005', action: 'direct_fan_override', reason: 'no_valid_lease_token' }
  }
]

export const INCIDENT_TIMELINE = [
  { step: 'Anomaly detected', actor: 'Infrastructure Observer', time: '17:45:02', desc: 'GPU temperature exceeded configured threshold (88 °C).', done: true },
  { step: 'Risk forecast generated', actor: 'Predictive Intelligence', time: '17:45:04', desc: 'Thermal risk estimate generated for Rack A1 (+30m horizon).', done: true },
  { step: 'Recovery proposals submitted', actor: 'Thermal & Energy · Compute', time: '17:45:06', desc: 'Cooling and Row C deferral options evaluated.', done: true },
  { step: 'Governance evaluation', actor: 'Governance Kernel', time: '17:45:08', desc: 'Applicable policy checks performed (POL-001..POL-006).', done: true },
  { step: 'Execution & verification', actor: 'Execution Gateway · Observer', time: 'Pending', desc: 'Awaiting dispatch and meter read-back confirmation.', done: false }
]

export function getActivityCounts(logs = ACTIVITY_LOGS) {
  return {
    total: logs.length,
    success: logs.filter((l) => l.status === 'Success').length,
    warnings: logs.filter((l) => l.severity === 'Warning').length,
    errors: logs.filter((l) => l.status === 'Failed' || l.severity === 'Critical').length
  }
}
