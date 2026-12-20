import React, { useState } from 'react'
import { AlertTriangle, CheckCircle2, Info, ShieldAlert, Play, RotateCcw } from 'lucide-react'
import { FACILITY_ASSETS, getFacilitySummary } from '../../data/facilityState.js'

const ANOMALIES = [
  { id: 'an-1', source: 'Rack A1', param: 'GPU temperature', time: '17:44:12', value: '88 °C', normal: '40–80 °C', flag: 'OK', severity: 'High', detail: 'Inlet and junction temperature spiked above threshold. Observer locked snapshot and notified Predictive Intelligence.' },
  { id: 'an-2', source: 'CDU-3', param: 'Water flow', time: '17:40:05', value: '0 L/min', normal: '20–30 L/min', flag: 'OK', severity: 'Offline', detail: 'Scheduled maintenance lockout active. Redundancy reduced to N+1.' },
  { id: 'an-3', source: 'Tower CT-4', param: 'Cooling status', time: '17:38:44', value: 'Offline', normal: 'Active', flag: 'OK', severity: 'Offline', detail: 'Fan isolated under maintenance permit. Bypass routed to CT-1..3.' },
  { id: 'an-4', source: 'Power Bus A', param: 'Power demand', time: '17:45:01', value: '430 kW', normal: '300–450 kW', flag: 'OK', severity: 'Normal', detail: 'Balanced load across PDU-A and PDU-B within site import cap.' }
]

const WORKLOADS = [
  { id: 'w1', name: 'Training A', rack: 'GPU 01 (Row A)', priority: 'High', ckpt: 'Yes', status: 'Running', after: 'Running' },
  { id: 'w2', name: 'Inference B', rack: 'GPU 02 (Row B)', priority: 'Medium', ckpt: 'N/A', status: 'Running', after: 'Running' },
  { id: 'w3', name: 'Training C', rack: 'GPU 03 (Row C)', priority: 'Low', ckpt: 'Yes', status: 'Queued', after: 'Deferred 90m' }
]

const GANTT_BARS = [
  { job: 'Training A · GPU 01', start: 0, width: 72, color: '#22d3ee', note: 'Running' },
  { job: 'Inference B · GPU 02', start: 10, width: 65, color: '#4ade80', note: 'Running' },
  { job: 'Training C · GPU 03', start: 52, width: 42, color: '#a78bfa', note: 'Rescheduled' }
]

const SIM_STEPS = [
  { actor: 'Infrastructure Observer', msg: 'Detects sudden cooling failure on CDU-2.' },
  { actor: 'Predictive Intelligence', msg: 'Forecasts thermal escalation to 91.4 °C in 18m.' },
  { actor: 'Recovery & Resilience', msg: 'Develops backup & load-shed recovery options.' },
  { actor: 'Compute Orchestrator', msg: 'Evaluates checkpoint-safe Row C deferral.' },
  { actor: 'Thermal & Energy', msg: 'Evaluates Dry Cooler Bank ramp + ESS discharge.' },
  { actor: 'Environmental Impact', msg: 'Checks direct/indirect water & carbon trade-offs.' },
  { actor: 'Resource Negotiation Engine', msg: 'Consolidates proposals into Plan C.' },
  { actor: 'Governance Kernel', msg: 'Validates hard caps → EVC CERTIFY.' },
  { actor: 'Execution Gateway', msg: 'Dispatches authorized recovery action.' },
  { actor: 'Infrastructure Observer', msg: 'Confirms rack temperatures returned to safe range.' }
]

