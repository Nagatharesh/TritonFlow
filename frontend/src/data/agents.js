export const AGENTS = [
  {
    id: 'observer',
    name: 'Infrastructure Observer',
    tagline: 'Monitors readings and asset status',
    image: '/agents/observer.jpg',
    liveStatus: 'CU-3 offline — locking snapshot',
    color: '#22d3ee',
    rim: 'rgba(34, 211, 238, 0.55)',
    tint: 'rgba(34, 211, 238, 0.14)',
    allowed:
      'Collects timestamped, unit-aware telemetry, flags stale or missing sensors, detects maintenance states, and locks an immutable facility snapshot for every decision cycle.',
    mustNot:
      'Declare a physical condition safe from a single sensor reading or an LLM assumption.',
    sampleProposal: {
      proposal_id: 'PROP-OBS-019',
      snapshot_id: 'SNAP-42C-001',
      status: 'OBSERVED',
      quality_flags: { rack_a_temp: 'OK', cu_3: 'MAINTENANCE', ambient: '42.0 C' },
      rationale: 'Flagged CU-3 offline for maintenance; locked snapshot for all agents.'
    }
  },
  {
    id: 'predictive',
    name: 'Predictive Intelligence',
    tagline: 'Forecasts demand and operating risks',
    image: '/agents/predictive.jpg',
    liveStatus: '42 °C peak in 2h',
    color: '#60a5fa',
    rim: 'rgba(96, 165, 250, 0.55)',
    tint: 'rgba(96, 165, 250, 0.14)',
    allowed:
      'Forecasts short-horizon IT load, ambient heat, renewable availability, local water budget pressure, and equipment failure risk with explicit uncertainty ranges.',
    mustNot:
      'Treat probabilistic forecasts as guaranteed physical facts.',
    sampleProposal: {
      proposal_id: 'PROP-PRD-024',
      snapshot_id: 'SNAP-42C-001',
      horizon: '3h',
      expected_cooling_peak: '+4.2 MW (+-0.6 MW)',
      rationale: 'Afternoon heatwave raises dry-bulb load through 17:30 local.'
    }
  },
  {
    id: 'compute',
    name: 'Compute Orchestrator',
    tagline: 'Proposes where and when jobs run',
    image: '/agents/compute.jpg',
    liveStatus: 'Deferring flex training',
    color: '#a78bfa',
    rim: 'rgba(167, 139, 250, 0.55)',
    tint: 'rgba(167, 139, 250, 0.14)',
    allowed:
      'Proposes checkpoint-safe deferral of flexible training jobs, request routing, batching, and validated GPU power envelopes while keeping critical inference on SLA.',
    mustNot:
      'Break workload quality, integrity, deadline, or tenant isolation policy.',
    sampleProposal: {
      proposal_id: 'PROP-CMP-031',
      snapshot_id: 'SNAP-42C-001',
      candidate_action_set: ['defer_rack_c_training', 'defer_rack_d_training'],
      critical_sla_impact: '0.0% degradation',
      rationale: 'Defer flexible checkpoints 90m to relieve peak thermal load.'
    }
  },
  {
    id: 'thermal',
    name: 'Thermal and Energy',
    tagline: 'Proposes cooling and power changes',
    image: '/agents/thermal.jpg',
    liveStatus: 'Hybrid loop + 6 MW ESS',
    color: '#fbbf24',
    rim: 'rgba(251, 191, 36, 0.55)',
    tint: 'rgba(251, 191, 36, 0.14)',
    allowed:
      'Proposes wet, dry, or hybrid cooling modes, chilled-water setpoints, and battery or thermal storage dispatch within documented equipment capability limits.',
    mustNot:
      'Override local PLC interlocks, ramp limits, or equipment dwell rules.',
    sampleProposal: {
      proposal_id: 'PROP-THM-042',
      snapshot_id: 'SNAP-42C-001',
      candidate_action_set: ['mode_hybrid', 'ess_discharge_6mw'],
      predicted_grid_import: '38.4 MW (cap 45 MW)',
      rationale: 'Hybrid loop + 6 MW ESS trims grid draw without exhausting water.'
    }
  },
  {
    id: 'environmental',
    name: 'Environmental Impact',
    tagline: 'Estimates water, carbon and air impacts',
    image: '/agents/environmental.jpg',
    liveStatus: 'Dry cooling shifts CO2 up',
    color: '#4ade80',
    rim: 'rgba(74, 222, 128, 0.55)',
    tint: 'rgba(74, 222, 128, 0.14)',
    allowed:
      'Computes local water withdrawal/consumption, upstream power-related water, carbon emissions, and air pollutant deltas separately with provenance and uncertainty.',
    mustNot:
      'Collapse separate environmental dimensions into a single hidden score.',
    sampleProposal: {
      proposal_id: 'PROP-ENV-057',
      snapshot_id: 'SNAP-42C-001',
      local_water_delta: '-56% (dry) / -21% (hybrid)',
      upstream_co2_delta: '+18% (dry burden shift)',
      rationale: 'Dry cooling saves local water but worsens upstream grid carbon.'
    }
  },
  {
    id: 'resilience',
    name: 'Resilience and Maintenance',
    tagline: 'Checks backup and recovery options',
    image: '/agents/resilience.jpg',
    liveStatus: '20% ESS reserve protected',
    color: '#f472b6',
    rim: 'rgba(244, 114, 182, 0.55)',
    tint: 'rgba(244, 114, 182, 0.14)',
    allowed:
      'Evaluates maintenance windows, compound failures, N+1 redundancy, battery emergency reserves, and preauthorized fallback sequences.',
    mustNot:
      'Approve physical maintenance permits or bypass emergency protection.',
    sampleProposal: {
      proposal_id: 'PROP-RES-063',
      snapshot_id: 'SNAP-42C-001',
      emergency_reserve: '20% ESS protected',
      fallback_id: 'FB-SAFE-THROTTLE-02',
      rationale: 'CU-3 maintenance reduces cooling redundancy; reserve locked.'
    }
  }
]

export function getAgentById(id) {
  return AGENTS.find((a) => a.id === id) || AGENTS[0]
}
