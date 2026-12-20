// Unified TritonFlow Agent Operations data model (structured for direct FastAPI replacement).
// All counts, rates, and timelines below are computed directly from these illustrative run records.

import { AGENTS } from './agents.js'

export const INCIDENT_ID = 'INC-001'

export const AGENT_RUNS = [
  { run_id: 'RUN-00124', agent_id: 'observer', correlation_id: 'INC-001', status: 'Running', trigger: 'GPU Cluster 01 temp spike (88 °C)', duration: '2.1s', time: '17:45:02', task: 'Monitoring GPU temperature & sensor validation', retries: 0 },
  { run_id: 'RUN-00125', agent_id: 'predictive', correlation_id: 'INC-001', status: 'Completed', trigger: 'ANOMALY_EVENT (MSG-TR-00124)', duration: '3.4s', time: '17:45:05', task: 'Forecasting 30m thermal & power escalation', retries: 0 },
  { run_id: 'RUN-00126', agent_id: 'thermal', correlation_id: 'INC-001', status: 'Running', trigger: 'FORECAST_REPORT (MSG-TR-00125)', duration: '2.8s', time: '17:45:08', task: 'Evaluating Hybrid + ESS cooling adjustment', retries: 0 },
  { run_id: 'RUN-00127', agent_id: 'compute', correlation_id: 'INC-001', status: 'Completed', trigger: 'Cooling load request', duration: '1.9s', time: '17:45:10', task: 'Balancing Row C flexible training deferral', retries: 0 },
  { run_id: 'RUN-00128', agent_id: 'environmental', correlation_id: 'INC-001', status: 'Waiting', trigger: 'Cooling & workload proposals', duration: '2.3s', time: '17:45:13', task: 'Evaluating direct vs indirect water & CO₂ trade-offs', retries: 0 },
  { run_id: 'RUN-00129', agent_id: 'resilience', correlation_id: 'INC-001', status: 'Idle', trigger: 'CDU-3 maintenance check', duration: '1.5s', time: '17:45:16', task: 'Checking 20% ESS reserve & fallback sequence', retries: 0 },
  { run_id: 'RUN-00118', agent_id: 'observer', correlation_id: 'INC-000', status: 'Completed', trigger: 'Scheduled telemetry sweep', duration: '1.4s', time: '17:15:00', task: 'Validated 37/37 facility asset feeds', retries: 0 },
  { run_id: 'RUN-00119', agent_id: 'predictive', correlation_id: 'INC-000', status: 'Completed', trigger: 'Hourly forecast window', duration: '3.1s', time: '17:15:04', task: 'Generated 3h power & water baseline', retries: 0 },
  { run_id: 'RUN-00120', agent_id: 'compute', correlation_id: 'INC-000', status: 'Failed', trigger: 'Batch rebalance timeout', duration: '5.0s', time: '17:18:22', task: 'Retry succeeded on RUN-00127', retries: 1 },
  { run_id: 'RUN-00121', agent_id: 'thermal', correlation_id: 'INC-000', status: 'Completed', trigger: 'Ambient 40°C check', duration: '2.0s', time: '17:20:10', task: 'Maintained Hybrid cooling loop setpoint', retries: 0 },
  { run_id: 'RUN-00122', agent_id: 'environmental', correlation_id: 'INC-000', status: 'Completed', trigger: 'Hourly carbon sync', duration: '1.8s', time: '17:22:05', task: 'Updated marginal grid intensity factor', retries: 0 },
  { run_id: 'RUN-00123', agent_id: 'resilience', correlation_id: 'INC-000', status: 'Completed', trigger: 'Permit review (CT-4)', duration: '1.6s', time: '17:25:00', task: 'Verified bypass header readiness', retries: 0 }
]

