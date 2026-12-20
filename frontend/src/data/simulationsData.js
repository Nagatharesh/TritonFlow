// Illustrative Simulation scenarios & deterministic client-side calculation engine.
// Every output is explicitly labeled SIMULATED or PREDICTED until connected to the FastAPI backend.

export const SCENARIOS = [
  {
    id: 'cooling_failure',
    num: '02',
    name: 'Cooling System Failure',
    impact: 'Critical',
    tone: 'offline',
    desc: 'Simulate a cooling unit becoming unavailable. Tests thermal response, recovery planning, and workload redistribution.',
    defaults: { gpuUtil: 88, gpuTemp: 88, coolingCap: 60, workload: 78, duration: 15 },
    agents: ['observer', 'predictive', 'thermal', 'compute', 'environmental', 'resilience'],
    twinMode: 'thermal'
  },
  {
    id: 'workload_surge',
    num: '03',
    name: 'Workload Surge',
    impact: 'High',
    tone: 'warning',
    desc: 'Simulate a sudden increase in computing demand. Tests GPU allocation, scheduling, and capacity planning.',
    defaults: { gpuUtil: 96, gpuTemp: 82, coolingCap: 85, workload: 100, duration: 10 },
    agents: ['observer', 'predictive', 'compute', 'thermal', 'environmental'],
    twinMode: 'energy'
  },
  {
    id: 'power_constraint',
    num: '04',
    name: 'Power Constraint',
    impact: 'High',
    tone: 'warning',
    desc: 'Simulate limited electricity availability. Tests power-aware scheduling, battery discharge, and energy policies.',
    defaults: { gpuUtil: 84, gpuTemp: 76, coolingCap: 80, workload: 72, duration: 20 },
    agents: ['observer', 'predictive', 'thermal', 'compute', 'environmental'],
    twinMode: 'energy'
  },
  {
    id: 'thermal_overload',
    num: '01',
    name: 'Thermal Overload',
    impact: 'High',
    tone: 'warning',
    desc: 'Simulate rising GPU and server temperatures. Tests predictive intelligence and cooling optimization.',
    defaults: { gpuUtil: 90, gpuTemp: 91, coolingCap: 65, workload: 80, duration: 12 },
    agents: ['observer', 'predictive', 'thermal', 'compute'],
    twinMode: 'thermal'
  },
  {
    id: 'infra_failure',
    num: '05',
    name: 'Infrastructure Failure',
    impact: 'Critical',
    tone: 'offline',
    desc: 'Simulate a server, GPU cluster, or network component failure. Tests anomaly detection and failover.',
    defaults: { gpuUtil: 75, gpuTemp: 74, coolingCap: 90, workload: 85, duration: 15 },
    agents: ['observer', 'resilience', 'compute', 'predictive'],
    twinMode: 'physical'
  },
  {
    id: 'sustainability_opt',
    num: '06',
    name: 'Sustainability Optimization',
    impact: 'Optimize',
    tone: 'healthy',
    desc: 'Compare energy, direct/indirect water, and carbon trade-offs under equivalent workload.',
    defaults: { gpuUtil: 78, gpuTemp: 72, coolingCap: 95, workload: 70, duration: 30 },
    agents: ['environmental', 'thermal', 'compute', 'predictive'],
    twinMode: 'physical'
  }
]

export const INITIAL_HISTORY = [
  { id: 'SIM-001', scenario: 'Cooling System Failure', duration: '15 min', status: 'Completed', tempBefore: 88, tempAfter: 72, powerBefore: 420, powerAfter: 390, waterBefore: 100, waterAfter: 85, delay: 4, verdict: 'Approved' },
  { id: 'SIM-002', scenario: 'Workload Surge', duration: '10 min', status: 'Completed', tempBefore: 82, tempAfter: 74, powerBefore: 448, powerAfter: 412, waterBefore: 96, waterAfter: 88, delay: 6, verdict: 'Approved' },
  { id: 'SIM-003', scenario: 'Power Constraint', duration: '20 min', status: 'Completed', tempBefore: 76, tempAfter: 73, powerBefore: 430, powerAfter: 378, waterBefore: 84, waterAfter: 80, delay: 8, verdict: 'Approved' },
  { id: 'SIM-004', scenario: 'Thermal Overload', duration: '5 min', status: 'Failed', tempBefore: 91, tempAfter: 89, powerBefore: 445, powerAfter: 442, waterBefore: 112, waterAfter: 110, delay: 0, verdict: 'Blocked' }
]

export function computeSimOutcome(cfg) {
  const coolingGain = (cfg.coolingCap / 100) * 14
  const tempAfter = Math.max(66, Math.round(cfg.gpuTemp - 8 - coolingGain * 0.6))
  const powerBefore = Math.round(310 + cfg.gpuUtil * 1.3 + cfg.workload * 0.5)
  const powerAfter = Math.round(powerBefore * (0.91 + (100 - cfg.coolingCap) * 0.001))
  const waterBefore = Math.round(70 + cfg.gpuTemp * 0.35 + (100 - cfg.coolingCap) * 0.1)
  const waterAfter = Math.round(waterBefore * 0.85)
  const delay = Math.max(0, Math.round((cfg.workload - 60) * 0.12))
  const approved = tempAfter <= 80 && powerAfter <= 460
  return {
    tempBefore: cfg.gpuTemp,
    tempAfter,
    powerBefore,
    powerAfter,
    waterBefore,
    waterAfter,
    delay,
    verdict: approved ? 'Approved' : 'Blocked'
  }
}
