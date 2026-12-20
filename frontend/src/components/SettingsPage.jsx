import React, { useState } from 'react'
import { RotateCcw, Save, Lock } from 'lucide-react'
import AgentOrb from './AgentOrb.jsx'
import { AGENTS } from '../data/agents.js'

const STORAGE_KEY = 'tritonflow_settings_v1'

const DEFAULT_SETTINGS = {
  general: {
    platformName: 'TritonFlow',
    environment: 'Development',
    facilityName: 'Site-IN01 · AI Campus Hall A',
    timezone: 'Asia/Kolkata (IST)',
    dateFormat: 'DD MMM YYYY · HH:mm',
    language: 'English',
    defaultPage: 'Overview'
  },
  agents: AGENTS.reduce((acc, a, i) => {
    acc[a.id] = {
      enabled: true,
      priority: i < 2 ? 'High' : 'Medium',
      timeoutSec: 30,
      retries: 2,
      maxConcurrent: 3,
      mode: 'Proposals Only'
    }
    return acc
  }, {}),
  ai: {
    provider: 'Deterministic / Hybrid',
    model: 'triton-policy-v1',
    endpoint: 'http://localhost:8000/v1',
    apiKey: 'sk-••••••••••••••••••••',
    temperature: 0.2,
    timeoutSec: 20,
    retries: 2
  },
  twin: {
    racks: 18,
    coolingUnits: 8,
    refreshSec: 5,
    detail: 'High',
    dataSource: 'Simulated telemetry'
  },
  sim: {
    durationMin: 15,
    speed: '1x',
    defaultScenario: 'Cooling System Failure',
    gpuUtil: 88,
    gpuTemp: 88,
    coolingCap: 60,
    seed: '4207',
    autoSaveTrace: true
  },
  alerts: {
    agentFailure: true,
    thermalWarning: true,
    powerExceeded: true,
    policyViolation: true,
    decisionOutcome: true,
    simCompleted: false,
    infraFailure: true
  }
}

const NAV = [
  { id: 'agents', label: 'Agent Configuration' },
  { id: 'ai', label: 'AI & Intelligence' },
  { id: 'twin', label: 'Digital Twin' },
  { id: 'sim', label: 'Simulation' },
  { id: 'alerts', label: 'Notifications & Alerts' }
]

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_SETTINGS
}