export const AGENT_MESSAGES = [
  {
    message_id: 'MSG-TR-00124',
    run_id: 'RUN-00124',
    correlation_id: 'INC-001',
    sender: 'observer',
    receiver: 'predictive',
    type: 'ANOMALY_EVENT',
    summary: 'Temperature anomaly detected (88 °C)',
    timestamp: '17:45:02',
    priority: 'High',
    status: 'Processed',
    payload: { component: 'GPU_CLUSTER_01', parameter: 'temperature', observed_value: 88, unit: 'celsius', severity: 'high', timestamp: '17:45:02' }
  },
  {
    message_id: 'MSG-TR-00125',
    run_id: 'RUN-00125',
    correlation_id: 'INC-001',
    sender: 'predictive',
    receiver: 'thermal',
    type: 'FORECAST_REPORT',
    summary: 'Thermal escalation forecast submitted',
    timestamp: '17:45:05',
    priority: 'High',
    status: 'Processed',
    payload: { horizon_min: 30, predicted_temp_c: 91.4, trend: 'increasing', uncertainty_c: 1.2, model_version: 'thermal-xgb-v2.1' }
  },
  {
    message_id: 'MSG-TR-00126',
    run_id: 'RUN-00126',
    correlation_id: 'INC-001',
    sender: 'thermal',
    receiver: 'environmental',
    type: 'PROPOSAL',
    summary: 'Cooling adjustment proposal submitted',
    timestamp: '17:45:08',
    priority: 'Medium',
    status: 'Processed',
    payload: { action: 'hybrid_loop_plus_ess', ess_discharge_mw: 6.0, expected_grid_kw: 384, expected_water_m3: 340 }
  },
  {
    message_id: 'MSG-TR-00127',
    run_id: 'RUN-00127',
    correlation_id: 'INC-001',
    sender: 'compute',
    receiver: 'thermal',
    type: 'PROPOSAL',
    summary: 'Workload redistribution proposal submitted',
    timestamp: '17:45:10',
    priority: 'Medium',
    status: 'Processed',
    payload: { defer_racks: ['rack-c1', 'rack-c2', 'rack-c3'], freed_power_kw: 209, critical_sla_impact: '0%' }
  },
  {
    message_id: 'MSG-TR-00128',
    run_id: 'RUN-00128',
    correlation_id: 'INC-001',
    sender: 'environmental',
    receiver: 'engine',
    type: 'EVALUATION',
    summary: 'Environmental trade-off evaluation submitted',
    timestamp: '17:45:13',
    priority: 'Medium',
    status: 'Sent',
    payload: { baseline_co2_kg: 240, proposed_co2_kg: 186, direct_water_m3: 215, indirect_water_m3: 125, burden_shift: false }
  },
  {
    message_id: 'MSG-TR-00129',
    run_id: 'RUN-00129',
    correlation_id: 'INC-001',
    sender: 'resilience',
    receiver: 'compute',
    type: 'RESULT',
    summary: 'Recovery alternatives & reserve verified',
    timestamp: '17:45:16',
    priority: 'Medium',
    status: 'Processed',
    payload: { ess_reserve_pct: 20, fallback_id: 'FB-SAFE-02', cdu_redundancy: 'N+1' }
  },
  {
    message_id: 'MSG-TR-00130',
    run_id: 'RUN-00124',
    correlation_id: 'INC-001',
    sender: 'engine',
    receiver: 'kernel',
    type: 'PLAN_SUBMISSION',
    summary: 'Combined plan submitted for EVC verification',
    timestamp: '17:45:19',
    priority: 'High',
    status: 'Processed',
    payload: { plan_id: 'PLAN-C-HYBRID', hard_caps_checked: ['grid_45mw', 'water_500m3', 'ess_20pct'], verdict: 'CERTIFY' }
  },
  {
    message_id: 'MSG-TR-00131',
    run_id: 'RUN-00124',
    correlation_id: 'INC-001',
    sender: 'kernel',
    receiver: 'gateway',
    type: 'AUTH_DECISION',
    summary: 'EVC CERTIFY — authorized for dispatch',
    timestamp: '17:45:21',
    priority: 'High',
    status: 'Processed',
    payload: { verdict: 'CERTIFY', env_label: 'improvement', lease_id: 'LEASE-4421', ttl_sec: 300 }
  }
]

