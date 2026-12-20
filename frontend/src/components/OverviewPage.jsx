import React, { useEffect, useState } from 'react'
import { ArrowUpRight, CheckCircle2, AlertTriangle, Activity } from 'lucide-react'
import AgentOrb from './AgentOrb.jsx'
import AgentCycleLoop from './AgentCycleLoop.jsx'
import MiniCampusPreview from './twin/MiniCampusPreview.jsx'
import { AGENTS } from '../data/agents.js'
import { FACILITY_ASSETS, FACILITY_META, getFacilitySummary } from '../data/facilityState.js'

const facilitySummary = getFacilitySummary(FACILITY_ASSETS)

const KPIS = [
  { label: 'GPU utilization', value: `${facilitySummary.avgGpu}%`, meta: `${facilitySummary.rackCount} racks`, tone: 'neutral' },
  { label: 'IT power', value: `${facilitySummary.totalPowerKw}`, unit: 'kW', meta: 'Shared campus state', tone: 'neutral' },
  { label: 'PUE', value: `${FACILITY_META.pue}`, meta: 'Facility efficiency', tone: 'ok' },
  { label: 'Water', value: `${FACILITY_META.wue}`, unit: 'L/kWh', meta: 'WUE intensity', tone: 'neutral' },
  { label: 'Temperature', value: `${facilitySummary.avgTemp}°C`, meta: 'Average rack', tone: 'neutral' },
  { label: 'Carbon', value: '186', unit: 'kg/h', meta: 'CO₂e rate', tone: 'ok' }
]

const AGENT_STATUS = {
  observer: 'Monitoring',
  predictive: 'Forecasting',
  compute: 'Optimizing',
  thermal: 'Monitoring',
  environmental: 'Evaluating',
  resilience: 'Standby'
}

const RECENT_ACTIVITY = [
  {
    id: 'a1',
    source: 'Infrastructure Observer',
    time: '17:44:12',
    msg: 'Temperature anomaly detected',
    status: 'Warning',
    tone: 'warn'
  },
  {
    id: 'a2',
    source: 'Predictive Intelligence',
    time: '17:43:58',
    msg: 'Thermal forecast generated',
    status: 'Completed',
    tone: 'info'
  },
  {
    id: 'a3',
    source: 'Governance Kernel',
    time: '17:42:30',
    msg: 'Policy validation completed',
    status: 'Approved',
    tone: 'ok'
  }
]

const HANDOFFS = [
  'Observer → Predictive: "CU-3 offline, check heat risk"',
  'Predictive → Compute: "42 °C peak in 2h, plan deferral"',
  'Compute → Thermal: "Flex racks paused, free 6 MW"',
  'Thermal → Env Impact: "Hybrid + ESS keeps grid 38.4 MW"',
  'Env Impact → Resilience: "Carbon -22.5%, no water shift"',
  'Resilience → Kernel: "20% reserve safe, ready to verify"'
]

const TWIN_MODE_MAP = {
  Physical: 'physical',
  Thermal: 'thermal',
  Energy: 'energy'
}

