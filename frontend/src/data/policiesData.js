// Structured illustrative Policies & Governance records (Simulation Mode).
// Policies define the rules; the Governance Kernel enforces them.

export const POLICY_CATEGORIES = [
  { id: 'Safety', num: '01', name: 'Infrastructure Safety', desc: 'Temperature, hardware health, power, and safety limits.' },
  { id: 'Compute', num: '02', name: 'Compute & Workload', desc: 'Workload scheduling, GPU allocation, priority, and SLA rules.' },
  { id: 'Energy', num: '03', name: 'Energy & Cooling', desc: 'Cooling requirements, energy caps, and thermal operating bounds.' },
  { id: 'Environment', num: '04', name: 'Environmental Sustainability', desc: 'Water budget, carbon intensity, and efficiency targets.' },
  { id: 'Security', num: '05', name: 'Security & Access', desc: 'Permissions, agent access boundaries, and audit rules.' },
  { id: 'Recovery', num: '06', name: 'Recovery & Resilience', desc: 'Incident response, redundancy, backup capacity, and failover.' }
]

export const POLICIES = [
  {
    id: 'POL-001',
    name: 'GPU Temperature Safety Policy',
    shortName: 'GPU temperature limit',
    category: 'Safety',
    status: 'Active',
    severity: 'High',
    enabled: true,
    params: [
      { label: 'Warning threshold', value: '75 °C' },
      { label: 'Critical threshold', value: '85 °C' },
      { label: 'Measurement', value: 'GPU temperature' },
      { label: 'Evaluation interval', value: '10 seconds' }
    ],
    enforcement: [
      'At warning threshold: notify Infrastructure Observer and relevant agents.',
      'At critical threshold: initiate incident evaluation.',
      'Proposed actions: require governance validation.',
      'Restricted actions: cannot bypass safety controls.'
    ],
    agents: ['observer', 'predictive', 'thermal', 'resilience']
  },
  {
    id: 'POL-002',
    name: 'Critical Workload Protection',
    shortName: 'Critical workload protection',
    category: 'Compute',
    status: 'Active',
    severity: 'High',
    enabled: true,
    params: [
      { label: 'Protected class', value: 'Critical Inference' },
      { label: 'Auto-termination', value: 'Forbidden' },
      { label: 'SLA floor', value: '99.9%' },
      { label: 'Evaluation interval', value: 'Per proposal' }
    ],
    enforcement: [
      'Critical workloads cannot be automatically terminated to free GPU resources.',
      'Only checkpoint-safe Flexible training jobs may be deferred.',
      'Any SLA reduction below 99.9% is blocked before reservation.'
    ],
    agents: ['compute', 'observer', 'resilience']
  },
  {
    id: 'POL-003',
    name: 'Local Water Consumption Limit',
    shortName: 'Water consumption limit',
    category: 'Environment',
    status: 'Active',
    severity: 'High',
    enabled: true,
    params: [
      { label: 'Hard daily cap', value: '500 m³/d' },
      { label: 'Warning threshold', value: '420 m³/d' },
      { label: 'Boundary', value: 'Direct + Indirect tracked separately' },
      { label: 'Missing factor rule', value: 'UNKNOWN (never zero)' }
    ],
    enforcement: [
      'Flag cooling strategies that exceed the configured water budget.',
      'Never collapse direct on-site water and indirect power-plant water into one score.',
      'Missing upstream water factors force UNKNOWN and block reservation.'
    ],
    agents: ['environmental', 'thermal', 'predictive']
  },
  {
    id: 'POL-004',
    name: 'Cooling Power Budget Policy',
    shortName: 'Cooling power budget',
    category: 'Energy',
    status: 'Review',
    severity: 'Medium',
    enabled: true,
    params: [
      { label: 'Site grid cap', value: '45.0 MW' },
      { label: 'Target cooling share', value: '≤ 18%' },
      { label: 'ESS reserve floor', value: '20% SOC' },
      { label: 'Review note', value: 'Heatwave adjustment under review' }
    ],
    enforcement: [
      'Warn when dry cooling increases grid import near 45 MW cap.',
      'Require governance review before adjusting heatwave cooling budget.'
    ],
    agents: ['thermal', 'predictive', 'environmental']
  },
  {
    id: 'POL-005',
    name: 'Restricted Agent Access Policy',
    shortName: 'Restricted agent access',
    category: 'Security',
    status: 'Active',
    severity: 'Critical',
    enabled: true,
    params: [
      { label: 'Direct write access', value: 'Denied for all 6 agents' },
      { label: 'Command dispatch', value: 'Execution Gateway only' },
      { label: 'Fencing token', value: 'Required per lease' },
      { label: 'Policy edits', value: 'Human approval + audit log' }
    ],
    enforcement: [
      'Agents cannot directly change restricted infrastructure settings.',
      'Never allow an agent to silently rewrite its own governing policies.',
      'Local PLC / BMS interlocks retain final override authority.'
    ],
    agents: ['observer', 'predictive', 'compute', 'thermal', 'environmental', 'resilience']
  },
  {
    id: 'POL-006',
    name: 'Backup Capacity Requirement',
    shortName: 'Backup capacity requirement',
    category: 'Recovery',
    status: 'Active',
    severity: 'High',
    enabled: true,
    params: [
      { label: 'Minimum redundancy', value: 'N+1 cooling & power' },
      { label: 'ESS reserve', value: '20% protected' },
      { label: 'Failover target', value: '< 60 seconds' },
      { label: 'Current state', value: 'N+1 (CDU-3 maintenance)' }
    ],
    enforcement: [
      'Recovery actions must preserve critical workload availability.',
      'Block discharge proposals that drop Battery ESS below emergency reserve.'
    ],
    agents: ['resilience', 'thermal', 'compute']
  }
]