export const PROPOSALS = [
  {
    id: 'PROP-THM-042',
    agent_id: 'thermal',
    correlation_id: 'INC-001',
    title: 'Hybrid cooling loop + 6 MW ESS discharge',
    before: 'Grid 44.6 MW · Water 385 m³/d',
    after: 'Grid 38.4 MW · Water 340 m³/d',
    outcome: 'Accepted',
    tradeoff: 'Lowers both grid demand and direct water without upstream CO₂ penalty.'
  },
  {
    id: 'PROP-CMP-031',
    agent_id: 'compute',
    correlation_id: 'INC-001',
    title: 'Defer flexible training jobs (Row C)',
    before: 'Row C: 378 kW active · 31.0 °C avg',
    after: 'Row C: Deferred 90m · frees 6.0 MW',
    outcome: 'Accepted',
    tradeoff: 'Extends batch completion by ~90m; critical inference SLA untouched.'
  },
  {
    id: 'PROP-THM-040',
    agent_id: 'thermal',
    correlation_id: 'INC-001',
    title: 'Pure Wet cooling boost',
    before: 'Water 340 m³/d',
    after: 'Water 540 m³/d (exceeds 500 cap)',
    outcome: 'Rejected',
    tradeoff: 'Violates hard local water cap. Blocked by Governance Kernel.'
  },
  {
    id: 'PROP-ENV-057',
    agent_id: 'environmental',
    correlation_id: 'INC-001',
    title: 'Dry-only cooling shift',
    before: 'Direct water 215 m³/d · CO₂ 186 kg/h',
    after: 'Direct water 90 m³/d · CO₂ 219 kg/h (+18%)',
    outcome: 'Rejected',
    tradeoff: 'Local water saving shifts burden to upstream power-plant water and carbon.'
  }
]

export const ACTIVE_NEGOTIATION = {
  incident_id: 'INC-001',
  trigger: 'GPU Cluster 01 temperature exceeded threshold (88 °C)',
  invoked_agents: ['observer', 'predictive', 'thermal', 'compute', 'environmental', 'resilience'],
  constraints: ['Grid import <= 45 MW', 'Local water <= 500 m³/d', 'ESS reserve >= 20%', 'Critical SLA >= 99.9%'],
  selected_plan: 'Plan C — Hybrid Cooling + 6 MW Battery + Row C Deferral',
  governance_result: 'CERTIFY',
  env_label: 'improvement',
  execution_result: 'Dispatched · Read-back confirmed (38.4 MW actual vs 38.4 MW predicted)'
}

export const EXECUTION_STEPS_TEMPLATE = [
  { step: 'Trigger received', duration: '0.1s', status: 'Completed', detail: 'Incoming event matched agent subscription policy.' },
  { step: 'Context retrieved', duration: '0.3s', status: 'Completed', detail: 'Loaded immutable facility snapshot SNAP-42C-001.' },
  { step: 'Inputs validated', duration: '0.2s', status: 'Completed', detail: 'Checked units, timestamps, and sensor quality flags.' },
  { step: 'Processing started', duration: '0.9s', status: 'Completed', detail: 'Executed domain model against current constraints.' },
  { step: 'Result generated', duration: '0.4s', status: 'Completed', detail: 'Produced structured proposal with uncertainty bounds.' },
  { step: 'Message transmitted', duration: '0.1s', status: 'Completed', detail: 'Published typed message to downstream recipient.' }
]

export const SYSTEM_NODE_LABELS = {
  engine: 'Resource Negotiation Engine',
  kernel: 'Governance Kernel',
  gateway: 'Execution Gateway'
}

export function getNodeLabel(id) {
  const a = AGENTS.find((x) => x.id === id)
  return a ? a.name : SYSTEM_NODE_LABELS[id] || id
}

export function getAgentStats(agentId) {
  const runs = AGENT_RUNS.filter((r) => r.agent_id === agentId)
  const completed = runs.filter((r) => r.status === 'Completed' || r.status === 'Running' || r.status === 'Waiting').length
  const sent = AGENT_MESSAGES.filter((m) => m.sender === agentId).length
  const received = AGENT_MESSAGES.filter((m) => m.receiver === agentId).length
  const latest = runs[0]
  const successRate = runs.length ? Math.round((completed / runs.length) * 100) : 0
  return {
    totalRuns: runs.length,
    successRate,
    sent,
    received,
    status: latest ? latest.status : 'Idle',
    currentTask: latest ? latest.task : 'Standing by',
    lastRunId: latest ? latest.run_id : '—'
  }
}

export function getStatusCounts() {
  const statuses = AGENTS.map((a) => getAgentStats(a.id).status)
  return {
    total: AGENTS.length,
    running: statuses.filter((s) => s === 'Running').length,
    waiting: statuses.filter((s) => s === 'Waiting').length,
    idle: statuses.filter((s) => s === 'Idle').length,
    failed: AGENT_RUNS.filter((r) => r.status === 'Failed').length,
    completedRuns: AGENT_RUNS.filter((r) => r.status === 'Completed').length
  }
}
