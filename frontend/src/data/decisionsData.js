// Structured illustrative Action Plans & Governance records (Simulation Mode).
// Ready to swap directly with FastAPI decision endpoints.

export const DECISION_RECORDS = [
  {
    id: 'DEC-001',
    incident: 'Rack A1 heat (88 °C)',
    title: 'Rack A1 – High temperature detected',
    description: 'GPU temperature exceeds configured operating threshold. Cooling Unit 3 is unavailable.',
    observedTemp: '88 °C',
    component: 'Rack A1',
    plan: 'Hybrid Recovery',
    status: 'Approved',
    execution: 'Awaiting dispatch',
    evaluator: 'Governance Kernel',
    timestamp: '17:45:21 IST',
    reason:
      'Meets configured thermal safety requirements while balancing energy consumption, direct/indirect water usage, and workload disruption.',
    contributors: [
      { id: 'observer', note: 'Evidence supplied' },
      { id: 'predictive', note: 'Forecast supplied' },
      { id: 'thermal', note: 'Proposal supplied' },
      { id: 'compute', note: 'Proposal supplied' },
      { id: 'environmental', note: 'Impact evaluated' },
      { id: 'resilience', note: 'Strategy supplied' }
    ]
  },
  {
    id: 'DEC-002',
    incident: 'GPU overload (Row B)',
    title: 'Row B – Peak compute congestion',
    description: 'High inference demand pushed Row B above 92% utilization during peak tariff.',
    observedTemp: '82 °C',
    component: 'Row B (B1–B3)',
    plan: 'Workload migration',
    status: 'Executed',
    execution: 'Verified on read-back',
    evaluator: 'Governance Kernel',
    timestamp: '16:50:12 IST',
    reason: 'Balanced jobs across available racks without breaching critical latency SLA.',
    contributors: [
      { id: 'observer', note: 'Evidence supplied' },
      { id: 'compute', note: 'Proposal supplied' },
      { id: 'environmental', note: 'Impact evaluated' }
    ]
  },
  {
    id: 'DEC-003',
    incident: 'Cooling fault (CDU-3)',
    title: 'CDU-3 – Loop pressure drop',
    description: 'Scheduled maintenance reduced cooling redundancy from N+2 to N+1.',
    observedTemp: '79 °C',
    component: 'CDU-3',
    plan: 'Wet cooling boost',
    status: 'Blocked',
    execution: 'Not dispatched',
    evaluator: 'Governance Kernel',
    timestamp: '16:12:40 IST',
    reason: 'Blocked by governance: proposed water draw (540 m³/d) exceeds local cap (500 m³/d).',
    contributors: [
      { id: 'observer', note: 'Fault detected' },
      { id: 'thermal', note: 'Proposal supplied' },
      { id: 'resilience', note: 'Reserve checked' }
    ]
  },
  {
    id: 'DEC-004',
    incident: 'Power spike (Bus A)',
    title: 'PDU-A – Short tariff spike',
    description: 'Evaluating 6 MW battery discharge to smooth peak grid import.',
    observedTemp: '76 °C',
    component: 'PDU-A',
    plan: 'Load balancing',
    status: 'Pending',
    execution: 'Awaiting approval',
    evaluator: 'Governance Kernel',
    timestamp: '17:48:03 IST',
    reason: 'Pending final CEBC upstream carbon verification before authorization.',
    contributors: [
      { id: 'predictive', note: 'Forecast supplied' },
      { id: 'thermal', note: 'Proposal supplied' }
    ]
  }
]

export const STRATEGIES = [
  {
    id: 'opt-a',
    name: 'Option A – Wet Cooling',
    badge: 'Rejected',
    tone: 'offline',
    thermal: 'Good cooling performance',
    environmental: 'High water consumption (540 m³/d)',
    compute: 'No workload changes required',
    reason: 'Violates configured local water-use constraint (500 m³/d)'
  },
  {
    id: 'opt-b',
    name: 'Option B – Dry Cooling',
    badge: 'Rejected',
    tone: 'offline',
    thermal: 'Capacity may be insufficient at 42 °C',
    environmental: 'Lower direct water, +18% upstream CO₂',
    compute: 'Workloads may need throttling',
    reason: 'Temperature exceeds threshold and shifts burden upstream'
  },
  {
    id: 'opt-c',
    name: 'Option C – Hybrid Recovery',
    badge: 'Recommended',
    tone: 'healthy',
    thermal: 'Backup cooling + 6 MW ESS discharge',
    environmental: 'Balanced direct/indirect water and carbon',
    compute: 'Defer flexible workloads in Row C (90m)',
    reason: 'Meets all hard limits and approved by Governance Kernel'
  }
]

export const COMPARISON_MATRIX = [
  { metric: 'Cooling effectiveness', a: 'High', b: 'Medium', c: 'High' },
  { metric: 'Energy impact', a: 'Medium', b: 'High', c: 'Medium' },
  { metric: 'Water impact', a: 'High', b: 'Low', c: 'Medium' },
  { metric: 'Thermal risk', a: 'Low', b: 'High', c: 'Low' },
  { metric: 'Workload disruption', a: 'Low', b: 'Medium', c: 'Medium' }
]

export const POLICY_CHECKS = [
  { name: 'Grid import cap (≤ 45 MW)', result: 'Pass', detail: '38.4 MW projected' },
  { name: 'Local water cap (≤ 500 m³/d)', result: 'Pass', detail: '340 m³/d projected' },
  { name: 'ESS emergency reserve (≥ 20%)', result: 'Pass', detail: '52% remaining after 6 MW discharge' },
  { name: 'Critical inference SLA (≥ 99.9%)', result: 'Pass', detail: 'Row A untouched' }
]

export function getDecisionCounts(records = DECISION_RECORDS) {
  return {
    total: records.length,
    approved: records.filter((r) => r.status === 'Approved').length,
    rejected: records.filter((r) => r.status === 'Rejected').length,
    pending: records.filter((r) => r.status === 'Pending').length,
    executed: records.filter((r) => r.status === 'Executed').length,
    blocked: records.filter((r) => r.status === 'Blocked').length
  }
}