export const VIOLATIONS = [
  { id: 'VIO-01', event: 'GPU temperature exceeded', policy: 'POL-001', severity: 'Critical', result: 'Blocked', time: '17:44:12', decision: 'DEC-001', input: '88 °C observed vs 85 °C limit', reason: 'Triggered incident evaluation and required governance verification.' },
  { id: 'VIO-02', event: 'Water budget exceeded', policy: 'POL-003', severity: 'High', result: 'Flagged', time: '16:12:40', decision: 'DEC-003', input: '540 m³/d proposed vs 500 m³/d cap', reason: 'Pure wet cooling boost exceeded local basin budget.' },
  { id: 'VIO-03', event: 'Restricted action requested', policy: 'POL-005', severity: 'High', result: 'Denied', time: '15:52:09', decision: 'DEC-003', input: 'Direct fan override request', reason: 'Agent attempted unapproved setpoint write bypassing Gateway.' },
  { id: 'VIO-04', event: 'Cooling budget warning', policy: 'POL-004', severity: 'Medium', result: 'Review', time: '17:20:10', decision: 'DEC-004', input: '44.6 MW projected vs 45 MW cap', reason: 'Dry cooling power penalty approached hard grid cap.' }
]

export const CHANGE_HISTORY = [
  { id: 'CHG-101', policy: 'POL-001', change: '80 °C → 85 °C', by: 'Ops Admin', authority: 'Safety Board', time: '20 Dec · 14:10', reason: 'Aligned with GPU thermal spec sheet', status: 'Approved' },
  { id: 'CHG-102', policy: 'POL-003', change: 'Water limit revised', by: 'Facility Lead', authority: 'Pending review', time: '20 Dec · 16:05', reason: 'Seasonal basin restriction check', status: 'Pending' },
  { id: 'CHG-103', policy: 'POL-005', change: 'Access restriction added', by: 'Security Lead', authority: 'Governance Lead', time: '19 Dec · 18:30', reason: 'Enforced fencing token requirement', status: 'Active' }
]
