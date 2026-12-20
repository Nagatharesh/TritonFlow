// Shared source of truth for TritonFlow Overview, Full-Scale 3D Campus Digital Twin, and 6 Specialist Agents.
// Illustrative simulated telemetry — structured to swap cleanly with the FastAPI backend later.

export const FACILITY_META = {
  siteId: 'Site-IN01',
  hall: 'AI Campus Hall A',
  ambientTempC: 42.0,
  powerCapMw: 45.0,
  waterCapM3Day: 500,
  pue: 1.42,
  wue: 1.18,
  cue: 0.31,
  lastSync: '17:45:20 IST',
  mode: 'SIMULATION MODE'
}

// Helper to build a row of 6 GPU racks cleanly
function buildRackRow(rowId, zone, type, z, temps, gpus, powers, ownerAgent) {
  return temps.map((temp, i) => {
    const x = -6.2 + i * 1.45
    const status = temp >= 38.5 ? 'Warning' : 'Healthy'
    return {
      id: `rack-${rowId.toLowerCase()}${i + 1}`,
      name: `Rack ${rowId}${i + 1}`,
      zone,
      category: 'compute',
      type,
      pos: [x, 0, z],
      temp,
      gpu: gpus[i],
      power: powers[i],
      status,
      ownerAgent
    }
  })
}

const rowA = buildRackRow(
  'A',
  'Compute Hall',
  'Critical Inf.',
  3.6,
  [39.4, 38.6, 37.1, 36.4, 35.8, 35.2],
  [95, 92, 89, 86, 84, 81],
  [118, 112, 108, 102, 98, 94],
  'observer'
)

const rowB = buildRackRow(
  'B',
  'Compute Hall',
  'Critical GPU',
  0.8,
  [38.8, 37.5, 36.2, 34.9, 34.3, 33.8],
  [93, 90, 86, 82, 79, 76],
  [114, 108, 100, 94, 90, 86],
  'predictive'
)

const rowC = buildRackRow(
  'C',
  'Compute Hall',
  'Flex Training',
  -1.9,
  [32.1, 31.6, 31.0, 30.4, 29.9, 29.5],
  [68, 64, 59, 55, 52, 48],
  [74, 70, 65, 61, 56, 52],
  'compute'
)

const networkCore = [
  {
    id: 'net-core',
    name: 'Network Spine',
    zone: 'Compute Hall',
    category: 'compute',
    type: 'Optical / NVLink',
    pos: [-2.55, 0, 5.65],
    temp: 28.4,
    gpu: 62,
    power: 46,
    status: 'Healthy',
    ownerAgent: 'observer'
  }
]

const coolingAssets = [
  // Indoor CDUs (East wall beside Compute Hall)
  {
    id: 'cdu-1',
    name: 'CDU-1',
    zone: 'Cooling Yard',
    category: 'cooling',
    type: 'Liquid Loop A',
    pos: [3.2, 0, 2.8],
    temp: 18.2,
    flow: '210 L/min',
    power: 28,
    status: 'Healthy',
    ownerAgent: 'thermal'
  },
  {
    id: 'cdu-2',
    name: 'CDU-2',
    zone: 'Cooling Yard',
    category: 'cooling',
    type: 'Liquid Loop B',
    pos: [5.0, 0, 2.8],
    temp: 19.6,
    flow: '195 L/min',
    power: 26,
    status: 'Healthy',
    ownerAgent: 'thermal'
  },
  {
    id: 'cdu-3',
    name: 'CDU-3',
    zone: 'Cooling Yard',
    category: 'cooling',
    type: 'Maintenance',
    pos: [6.8, 0, 2.8],
    temp: 0,
    flow: 'Locked',
    power: 0,
    status: 'Offline',
    ownerAgent: 'resilience'
  },
  // Outdoor Cooling Towers (North Yard)
  {
    id: 'ct-1',
    name: 'Tower CT-1',
    zone: 'Cooling Yard',
    category: 'cooling',
    type: 'Wet Evap Tower',
    pos: [-5.6, 0, -6.4],
    temp: 17.8,
    flow: '165 m³/d',
    power: 44,
    status: 'Healthy',
    ownerAgent: 'environmental'
  },
  {
    id: 'ct-2',
    name: 'Tower CT-2',
    zone: 'Cooling Yard',
    category: 'cooling',
    type: 'Wet Evap Tower',
    pos: [-3.1, 0, -6.4],
    temp: 18.1,
    flow: '155 m³/d',
    power: 42,
    status: 'Healthy',
    ownerAgent: 'environmental'
  },
  {
    id: 'ct-3',
    name: 'Tower CT-3',
    zone: 'Cooling Yard',
    category: 'cooling',
    type: 'Hybrid Tower',
    pos: [-0.6, 0, -6.4],
    temp: 20.4,
    flow: '110 m³/d',
    power: 58,
    status: 'Healthy',
    ownerAgent: 'thermal'
  },
  {
    id: 'ct-4',
    name: 'Tower CT-4',
    zone: 'Cooling Yard',
    category: 'cooling',
    type: 'Maintenance',
    pos: [1.9, 0, -6.4],
    temp: 0,
    flow: 'Offline',
    power: 0,
    status: 'Offline',
    ownerAgent: 'resilience'
  },
  {
    id: 'dry-1',
    name: 'Dry Cooler Bank',
    zone: 'Cooling Yard',
    category: 'cooling',
    type: 'Air Heat Rejection',
    pos: [5.4, 0, -6.4],
    temp: 26.2,
    flow: 'Air loop',
    power: 76,
    status: 'Healthy',
    ownerAgent: 'environmental'
  }
]