export default function SettingsPage() {
  const [section, setSection] = useState('agents')
  const [cfg, setCfg] = useState(loadInitial)
  const [dirty, setDirty] = useState(false)
  const [savedAt, setSavedAt] = useState('20 Dec · 19:50 IST')
  const [selectedAgentId, setSelectedAgentId] = useState(AGENTS[0].id)

  const update = (pathFn) => {
    setCfg((prev) => pathFn(structuredClone(prev)))
    setDirty(true)
  }

  const handleSave = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg)) } catch { /* ignore */ }
    setDirty(false)
    setSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' IST')
  }

  const handleReset = () => {
    setCfg(DEFAULT_SETTINGS)
    setDirty(true)
  }

  const activeAgentsCount = Object.values(cfg.agents).filter((a) => a.enabled).length
  const enabledAlertsCount = Object.values(cfg.alerts).filter(Boolean).length
  const selAgent = AGENTS.find((a) => a.id === selectedAgentId) || AGENTS[0]
  const selAgentCfg = cfg.agents[selectedAgentId]

  return (
    <div className="ag-wrap">
      {/* Header & Actions */}
      <div className="ps-card set-top">
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 600 }}>Configure and manage your TritonFlow environment</h2>
          <p style={{ fontSize: 12, color: '#8b8f98', marginTop: 2 }}>
            Settings control how the platform operates. <strong>Policies</strong> define what agents are allowed to do. · Last updated: <span className="mono">{savedAt}</span>
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="ps-btn-ghost" onClick={handleReset} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <RotateCcw size={13} /> Reset to Defaults
          </button>
          <button type="button" className="ps-btn-primary" onClick={handleSave} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Save size={13} /> Save Changes
          </button>
        </div>
      </div>

      {/* Overview KPIs */}
      <div className="ov2-kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="ov2-kpi-card">
          <div className="ov2-kpi-label">Configuration status</div>
          <div className={`ov2-kpi-value ${dirty ? '' : 'is-ok'}`} style={dirty ? { color: '#fbbf24' } : {}}>
            {dirty ? 'Unsaved' : 'Saved'}
          </div>
          <div className="ov2-kpi-meta">{dirty ? 'Changes pending' : 'Stored locally'}</div>
        </div>
        <div className="ov2-kpi-card">
          <div className="ov2-kpi-label">Active agents</div>
          <div className="ov2-kpi-value">{activeAgentsCount}/6</div>
          <div className="ov2-kpi-meta">Enabled for tasks</div>
        </div>
        <div className="ov2-kpi-card">
          <div className="ov2-kpi-label">Integrations</div>
          <div className="ov2-kpi-value">0</div>
          <div className="ov2-kpi-meta">No external hooks yet</div>
        </div>
        <div className="ov2-kpi-card">
          <div className="ov2-kpi-label">Notifications</div>
          <div className="ov2-kpi-value">{enabledAlertsCount}</div>
          <div className="ov2-kpi-meta">In-app events active</div>
        </div>
      </div>

      {/* Left Nav + Right Panel */}
      <div className="set-layout">
        <aside className="ps-card set-nav">
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              className={`set-nav-btn ${section === n.id ? 'is-active' : ''}`}
              onClick={() => setSection(n.id)}
            >
              <span>{n.label}</span>
            </button>
          ))}
        </aside>

        <section className="ps-card set-panel">

          {section === 'agents' && (
            <>
              <div className="ps-card-head"><div><h2>Agent Configuration</h2><p>Disabling an agent prevents new tasks without terminating active runs</p></div></div>
              <div className="set-agent-split">
                <div className="ag-list">
                  {AGENTS.map((a) => {
                    const ac = cfg.agents[a.id]
                    return (
                      <button
                        key={a.id}
                        type="button"
                        className={`ag-row ${selectedAgentId === a.id ? 'is-selected' : ''}`}
                        onClick={() => setSelectedAgentId(a.id)}
                      >
                        <AgentOrb agentId={a.id} size={34} />
                        <div className="ag-row-main"><strong>{a.name}</strong><span className="mono">{ac.priority} · {ac.timeoutSec}s timeout</span></div>
                        <span className={`dt-status ${ac.enabled ? 'healthy' : 'offline'}`}>{ac.enabled ? 'Enabled' : 'Disabled'}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="set-subcard">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                    <AgentOrb agentId={selAgent.id} size={40} />
                    <div><strong>{selAgent.name}</strong><div className="mono" style={{ fontSize: 11, color: '#8b8f98' }}>{selAgentCfg.mode}</div></div>
                  </div>
                  <div className="set-form-grid" style={{ gridTemplateColumns: '1fr' }}>
                    <label className="set-toggle">
                      <span>Agent enabled</span>
                      <input type="checkbox" checked={selAgentCfg.enabled} onChange={(e) => update((d) => { d.agents[selAgent.id].enabled = e.target.checked; return d })} />
                    </label>
                    <label><span>Execution priority</span>
                      <select value={selAgentCfg.priority} onChange={(e) => update((d) => { d.agents[selAgent.id].priority = e.target.value; return d })}>
                        <option>High</option><option>Medium</option><option>Low</option>
                      </select>
                    </label>
                    <label><span>Task timeout (seconds)</span><input type="number" min="5" max="120" value={selAgentCfg.timeoutSec} onChange={(e) => update((d) => { d.agents[selAgent.id].timeoutSec = Number(e.target.value); return d })} /></label>
                    <label><span>Retry limit</span><input type="number" min="0" max="5" value={selAgentCfg.retries} onChange={(e) => update((d) => { d.agents[selAgent.id].retries = Number(e.target.value); return d })} /></label>
                    <label><span>Max concurrent tasks</span><input type="number" min="1" max="10" value={selAgentCfg.maxConcurrent} onChange={(e) => update((d) => { d.agents[selAgent.id].maxConcurrent = Number(e.target.value); return d })} /></label>
                  </div>
                </div>
              </div>
            </>
          )}

          {section === 'ai' && (
            <>
              <div className="ps-card-head"><div><h2>AI &amp; Intelligence Settings</h2><p>API keys are masked and never exposed in logs</p></div><span className="dt-status healthy">Healthy</span></div>
              <div className="set-form-grid">
                <label><span>AI provider</span>
                  <select value={cfg.ai.provider} onChange={(e) => update((d) => { d.ai.provider = e.target.value; return d })}>
                    <option>Deterministic / Hybrid</option><option>Local FastAPI Engine</option><option>External LLM Gateway</option>
                  </select>
                </label>
                <label><span>Model selection</span><input value={cfg.ai.model} onChange={(e) => update((d) => { d.ai.model = e.target.value; return d })} /></label>
                <label><span>Model endpoint</span><input value={cfg.ai.endpoint} onChange={(e) => update((d) => { d.ai.endpoint = e.target.value; return d })} /></label>
                <label><span>API key (masked)</span><input type="password" value={cfg.ai.apiKey} onChange={(e) => update((d) => { d.ai.apiKey = e.target.value; return d })} /></label>
                <label><span>Request timeout (s)</span><input type="number" value={cfg.ai.timeoutSec} onChange={(e) => update((d) => { d.ai.timeoutSec = Number(e.target.value); return d })} /></label>
                <label><span>Max retry attempts</span><input type="number" value={cfg.ai.retries} onChange={(e) => update((d) => { d.ai.retries = Number(e.target.value); return d })} /></label>
              </div>
              <div className="pol-lock-note"><Lock size={13} /> Secrets are stored server-side via environment variables in production.</div>
            </>
          )}

          {section === 'twin' && (
            <>
              <div className="ps-card-head"><div><h2>Digital Twin Settings</h2><p>Never present simulated telemetry as real hardware data</p></div></div>
              <div className="set-form-grid">
                <label><span>Telemetry data source</span>
                  <select value={cfg.twin.dataSource} onChange={(e) => update((d) => { d.twin.dataSource = e.target.value; return d })}>
                    <option>Simulated telemetry</option><option>Real connected telemetry</option><option>Historical telemetry</option>
                  </select>
                </label>
                <label><span>Visualization detail</span>
                  <select value={cfg.twin.detail} onChange={(e) => update((d) => { d.twin.detail = e.target.value; return d })}>
                    <option>High</option><option>Balanced</option><option>Performance</option>
                  </select>
                </label>
                <label><span>Server racks modeled</span><input type="number" value={cfg.twin.racks} onChange={(e) => update((d) => { d.twin.racks = Number(e.target.value); return d })} /></label>
                <label><span>Cooling units modeled</span><input type="number" value={cfg.twin.coolingUnits} onChange={(e) => update((d) => { d.twin.coolingUnits = Number(e.target.value); return d })} /></label>
                <label><span>Refresh interval (s)</span><input type="number" value={cfg.twin.refreshSec} onChange={(e) => update((d) => { d.twin.refreshSec = Number(e.target.value); return d })} /></label>
              </div>
            </>
          )}

          {section === 'sim' && (
            <>
              <div className="ps-card-head"><div><h2>Simulation Settings</h2><p>Defaults for new virtual experiments</p></div></div>
              <div className="set-form-grid">
                <label><span>Default scenario</span>
                  <select value={cfg.sim.defaultScenario} onChange={(e) => update((d) => { d.sim.defaultScenario = e.target.value; return d })}>
                    <option>Cooling System Failure</option><option>Workload Surge</option><option>Power Constraint</option>
                  </select>
                </label>
                <label><span>Default duration (min)</span><input type="number" value={cfg.sim.durationMin} onChange={(e) => update((d) => { d.sim.durationMin = Number(e.target.value); return d })} /></label>
                <label><span>Simulation speed</span>
                  <select value={cfg.sim.speed} onChange={(e) => update((d) => { d.sim.speed = e.target.value; return d })}>
                    <option>1x</option><option>2x</option><option>5x</option>
                  </select>
                </label>
                <label><span>Reproducibility seed</span><input value={cfg.sim.seed} onChange={(e) => update((d) => { d.sim.seed = e.target.value; return d })} /></label>
                <label className="set-toggle">
                  <span>Auto-save execution traces</span>
                  <input type="checkbox" checked={cfg.sim.autoSaveTrace} onChange={(e) => update((d) => { d.sim.autoSaveTrace = e.target.checked; return d })} />
                </label>
              </div>
            </>
          )}

          {section === 'alerts' && (
            <>
              <div className="ps-card-head"><div><h2>Notifications &amp; Alerts</h2><p>In-app channel active · Email &amp; Webhook not connected yet</p></div></div>
              <div className="ag-list">
                {[
                  ['agentFailure', 'Agent failure'],
                  ['thermalWarning', 'Thermal warning'],
                  ['powerExceeded', 'Power threshold exceeded'],
                  ['policyViolation', 'Policy violation'],
                  ['decisionOutcome', 'Action plan approved / rejected'],
                  ['simCompleted', 'Simulation completed'],
                  ['infraFailure', 'Infrastructure failure']
                ].map(([key, label]) => (
                  <label key={key} className="ag-row" style={{ justifyContent: 'space-between' }}>
                    <span>{label}</span>
                    <input type="checkbox" checked={cfg.alerts[key]} onChange={(e) => update((d) => { d.alerts[key] = e.target.checked; return d })} />
                  </label>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  )
}
