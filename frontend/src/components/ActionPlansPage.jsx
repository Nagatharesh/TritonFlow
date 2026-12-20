import React, { useState } from 'react'
import { CheckCircle2, Search, ShieldCheck, XCircle, Clock, Send } from 'lucide-react'
import AgentOrb from './AgentOrb.jsx'
import { AGENTS } from '../data/agents.js'
import {
  COMPARISON_MATRIX,
  DECISION_RECORDS,
  POLICY_CHECKS,
  STRATEGIES,
  getDecisionCounts
} from '../data/decisionsData.js'

const FILTERS = ['All', 'Approved', 'Rejected', 'Pending', 'Executed', 'Blocked']

export default function ActionPlansPage({ onSelectAgent }) {
  const [records, setRecords] = useState(DECISION_RECORDS)
  const [activeId, setActiveId] = useState('DEC-001')
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')

  const counts = getDecisionCounts(records)
  const active = records.find((r) => r.id === activeId) || records[0]

  const filtered = records.filter((r) => {
    const matchStatus = filter === 'All' || r.status === filter
    const q = query.trim().toLowerCase()
    const matchQ = !q || r.id.toLowerCase().includes(q) || r.incident.toLowerCase().includes(q) || r.plan.toLowerCase().includes(q)
    return matchStatus && matchQ
  })

  const isDispatched = active.status === 'Executed'

  const handleDispatch = () => {
    setRecords((prev) =>
      prev.map((r) =>
        r.id === active.id
          ? { ...r, status: 'Executed', execution: 'Dispatched · Read-back confirmed (38.4 MW)' }
          : r
      )
    )
  }

  const pipeline = [
    { step: '1', name: 'Agent proposals collected', desc: 'Gather recommendations and evidence.', state: 'Completed', tone: 'healthy' },
    { step: '2', name: 'Resource Negotiation Engine', desc: 'Compare plans and resolve conflicts.', state: 'Completed', tone: 'healthy' },
    { step: '3', name: 'Governance Kernel', desc: 'Check limits, policies, and authorization.', state: active.status === 'Blocked' ? 'Blocked' : 'Completed', tone: active.status === 'Blocked' ? 'offline' : 'healthy' },
    { step: '4', name: 'Execution Gateway', desc: 'Dispatch only authorized actions.', state: isDispatched ? 'Completed' : active.status === 'Approved' ? 'Ready' : 'Waiting', tone: isDispatched ? 'healthy' : active.status === 'Approved' ? 'warning' : '' },
    { step: '5', name: 'Infrastructure verification', desc: 'Confirm actual site result vs forecast.', state: isDispatched ? 'Verified' : 'Waiting', tone: isDispatched ? 'healthy' : '' }
  ]

  return (
    <div className="ag-wrap">
      {/* A. Decision Overview KPIs */}
      <div className="dec-sim-strip">
        <span className="ov2-sim-badge">SIMULATION MODE</span>
        <span>Illustrative action plans and governance records. Not connected to live hardware dispatch.</span>
      </div>

      <div className="ov2-kpi-grid">
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Total plans</div><div className="ov2-kpi-value">{counts.total}</div><div className="ov2-kpi-meta">Recorded</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Approved</div><div className="ov2-kpi-value is-ok">{counts.approved}</div><div className="ov2-kpi-meta">Authorized</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Rejected</div><div className="ov2-kpi-value" style={{ color: '#f43f5e' }}>{counts.rejected}</div><div className="ov2-kpi-meta">Options declined</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Pending review</div><div className="ov2-kpi-value" style={{ color: '#fbbf24' }}>{counts.pending}</div><div className="ov2-kpi-meta">Awaiting checks</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Executed</div><div className="ov2-kpi-value" style={{ color: '#22d3ee' }}>{counts.executed}</div><div className="ov2-kpi-meta">Read-back ok</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Blocked</div><div className="ov2-kpi-value" style={{ color: '#f43f5e' }}>{counts.blocked}</div><div className="ov2-kpi-meta">By governance</div></div>
      </div>

      {/* B. Active Decision Workspace */}
      <section className="ps-card">
        <div className="ps-card-head">
          <div>
            <h2>{active.id} · {active.title}</h2>
            <p>{active.description}</p>
          </div>
          <span className={`dt-status ${active.status === 'Approved' || active.status === 'Executed' ? 'healthy' : active.status === 'Pending' ? 'warning' : 'offline'}`}>
            {active.status}
          </span>
        </div>

        <div className="dec-metrics-strip">
          <div><span>Observed temperature</span><strong className="mono">{active.observedTemp}</strong></div>
          <div><span>Affected component</span><strong className="mono">{active.component}</strong></div>
          <div><span>Authorization</span><strong className="mono">{active.status === 'Blocked' ? 'Denied' : active.status === 'Pending' ? 'Pending' : 'Authorized'}</strong></div>
          <div><span>Execution state</span><strong className="mono" style={{ color: isDispatched ? '#4ade80' : '#fbbf24' }}>{active.execution}</strong></div>
        </div>

        <div className="dt-list-label" style={{ marginTop: 14, marginBottom: 8 }}>
          Agents contributing to {active.id} ({active.contributors.length})
        </div>
        <div className="dec-contrib-grid">
          {active.contributors.map((c) => {
            const agent = AGENTS.find((a) => a.id === c.id)
            if (!agent) return null
            return (
              <button
                key={c.id}
                type="button"
                className="ps-activity-row"
                onClick={() => onSelectAgent && onSelectAgent(agent)}
              >
                <AgentOrb agentId={agent.id} size={34} />
                <div className="ps-activity-meta">
                  <span className="ps-activity-name">{agent.name}</span>
                  <span className="ps-activity-sub">{c.note}</span>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* C. Proposal Comparison (Options A / B / C + Matrix) */}
      <section className="ps-card">
        <div className="ps-card-head">
          <div>
            <h2>Proposal Comparison</h2>
            <p>Why one strategy was selected over rejected alternatives</p>
          </div>
          <span className="ps-mini-badge">Equivalent workload</span>
        </div>

        <div className="dec-opt-grid">
          {STRATEGIES.map((s) => (
            <div key={s.id} className={`dec-opt-card ${s.badge === 'Recommended' ? 'is-winner' : ''}`}>
              <div className="ag-prop-top">
                <strong>{s.name}</strong>
                <span className={`dt-status ${s.tone}`}>{s.badge}</span>
              </div>
              <div className="dec-opt-points">
                <div><span>Thermal:</span> {s.thermal}</div>
                <div><span>Environment:</span> {s.environmental}</div>
                <div><span>Compute:</span> {s.compute}</div>
              </div>
              <p className="dec-opt-reason">{s.reason}</p>
            </div>
          ))}
        </div>

        <div className="ag-table-wrap" style={{ marginTop: 16 }}>
          <table className="ag-table">
            <thead>
              <tr><th>Metric</th><th>Option A (Wet)</th><th>Option B (Dry)</th><th>Option C (Hybrid)</th></tr>
            </thead>
            <tbody>
              {COMPARISON_MATRIX.map((row) => (
                <tr key={row.metric}>
                  <td><strong>{row.metric}</strong></td>
                  <td className="mono">{row.a}</td>
                  <td className="mono">{row.b}</td>
                  <td className="mono" style={{ color: '#4ade80' }}>{row.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* D & E. Governance Pipeline + Final Decision Report */}
      <div className="ag-two-col">
        <section className="ps-card">
          <div className="ps-card-head">
            <div>
              <h2>Negotiation & Governance Pipeline</h2>
              <p>Approval and execution are tracked separately</p>
            </div>
          </div>

          <div className="ag-list">
            {pipeline.map((p) => (
              <div key={p.step} className={`ag-row ${p.tone === 'healthy' ? 'is-selected' : ''}`}>
                {p.tone === 'healthy' ? <CheckCircle2 size={15} color="#4ade80" /> : p.tone === 'offline' ? <XCircle size={15} color="#f43f5e" /> : <Clock size={15} color="#fbbf24" />}
                <div className="ag-row-main">
                  <strong>{p.step}. {p.name}</strong>
                  <span>{p.desc}</span>
                </div>
                <span className={`dt-status ${p.tone}`}>{p.state}</span>
              </div>
            ))}
          </div>

          <div className="dt-list-label" style={{ marginTop: 14, marginBottom: 6 }}>Governance policy checks</div>
          <div className="ag-list">
            {POLICY_CHECKS.map((pc) => (
              <div key={pc.name} className="dec-check-row">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <ShieldCheck size={14} color="#4ade80" /> {pc.name}
                </span>
                <span className="mono" style={{ color: '#4ade80', fontSize: 11 }}>{pc.result} · {pc.detail}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Final Decision Report (THE FINAL OUTPUT) */}
        <section className="ps-card dec-report">
          <div className="ps-card-head">
            <div>
              <h2>Final Action Plan Output</h2>
              <p>{active.id} · Selected recommendation</p>
            </div>
            <span className={`dt-status ${active.status === 'Approved' || active.status === 'Executed' ? 'healthy' : active.status === 'Pending' ? 'warning' : 'offline'}`}>
              {active.status}
            </span>
          </div>

          <div className="dec-winner-box">
            <small>Selected strategy</small>
            <h3>{active.plan}</h3>
            <p>{active.reason}</p>
          </div>

          <div className="dt-specs">
            <div className="dt-spec-row"><span>Action Plan ID</span><strong className="mono">{active.id}</strong></div>
            <div className="dt-spec-row"><span>Trigger</span><strong>{active.incident}</strong></div>
            <div className="dt-spec-row"><span>Contributors</span><strong className="mono">{active.contributors.length} agents</strong></div>
            <div className="dt-spec-row"><span>Evaluator</span><strong>{active.evaluator}</strong></div>
            <div className="dt-spec-row"><span>Approval</span><strong className="mono" style={{ color: '#4ade80' }}>{active.status === 'Blocked' ? 'Denied' : active.status === 'Pending' ? 'Pending' : 'Authorized'}</strong></div>
            <div className="dt-spec-row"><span>Execution</span><strong className="mono" style={{ color: isDispatched ? '#4ade80' : '#fbbf24' }}>{active.execution}</strong></div>
            <div className="dt-spec-row"><span>Timestamp</span><strong className="mono">{active.timestamp}</strong></div>
          </div>

          {active.status === 'Approved' && (
            <button
              type="button"
              className="ps-btn-primary"
              onClick={handleDispatch}
              style={{ width: '100%', justifyContent: 'center', display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 8 }}
            >
              <Send size={14} /> Simulate Dispatch to Gateway
            </button>
          )}
        </section>
      </div>

      {/* F. Searchable Decision History */}
      <section className="ps-card">
        <div className="ps-card-head">
          <div>
            <h2>Action Plan History</h2>
            <p>Click any row to load its full report above</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <div className="ps-search">
              <Search size={13} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search DEC-001, plan..."
                style={{ background: 'transparent', border: 'none', color: '#f3f4f6', outline: 'none', fontSize: 12, width: 150 }}
              />
            </div>
            <div className="dt-zone-chips">
              {FILTERS.map((f) => (
                <button key={f} type="button" className={`dt-zone-chip ${filter === f ? 'is-active' : ''}`} onClick={() => setFilter(f)}>
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="ag-table-wrap">
          <table className="ag-table">
            <thead><tr><th>Plan ID</th><th>Incident</th><th>Selected plan</th><th>Status</th><th>Execution</th></tr></thead>
            <tbody>
              {filtered.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => setActiveId(r.id)}
                  style={{ cursor: 'pointer', background: r.id === activeId ? 'rgba(34,211,238,0.06)' : 'transparent' }}
                >
                  <td className="mono">{r.id}</td>
                  <td>{r.incident}</td>
                  <td><strong>{r.plan}</strong></td>
                  <td><span className={`dt-status ${r.status === 'Approved' || r.status === 'Executed' ? 'healthy' : r.status === 'Pending' ? 'warning' : 'offline'}`}>{r.status}</span></td>
                  <td className="mono" style={{ color: '#9ca3af', fontSize: 12 }}>{r.execution}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