const powerAssets = [
  {
    id: 'sub-1',
    name: 'Substation 1',
    zone: 'Power Room',
    category: 'power',
    type: 'Main Transformer',
    pos: [4.2, 0, -0.4],
    temp: 44.5,
    power: 428,
    status: 'Healthy',
    ownerAgent: 'thermal'
  },
  {
    id: 'pdu-a',
    name: 'PDU-A',
    zone: 'Power Room',
    category: 'power',
    type: 'Power Distribution',
    pos: [6.4, 0, -0.8],
    temp: 31.2,
    power: 214,
    status: 'Healthy',
    ownerAgent: 'observer'
  },
  {
    id: 'pdu-b',
    name: 'PDU-B',
    zone: 'Power Room',
    category: 'power',
    type: 'Power Distribution',
    pos: [7.6, 0, -0.8],
    temp: 30.8,
    power: 214,
    status: 'Healthy',
    ownerAgent: 'observer'
  },
  {
    id: 'ups-a',
    name: 'UPS-A',
    zone: 'Power Room',
    category: 'power',
    type: 'Uninterruptible Power',
    pos: [6.4, 0, 0.8],
    temp: 27.6,
    power: 18,
    status: 'Healthy',
    ownerAgent: 'resilience'
  },
  {
    id: 'ups-b',
    name: 'UPS-B',
    zone: 'Power Room',
    category: 'power',
    type: 'Uninterruptible Power',
    pos: [7.6, 0, 0.8],
    temp: 27.1,
    power: 16,
    status: 'Healthy',
    ownerAgent: 'resilience'
  },
  {
    id: 'gen-a',
    name: 'Backup Gen A',
    zone: 'Power Room',
    category: 'power',
    type: 'Diesel Standby',
    pos: [9.0, 0, -5.8],
    temp: 22.0,
    power: 0,
    status: 'Standby',
    ownerAgent: 'resilience'
  },
  {
    id: 'gen-b',
    name: 'Backup Gen B',
    zone: 'Power Room',
    category: 'power',
    type: 'Diesel Standby',
    pos: [9.0, 0, -3.2],
    temp: 22.0,
    power: 0,
    status: 'Standby',
    ownerAgent: 'resilience'
  }
]

const storageAssets = [
  {
    id: 'ess-1',
    name: 'Battery ESS-1',
    zone: 'Battery Farm',
    category: 'storage',
    type: 'Lithium-Ion / Grid',
    pos: [3.6, 0, 5.4],
    temp: 24.2,
    soc: 76,
    power: -24,
    status: 'Discharging',
    ownerAgent: 'thermal'
  },
  {
    id: 'ess-2',
    name: 'Battery ESS-2',
    zone: 'Battery Farm',
    category: 'storage',
    type: 'Lithium-Ion / Grid',
    pos: [5.4, 0, 5.4],
    temp: 23.8,
    soc: 72,
    power: -22,
    status: 'Discharging',
    ownerAgent: 'thermal'
  },
  {
    id: 'ess-3',
    name: 'Battery ESS-3',
    zone: 'Battery Farm',
    category: 'storage',
    type: 'Thermal Reserve',
    pos: [7.2, 0, 5.4],
    temp: 21.5,
    soc: 68,
    power: -14,
    status: 'Discharging',
    ownerAgent: 'resilience'
  }
]

export const FACILITY_ASSETS = [
  ...rowA,
  ...rowB,
  ...rowC,
  ...networkCore,
  ...coolingAssets,
  ...powerAssets,
  ...storageAssets
]

export function getFacilitySummary(assets = FACILITY_ASSETS) {
  const racks = assets.filter((a) => a.id.startsWith('rack-'))
  const totalPowerKw = racks.reduce((sum, r) => sum + r.power, 0)
  const avgGpu = racks.reduce((sum, r) => sum + r.gpu, 0) / Math.max(1, racks.length)
  const avgTemp = racks.reduce((sum, r) => sum + r.temp, 0) / Math.max(1, racks.length)
  const offlineCount = assets.filter((a) => a.status === 'Offline').length

  return {
    totalPowerKw: Math.round(totalPowerKw),
    avgGpu: Number(avgGpu.toFixed(1)),
    avgTemp: Number(avgTemp.toFixed(1)),
    rackCount: racks.length,
    offlineCount
  }
}