export function MonitoringView() {
  const [selected, setSelected] = useState(ANOMALIES[0])
  const summary = getFacilitySummary(FACILITY_ASSETS)

  return (
    <div className="ag-two-col">
      <div className="ps-card">
        <div className="ps-card-head">
          <div>
            <h3>Anomaly Detection & Health</h3>
            <p>{FACILITY_ASSETS.length - summary.offlineCount}/{FACILITY_ASSETS.length} assets online · click any row for details</p>
          </div>
          <span className="ps-mini-badge">Illustrative thresholds</span>
        </div>
        <div className="ag-table-wrap">
          <table className="ag-table">
            <thead><tr><th>Parameter</th><th>Observed</th><th>Normal range</th><th>Severity</th></tr></thead>
            <tbody>
              {ANOMALIES.map((a) => (
                <tr key={a.id} onClick={() => setSelected(a)} style={{ cursor: 'pointer', background: selected.id === a.id ? 'rgba(34,211,238,0.06)' : 'transparent' }}>
                  <td><strong>{a.param}</strong> <span className="mono" style={{ color: '#6b7280', fontSize: 11 }}>({a.source})</span></td>
                  <td className="mono">{a.value}</td>
                  <td className="mono" style={{ color: '#8b8f98' }}>{a.normal}</td>
                  <td><span className={`dt-status ${a.severity === 'Normal' ? 'healthy' : a.severity === 'High' ? 'warning' : 'offline'}`}>{a.severity}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="ps-card">
        <div className="ps-card-head">
          <div><h3>{selected.source}</h3><p>{selected.param} · {selected.time} IST</p></div>
          <span className="ps-mini-badge">Flag: {selected.flag}</span>
        </div>
        <div className="dt-specs">
          <div className="dt-spec-row"><span>Observed</span><strong className="mono">{selected.value}</strong></div>
          <div className="dt-spec-row"><span>Normal range</span><strong className="mono">{selected.normal}</strong></div>
          <div className="dt-spec-row"><span>Severity</span><strong className="mono">{selected.severity}</strong></div>
        </div>
        <p className="ag-body-copy">{selected.detail}</p>
      </div>
    </div>
  )
}

export function ForecastsView() {
  const [gpuDelta, setGpuDelta] = useState(0)
  const actual = [64, 67, 71, 75, 78]
  const pred = [78, 82 + gpuDelta * 0.2, 85 + gpuDelta * 0.25, 87 + gpuDelta * 0.28]
  const w = 520, h = 160, padL = 38, padR = 14, padT = 14, padB = 24
  const maxV = 105, minV = 50
  const totalPts = 8
  const xOf = (i) => padL + (i / (totalPts - 1)) * (w - padL - padR)
  const yOf = (v) => padT + (h - padT - padB) - ((Math.min(maxV, v) - minV) / (maxV - minV)) * (h - padT - padB)
  const actualLine = actual.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xOf(i)} ${yOf(v)}`).join(' ')
  const predLine = pred.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xOf(4 + i)} ${yOf(v)}`).join(' ')

  return (
    <div className="ag-stack">
      <div className="ps-card">
        <div className="ps-card-head">
          <div><h3>Actual vs Predicted Temperature</h3><p>Forecast horizon: 30m · Model: thermal-xgb-v2.1 (illustrative)</p></div>
          <span className="ps-mini-badge">+{gpuDelta}% GPU What-If</span>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="ov-svg-chart" role="img" aria-label="Temperature forecast chart">
          <rect x={xOf(4)} y={padT} width={w - padR - xOf(4)} height={h - padT - padB} fill="rgba(96,165,250,0.06)" />
          {[55, 70, 85, 100].map((t) => (
            <g key={t}>
              <line x1={padL} y1={yOf(t)} x2={w - padR} y2={yOf(t)} stroke="rgba(255,255,255,0.06)" />
              <text x={padL - 8} y={yOf(t) + 4} textAnchor="end" fill="#6b7280" fontSize="10" fontFamily="JetBrains Mono">{t}°</text>
            </g>
          ))}
          <path d={actualLine} fill="none" stroke="#22d3ee" strokeWidth="2.2" />
          <path d={predLine} fill="none" stroke="#60a5fa" strokeWidth="2.2" strokeDasharray="5 4" />
          {['10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h'].map((lbl, i) => (
            <text key={lbl} x={xOf(i)} y={h - 6} textAnchor="middle" fill="#6b7280" fontSize="10" fontFamily="JetBrains Mono">{lbl}</text>
          ))}
        </svg>
        <div className="ag-slider-row" style={{ marginTop: 12 }}>
          <span className="mono">Baseline (0%)</span>
          <input type="range" min="0" max="30" step="5" value={gpuDelta} onChange={(e) => setGpuDelta(Number(e.target.value))} className="ag-range" />
          <span className="mono">Surge (+30%)</span>
        </div>
      </div>
    </div>
  )
}

export function WorkloadsView() {
  const [filter, setFilter] = useState('All')
  const rows = filter === 'All' ? WORKLOADS : WORKLOADS.filter((w) => w.status === filter)

  return (
    <div className="ag-stack">
      <div className="ag-two-col">
        <div className="ps-card">
          <div className="ps-card-head">
            <div><h3>Before vs After Allocation</h3><p>Balanced load across GPU 01–03 (illustrative)</p></div>
          </div>
          <div className="ag-list">
            {[
              { gpu: 'GPU 01', before: 95, after: 65 },
              { gpu: 'GPU 02', before: 25, after: 60 },
              { gpu: 'GPU 03', before: 15, after: 55 }
            ].map((g) => (
              <div key={g.gpu} className="ov2-compare-row">
                <div className="ov2-compare-head"><span>{g.gpu}</span><span className="mono">{g.before}% → {g.after}%</span></div>
                <div className="ov2-track"><div className="ov2-fill opt" style={{ width: `${g.after}%`, background: '#a78bfa' }} /></div>
              </div>
            ))}
          </div>
        </div>

        <div className="ps-card">
          <div className="ps-card-head"><div><h3>Scheduling Timeline (Gantt)</h3><p>Expected execution windows</p></div></div>
          <div className="ag-gantt">
            {GANTT_BARS.map((b) => (
              <div key={b.job} className="ag-gantt-row">
                <span className="mono" style={{ fontSize: 11, color: '#cbd5e1' }}>{b.job}</span>
                <div className="ag-gantt-track">
                  <div className="ag-gantt-bar" style={{ left: `${b.start}%`, width: `${b.width}%`, background: b.color }}>
                    {b.note}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ps-card">
        <div className="ps-card-head">
          <div><h3>Workload Management</h3><p>Filter by execution status</p></div>
          <div className="dt-zone-chips">
            {['All', 'Running', 'Queued'].map((f) => (
              <button key={f} type="button" className={`dt-zone-chip ${filter === f ? 'is-active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
        </div>
        <div className="ag-table-wrap">
          <table className="ag-table">
            <thead><tr><th>Job</th><th>Assigned GPU</th><th>Priority</th><th>State</th><th>Proposed</th></tr></thead>
            <tbody>
              {rows.map((w) => (
                <tr key={w.id}>
                  <td><strong>{w.name}</strong></td>
                  <td className="mono">{w.rack}</td>
                  <td><span className={`ps-mini-badge ${w.priority === 'High' ? 'is-crit' : ''}`}>{w.priority}</span></td>
                  <td className="mono">{w.status}</td>
                  <td className="mono" style={{ color: '#a78bfa' }}>{w.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export function CoolingPowerView() {
  return (
    <div className="ps-card">
      <div className="ps-card-head">
        <div><h3>Cooling Strategy Comparison</h3><p>Illustrative simulation results · equivalent workload</p></div>
      </div>
      <div className="ag-table-wrap">
        <table className="ag-table">
          <thead><tr><th>Metric</th><th>Current (Wet)</th><th>Energy-Efficient (Hybrid)</th><th>Dry-Air Only</th></tr></thead>
          <tbody>
            <tr><td>Cooling energy</td><td className="mono">120 kW</td><td className="mono" style={{ color: '#4ade80' }}>100 kW</td><td className="mono">138 kW</td></tr>
            <tr><td>Average temp</td><td className="mono">25 °C</td><td className="mono">26 °C</td><td className="mono">26.5 °C</td></tr>
            <tr><td>Water use</td><td className="mono">90 L/h</td><td className="mono" style={{ color: '#4ade80' }}>80 L/h</td><td className="mono">28 L/h</td></tr>
            <tr><td>Governance status</td><td><span className="dt-status offline">REJECT</span></td><td><span className="dt-status healthy">CERTIFY</span></td><td><span className="dt-status warning">Trade-off</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function SustainabilityView() {
  const items = [
    { label: 'Energy (kWh)', base: 520, prop: 410, max: 600 },
    { label: 'Water (L)', base: 460, prop: 340, max: 600 },
    { label: 'Carbon (kg)', base: 240, prop: 186, max: 600 }
  ]
  return (
    <div className="ps-card">
      <div className="ps-card-head">
        <div><h3>Environmental Impact Comparison</h3><p>Baseline vs Proposed · each metric shown separately</p></div>
        <span className="ps-mini-badge">Illustrative scenario</span>
      </div>
      <div className="ov-legend" style={{ marginTop: 0, marginBottom: 12 }}>
        <span><i style={{ background: '#64748b' }} /> Baseline</span>
        <span><i style={{ background: '#4ade80' }} /> Proposed</span>
      </div>
      <div className="ag-list">
        {items.map((it) => (
          <div key={it.label} className="ov2-compare-row">
            <div className="ov2-compare-head">
              <strong>{it.label}</strong>
              <span className="mono">Baseline {it.base} → Proposed <span style={{ color: '#4ade80' }}>{it.prop}</span></span>
            </div>
            <div className="ov2-track" style={{ marginBottom: 4 }}><div className="ov2-fill base" style={{ width: `${(it.base / it.max) * 100}%` }} /></div>
            <div className="ov2-track"><div className="ov2-fill opt" style={{ width: `${(it.prop / it.max) * 100}%` }} /></div>
          </div>
        ))}
      </div>
      <div className="ag-callout">
        <Info size={16} color="#fbbf24" />
        <span><strong>Decision report:</strong> Plan C lowers energy, water, and carbon together with zero burden shift to upstream power generation.</span>
      </div>
    </div>
  )
}

export function RecoveryView() {
  const [step, setStep] = useState(0)
  return (
    <div className="ps-card">
      <div className="ps-card-head">
        <div><h3>Incident Response Simulator (Cooling Unit Failure)</h3><p>10-step multi-agent collaboration & verification sequence</p></div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="ps-btn-ghost" onClick={() => setStep(0)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <RotateCcw size={13} /> Reset
          </button>
          <button type="button" className="ps-btn-primary" onClick={() => setStep((s) => Math.min(SIM_STEPS.length, s + 1))} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Play size={13} /> {step >= SIM_STEPS.length ? 'Complete' : `Step ${step + 1}/10`}
          </button>
        </div>
      </div>
      <div className="ag-list">
        {SIM_STEPS.map((d, i) => {
          const done = i < step
          return (
            <div key={i} className={`ag-row ${done ? 'is-selected' : ''}`} style={{ opacity: done ? 1 : 0.42 }}>
              <CheckCircle2 size={15} color={done ? '#4ade80' : '#4b5563'} />
              <div className="ag-row-main">
                <strong>{i + 1}. {d.actor}</strong>
                <span>{d.msg}</span>
              </div>
              <span className={`dt-status ${done ? 'healthy' : ''}`}>{done ? 'Done' : 'Pending'}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
