import React, { useState } from 'react'
import { ArrowRight, CheckCircle2, Search } from 'lucide-react'
import AgentOrb from './AgentOrb.jsx'
import { AGENTS } from '../data/agents.js'
import {
  ACTIVE_NEGOTIATION,
  AGENT_MESSAGES,
  AGENT_RUNS,
  getAgentStats,
  getNodeLabel,
  getStatusCounts
} from '../data/agentOpsData.js'
import AgentNetworkGraph from './agents/AgentNetworkGraph.jsx'
import MessageInspector from './agents/MessageInspector.jsx'
import AgentWorkspaceShell from './agents/AgentWorkspaceShell.jsx'

export default function AgentsPage() {
  const [selectedAgentId, setSelectedAgentId] = useState(null)
  const [inspectedMsg, setInspectedMsg] = useState(null)
  const [historyFilter, setHistoryFilter] = useState('all')
  const [query, setQuery] = useState('')

  if (selectedAgentId) {
    const agent = AGENTS.find((a) => a.id === selectedAgentId)
    return (
      <>
        <AgentWorkspaceShell
          agent={agent}
          onBack={() => setSelectedAgentId(null)}
          onInspectMessage={setInspectedMsg}
        />
        <MessageInspector message={inspectedMsg} onClose={() => setInspectedMsg(null)} />
      </>
    )
  }

  const counts = getStatusCounts()
  const filteredRuns = AGENT_RUNS.filter((r) => {
    const matchAgent = historyFilter === 'all' || r.agent_id === historyFilter || r.status === historyFilter
    const q = query.trim().toLowerCase()
    const matchQ = !q || r.run_id.toLowerCase().includes(q) || r.correlation_id.toLowerCase().includes(q) || r.trigger.toLowerCase().includes(q)
    return matchAgent && matchQ
  })

  return (
    <div className="ag-wrap">
      {/* A. Agent Status Header (real computed runtime states) */}
      <div className="ov2-kpi-grid">
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Total agents</div><div className="ov2-kpi-value">{counts.total}</div><div className="ov2-kpi-meta">Specialist roles</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Running</div><div className="ov2-kpi-value is-ok">{counts.running}</div><div className="ov2-kpi-meta">Active tasks</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Waiting</div><div className="ov2-kpi-value" style={{ color: '#fbbf24' }}>{counts.waiting}</div><div className="ov2-kpi-meta">For input</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Idle</div><div className="ov2-kpi-value">{counts.idle}</div><div className="ov2-kpi-meta">Standby</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Completed runs</div><div className="ov2-kpi-value">{counts.completedRuns}</div><div className="ov2-kpi-meta">From run log</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Failed runs</div><div className="ov2-kpi-value" style={{ color: '#f43f5e' }}>{counts.failed}</div><div className="ov2-kpi-meta">Retried cleanly</div></div>
      </div>

      {/* B. Interactive Agent Network Visualization */}
      <section className="ps-card">
        <div className="ps-card-head">
          <div>
            <h2>Agent Communication Network</h2>
            <p>Click any agent node to highlight paths · click any line to open the Message Inspector</p>
          </div>
          <span className="ps-mini-badge">Engine &amp; Kernel are supporting components</span>
        </div>
        <AgentNetworkGraph onOpenWorkspace={setSelectedAgentId} onInspectMessage={setInspectedMsg} />
      </section>

      {/* C. Six Individual Agent Cards */}
      <section className="ps-card">
        <div className="ps-card-head">
          <div><h2>Six Specialist Agents</h2><p>Counts computed from actual run records</p></div>
        </div>
        <div className="ag-cards-3">
          {AGENTS.map((a) => {
            const st = getAgentStats(a.id)
            return (
              <div key={a.id} className="ag-card-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <AgentOrb agentId={a.id} size={52} showShadow />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 600 }}>{a.name}</h3>
                    <span className={`dt-status ${st.status === 'Failed' ? 'offline' : st.status === 'Running' || st.status === 'Completed' ? 'healthy' : 'warning'}`}>{st.status}</span>
                  </div>
                </div>
                <p style={{ fontSize: 12, color: '#9ca3af' }}>{st.currentTask}</p>
                <div className="ang-mini-stats">
                  <div><span>Sent</span><strong>{st.sent}</strong></div>
                  <div><span>Recv</span><strong>{st.received}</strong></div>
                  <div><span>Success</span><strong>{st.successRate}%</strong></div>
                </div>
                <button type="button" className="ps-btn-ghost" onClick={() => setSelectedAgentId(a.id)} style={{ width: '100%', justifyContent: 'center', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  Open workspace <ArrowRight size={13} />
                </button>
              </div>
            )
          })}
        </div>
      </section>

      {/* D & E. Live Communication Stream + Active Negotiation Lifecycle */}
      <div className="ag-two-col">
        <section className="ps-card">
          <div className="ps-card-head">
            <div><h2>Agent Communication Stream</h2><p>Click any message to inspect payload</p></div>
            <span className="ps-mini-badge">INC-001</span>
          </div>
          <div className="ag-list">
            {AGENT_MESSAGES.map((m) => (
              <button key={m.message_id} type="button" className="ag-row" onClick={() => setInspectedMsg(m)}>
                <div className="ag-row-main">
                  <strong>{getNodeLabel(m.sender)} → {getNodeLabel(m.receiver)}</strong>
                  <span>{m.summary}</span>
                </div>
                <span className="mono" style={{ fontSize: 11, color: '#6b7280' }}>{m.timestamp}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="ps-card">
          <div className="ps-card-head">
            <div><h2>Active Negotiation ({ACTIVE_NEGOTIATION.incident_id})</h2><p>End-to-end decision lifecycle</p></div>
            <span className="dt-status healthy">{ACTIVE_NEGOTIATION.governance_result}</span>
          </div>
          <div className="dt-specs">
            <div className="dt-spec-row"><span>Trigger</span><strong style={{ textAlign: 'right', maxWidth: 230 }}>{ACTIVE_NEGOTIATION.trigger}</strong></div>
            <div className="dt-spec-row"><span>Agents invoked</span><strong className="mono">{ACTIVE_NEGOTIATION.invoked_agents.length}/6</strong></div>
            <div className="dt-spec-row"><span>Selected plan</span><strong style={{ textAlign: 'right', maxWidth: 230 }}>{ACTIVE_NEGOTIATION.selected_plan}</strong></div>
            <div className="dt-spec-row"><span>Env label</span><strong className="mono" style={{ color: '#4ade80' }}>{ACTIVE_NEGOTIATION.env_label}</strong></div>
          </div>
          <div className="ag-callout" style={{ background: 'rgba(74,222,128,0.08)', borderColor: 'rgba(74,222,128,0.25)' }}>
            <CheckCircle2 size={16} color="#4ade80" />
            <span>{ACTIVE_NEGOTIATION.execution_result}</span>
          </div>
        </section>
      </div>

      {/* F. Searchable Execution History */}
      <section className="ps-card">
        <div className="ps-card-head">
          <div><h2>Agent Execution History</h2><p>Search by Run ID, Incident ID, or trigger</p></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <div className="ps-search">
              <Search size={13} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search INC-001, RUN-..."
                style={{ background: 'transparent', border: 'none', color: '#f3f4f6', outline: 'none', fontSize: 12, width: 150 }}
              />
            </div>
            <div className="dt-zone-chips">
              {['all', 'Running', 'Completed', 'Failed'].map((f) => (
                <button key={f} type="button" className={`dt-zone-chip ${historyFilter === f ? 'is-active' : ''}`} onClick={() => setHistoryFilter(f)}>
                  {f === 'all' ? 'All' : f}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="ag-table-wrap">
          <table className="ag-table">
            <thead><tr><th>Run ID</th><th>Agent</th><th>Incident</th><th>Trigger</th><th>Duration</th><th>Status</th></tr></thead>
            <tbody>
              {filteredRuns.map((r) => (
                <tr key={r.run_id}>
                  <td className="mono">{r.run_id}</td>
                  <td>{getNodeLabel(r.agent_id)}</td>
                  <td className="mono">{r.correlation_id}</td>
                  <td>{r.trigger}</td>
                  <td className="mono">{r.duration}</td>
                  <td><span className={`dt-status ${r.status === 'Failed' ? 'offline' : r.status === 'Completed' || r.status === 'Running' ? 'healthy' : 'warning'}`}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <MessageInspector message={inspectedMsg} onClose={() => setInspectedMsg(null)} />
    </div>
  )
}
