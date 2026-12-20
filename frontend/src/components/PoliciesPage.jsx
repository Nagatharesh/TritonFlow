import React, { useState } from 'react'
import { CheckCircle2, AlertTriangle, XCircle, Search, ShieldCheck, ArrowRight, Lock } from 'lucide-react'
import AgentOrb from './AgentOrb.jsx'
import { AGENTS } from '../data/agents.js'
import {
  CHANGE_HISTORY,
  POLICIES,
  POLICY_CATEGORIES,
  VIOLATIONS
} from '../data/policiesData.js'

export default function PoliciesPage({ onSelectAgent }) {
  const [catFilter, setCatFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState('POL-001')
  const [selectedViolation, setSelectedViolation] = useState(VIOLATIONS[0])

  const selected = POLICIES.find((p) => p.id === selectedId) || POLICIES[0]

  const filteredPolicies = POLICIES.filter((p) => {
    const matchCat = catFilter === 'All' || p.category === catFilter
    const q = query.trim().toLowerCase()
    const matchQ = !q || p.id.toLowerCase().includes(q) || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    return matchCat && matchQ
  })

  const activeCount = POLICIES.filter((p) => p.status === 'Active').length
  const reviewCount = POLICIES.filter((p) => p.status === 'Review').length

  return (
    <div className="ag-wrap">
      <div className="dec-sim-strip">
        <span className="ov2-sim-badge">SIMULATION MODE</span>
        <span>Policies define the rules. The Governance Kernel enforces them. Illustrative records only.</span>
      </div>

      {/* 01. Policy Overview KPIs */}
      <div className="ov2-kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Total policies</div><div className="ov2-kpi-value">{POLICIES.length}</div><div className="ov2-kpi-meta">Across 6 categories</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Active policies</div><div className="ov2-kpi-value is-ok">{activeCount}</div><div className="ov2-kpi-meta">Enforced by kernel</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Under review</div><div className="ov2-kpi-value" style={{ color: '#fbbf24' }}>{reviewCount}</div><div className="ov2-kpi-meta">Awaiting approval</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Violations / Warnings</div><div className="ov2-kpi-value" style={{ color: '#f43f5e' }}>{VIOLATIONS.length}</div><div className="ov2-kpi-meta">Logged events</div></div>
      </div>

      {/* 02. Six Policy Categories */}
      <section className="ps-card">
        <div className="ps-card-head">
          <div><h2>Policy Categories</h2><p>Click a category to filter the Policy Registry below</p></div>
          {catFilter !== 'All' && (
            <button type="button" className="dt-zone-chip is-active" onClick={() => setCatFilter('All')}>Show all</button>
          )}
        </div>
        <div className="pol-cat-grid">
          {POLICY_CATEGORIES.map((c) => {
            const active = catFilter === c.id
            return (
              <button
                key={c.id}
                type="button"
                className={`pol-cat-card ${active ? 'is-active' : ''}`}
                onClick={() => setCatFilter(active ? 'All' : c.id)}
              >
                <span className="mono pol-cat-num">{c.num}</span>
                <strong>{c.name}</strong>
                <p>{c.desc}</p>
              </button>
            )
          })}
        </div>
      </section>

      {/* 03 & 04. Policy Registry + Individual Policy Details */}
      <div className="ag-two-col">
        <section className="ps-card">
          <div className="ps-card-head">
            <div><h2>Policy Registry</h2><p>Click any policy to inspect its thresholds and rules</p></div>
            <div className="ps-search">
              <Search size={13} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search POL-001..."
                style={{ background: 'transparent', border: 'none', color: '#f3f4f6', outline: 'none', fontSize: 12, width: 130 }}
              />
            </div>
          </div>

          <div className="ag-table-wrap">
            <table className="ag-table">
              <thead><tr><th>Policy ID</th><th>Policy</th><th>Category</th><th>Status</th></tr></thead>
              <tbody>
                {filteredPolicies.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => setSelectedId(p.id)}
                    style={{ cursor: 'pointer', background: p.id === selectedId ? 'rgba(34,211,238,0.06)' : 'transparent' }}
                  >
                    <td className="mono">{p.id}</td>
                    <td><strong>{p.shortName}</strong></td>
                    <td style={{ color: '#9ca3af' }}>{p.category}</td>
                    <td><span className={`dt-status ${p.status === 'Active' ? 'healthy' : 'warning'}`}>{p.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Individual Policy Details */}
        <aside className="ps-card">
          <div className="ps-card-head">
            <div>
              <h2>{selected.id} · {selected.name}</h2>
              <p>Category: {selected.category} · Severity: {selected.severity}</p>
            </div>
            <span className={`dt-status ${selected.status === 'Active' ? 'healthy' : 'warning'}`}>{selected.status}</span>
          </div>

          <div className="dt-specs">
            {selected.params.map((pm) => (
              <div key={pm.label} className="dt-spec-row">
                <span>{pm.label}</span>
                <strong className="mono">{pm.value}</strong>
              </div>
            ))}
          </div>

          <div className="dt-list-label" style={{ marginTop: 12, marginBottom: 6 }}>Enforcement behaviour</div>
          <ul className="pol-rules">
            {selected.enforcement.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>

          <div className="dt-list-label" style={{ marginTop: 12, marginBottom: 6 }}>Applicable agents</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {selected.agents.map((id) => {
              const a = AGENTS.find((x) => x.id === id)
              if (!a) return null
              return (
                <button
                  key={id}
                  type="button"
                  className="pol-agent-chip"
                  onClick={() => onSelectAgent && onSelectAgent(a)}
                >
                  <AgentOrb agentId={id} size={22} />
                  <span>{a.name.split(' ')[0]}</span>
                </button>
              )
            })}
          </div>

          <div className="pol-lock-note">
            <Lock size={13} /> Agents cannot silently rewrite governing policies. Edits require authorization and audit logging.
          </div>
        </aside>
      </div>

      {/* 05. Policy Evaluation Engine */}
      <section className="ps-card">
        <div className="ps-card-head">
          <div><h2>Policy Evaluation Engine</h2><p>How the Governance Kernel evaluates every proposed action</p></div>
          <span className="ps-mini-badge">Deterministic</span>
        </div>
        <div className="pol-flow">
          <div className="pol-flow-box">
            <strong>Agent proposes an action</strong>
            <span>Example: Move workloads from Rack A1</span>
          </div>
          <ArrowRight size={16} color="#64748b" />
          <div className="pol-flow-box is-kernel">
            <strong><ShieldCheck size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Governance Kernel</strong>
            <span>Loads applicable policies &amp; checks limits</span>
          </div>
          <ArrowRight size={16} color="#64748b" />
          <div className="pol-outcomes">
            <span className="dt-status healthy"><CheckCircle2 size={12} /> Pass · Authorize</span>
            <span className="dt-status warning"><AlertTriangle size={12} /> Review · Approval</span>
            <span className="dt-status offline"><XCircle size={12} /> Block · Reject</span>
          </div>
        </div>
      </section>

      {/* 06. Violation Monitoring */}
      <div className="ag-two-col">
        <section className="ps-card">
          <div className="ps-card-head"><div><h2>Violation Monitoring</h2><p>Click an event to view evaluation evidence</p></div></div>
          <div className="ag-table-wrap">
            <table className="ag-table">
              <thead><tr><th>Event</th><th>Policy</th><th>Severity</th><th>Result</th></tr></thead>
              <tbody>
                {VIOLATIONS.map((v) => (
                  <tr
                    key={v.id}
                    onClick={() => setSelectedViolation(v)}
                    style={{ cursor: 'pointer', background: selectedViolation.id === v.id ? 'rgba(244,63,94,0.06)' : 'transparent' }}
                  >
                    <td><strong>{v.event}</strong></td>
                    <td className="mono">{v.policy}</td>
                    <td>{v.severity}</td>
                    <td><span className={`dt-status ${v.result === 'Review' ? 'warning' : 'offline'}`}>{v.result}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="ps-card">
          <div className="ps-card-head">
            <div><h2>{selectedViolation.id} · Evaluation Record</h2><p>{selectedViolation.time} IST · Decision {selectedViolation.decision}</p></div>
            <span className={`dt-status ${selectedViolation.result === 'Review' ? 'warning' : 'offline'}`}>{selectedViolation.result}</span>
          </div>
          <div className="dt-specs">
            <div className="dt-spec-row"><span>Policy checked</span><strong className="mono">{selectedViolation.policy}</strong></div>
            <div className="dt-spec-row"><span>Observed input</span><strong className="mono">{selectedViolation.input}</strong></div>
            <div className="dt-spec-row"><span>Severity</span><strong>{selectedViolation.severity}</strong></div>
          </div>
          <p className="ag-body-copy">{selectedViolation.reason}</p>
        </aside>
      </div>

      {/* 07. Policy Change History */}
      <section className="ps-card">
        <div className="ps-card-head"><div><h2>Policy Change History</h2><p>Auditable modifications and approval authorities</p></div></div>
        <div className="ag-table-wrap">
          <table className="ag-table">
            <thead><tr><th>Policy</th><th>Change</th><th>Changed by</th><th>Authority</th><th>Timestamp</th><th>Status</th></tr></thead>
            <tbody>
              {CHANGE_HISTORY.map((c) => (
                <tr key={c.id}>
                  <td className="mono">{c.policy}</td>
                  <td><strong>{c.change}</strong></td>
                  <td>{c.by}</td>
                  <td style={{ color: '#9ca3af' }}>{c.authority}</td>
                  <td className="mono" style={{ fontSize: 12 }}>{c.time}</td>
                  <td><span className={`dt-status ${c.status === 'Pending' ? 'warning' : 'healthy'}`}>{c.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