export default function OverviewPage({ onSelectAgent, onNavigate }) {
  const [twinView, setTwinView] = useState('Physical')
  const [activeAgentIdx, setActiveAgentIdx] = useState(0)

  // Live Resource Negotiation Engine cycle across the 6 agents
  useEffect(() => {
    const id = setInterval(() => {
      setActiveAgentIdx((i) => (i + 1) % AGENTS.length)
    }, 1800)
    return () => clearInterval(id)
  }, [])

  const currentAgent = AGENTS[activeAgentIdx]

  // 24h Power Consumption SVG line chart (kW)
  const hours = ['00h', '04h', '08h', '12h', '16h', '20h', '24h']
  const powerKw = [340, 362, 410, 455, 428, 398, 370]
  const w = 520
  const h = 176
  const padL = 38
  const padR = 14
  const padT = 14
  const padB = 26
  const innerW = w - padL - padR
  const innerH = h - padT - padB
  const maxVal = 500
  const minVal = 300

  const xOf = (i) => padL + (i / (hours.length - 1)) * innerW
  const yOf = (val) => padT + innerH - ((val - minVal) / (maxVal - minVal)) * innerH
  const linePath = powerKw.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xOf(i)} ${yOf(v)}`).join(' ')
  const areaPath = `${linePath} L ${xOf(hours.length - 1)} ${padT + innerH} L ${xOf(0)} ${padT + innerH} Z`

  return (
    <div className="ov2-wrap">
      {/* Top Status Strip */}
      <div className="ov2-meta-bar">
        <div className="ov2-meta-left">
          <span className="ov2-sim-badge">SIMULATION MODE</span>
          <span className="ov2-sync">20 December · 17:45 IST · Last sync: 17:45:20</span>
        </div>
        <span className="ov2-health-pill">
          <span className="ps-dot ok" /> Facility performance: Healthy
        </span>
      </div>

      {/* Row 1: 6 Compact KPI Cards */}
      <section className="ov2-kpi-grid" aria-label="Facility performance metrics">
        {KPIS.map((k) => (
          <div key={k.label} className="ov2-kpi-card">
            <div className="ov2-kpi-label">{k.label}</div>
            <div className={`ov2-kpi-value ${k.tone === 'ok' ? 'is-ok' : ''}`}>
              {k.value}
              {k.unit && <span className="ov2-kpi-unit">{k.unit}</span>}
            </div>
            <div className="ov2-kpi-meta">{k.meta}</div>
          </div>
        ))}
      </section>

      {/* Row 2: Compact Digital Twin Preview + Agent Intelligence */}
      <div className="ov2-mid-grid">
        {/* Compact Dark Digital Twin Preview */}
        <section className="ov2-dark-panel">
          <div className="ov2-panel-head">
            <div>
              <h2>Digital twin preview</h2>
              <p>3 GPU clusters · 12 server racks</p>
            </div>
            <div className="ov2-panel-actions">
              <div className="ov2-view-pills" role="group" aria-label="Digital twin view mode">
                {['Physical', 'Thermal', 'Energy'].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`ov2-view-pill ${twinView === v ? 'is-active' : ''}`}
                    onClick={() => setTwinView(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <button type="button" className="ov2-link-btn" onClick={() => onNavigate('twin')}>
                View twin <ArrowUpRight size={14} />
              </button>
            </div>
          </div>

          <div className="ov2-canvas-frame">
            <MiniCampusPreview viewMode={TWIN_MODE_MAP[twinView]} />
          </div>
        </section>

        {/* Agent Intelligence Panel */}
        <aside className="ov2-dark-panel">
          <div className="ov2-panel-head">
            <div>
              <h2>Agent intelligence</h2>
              <p>Resource Negotiation Engine · 6 agents</p>
            </div>
          </div>

          <AgentCycleLoop
            activeIdx={activeAgentIdx}
            onSelectAgent={onSelectAgent}
            handoff={HANDOFFS[activeAgentIdx]}
          />

          <button type="button" className="ov2-full-btn" onClick={() => onNavigate('agents')}>
            Open agent activity →
          </button>
        </aside>
      </div>

      {/* Row 3: Operational Analytics + Environmental Impact + Recent Activity */}
      <div className="ov2-bot-grid">
        {/* Power Consumption 24h */}
        <section className="ov2-dark-panel">
          <div className="ov2-panel-head">
            <div>
              <h2>Power consumption (24h)</h2>
              <p>Illustrative power demand · GPU utilization 78.4%</p>
            </div>
            <span className="ps-mini-badge">kW</span>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="ov-svg-chart" role="img" aria-label="24-hour power consumption chart">
            {[300, 350, 400, 450, 500].map((tick) => (
              <g key={tick}>
                <line x1={padL} y1={yOf(tick)} x2={w - padR} y2={yOf(tick)} stroke="rgba(255,255,255,0.06)" />
                <text x={padL - 8} y={yOf(tick) + 4} textAnchor="end" fill="#6b7280" fontSize="10" fontFamily="JetBrains Mono">
                  {tick}
                </text>
              </g>
            ))}
            <path d={areaPath} fill="rgba(34, 211, 238, 0.14)" />
            <path d={linePath} fill="none" stroke="#22d3ee" strokeWidth="2" />
            {hours.map((lbl, i) => (
              <text key={lbl} x={xOf(i)} y={h - 6} textAnchor="middle" fill="#6b7280" fontSize="10" fontFamily="JetBrains Mono">
                {lbl}
              </text>
            ))}
          </svg>
        </section>

        {/* Environmental Impact Comparison */}
        <section className="ov2-dark-panel">
          <div className="ov2-panel-head">
            <div>
              <h2>Environmental impact</h2>
              <p>Optimized scenario · equivalent workload</p>
            </div>
            <span className="ov2-savings-pill">22.5% lower</span>
          </div>

          <div className="ov2-compare">
            <div className="ov2-compare-row">
              <div className="ov2-compare-head">
                <span>Baseline carbon</span>
                <span className="mono">240 kg</span>
              </div>
              <div className="ov2-track"><div className="ov2-fill base" style={{ width: '100%' }} /></div>
            </div>
            <div className="ov2-compare-row">
              <div className="ov2-compare-head">
                <span>Optimized carbon</span>
                <span className="mono" style={{ color: '#4ade80' }}>186 kg</span>
              </div>
              <div className="ov2-track"><div className="ov2-fill opt" style={{ width: '77.5%' }} /></div>
            </div>
          </div>

          <p className="ov2-footnote">
            Illustrative comparison. Not connected to live facility telemetry.
          </p>
        </section>

        {/* Recent System Activity */}
        <section className="ov2-dark-panel">
          <div className="ov2-panel-head">
            <div>
              <h2>Recent system activity</h2>
              <p>Chronological decision feed</p>
            </div>
          </div>
          <div className="ov2-feed">
            {RECENT_ACTIVITY.map((item) => (
              <div key={item.id} className="ov2-feed-row">
                <div className={`ov2-feed-icon ${item.tone}`}>
                  {item.tone === 'ok' ? <CheckCircle2 size={14} /> : item.tone === 'warn' ? <AlertTriangle size={14} /> : <Activity size={14} />}
                </div>
                <div className="ov2-feed-body">
                  <div className="ov2-feed-top">
                    <span className="ov2-feed-source">{item.source}</span>
                    <span className="ov2-feed-time mono">{item.time}</span>
                  </div>
                  <div className="ov2-feed-msg">{item.msg}</div>
                </div>
                <span className={`ov2-feed-status ${item.tone}`}>{item.status}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
