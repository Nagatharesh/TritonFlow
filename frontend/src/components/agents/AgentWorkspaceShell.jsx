import React, { useState } from 'react'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import AgentOrb from '../AgentOrb.jsx'
import {
  AGENT_MESSAGES,
  AGENT_RUNS,
  EXECUTION_STEPS_TEMPLATE,
  PROPOSALS,
  getAgentStats,
  getNodeLabel
} from '../../data/agentOpsData.js'
import {
  MonitoringView,
  ForecastsView,
  WorkloadsView,
  CoolingPowerView,
  SustainabilityView,
  RecoveryView
} from './AgentWorkspaces.jsx'

const TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'execution', label: 'Execution' },
  { id: 'io', label: 'Inputs & Outputs' },
  { id: 'comms', label: 'Communications' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'performance', label: 'Performance' },
  { id: 'history', label: 'History' }
]

export default function AgentWorkspaceShell({ agent, onBack, onInspectMessage }) {
  const [tab, setTab] = useState('dashboard')
  const stats = getAgentStats(agent.id)
  const myRuns = AGENT_RUNS.filter((r) => r.agent_id === agent.id)
  const myMsgs = AGENT_MESSAGES.filter((m) => m.sender === agent.id || m.receiver === agent.id)
  const myProps = PROPOSALS.filter((p) => p.agent_id === agent.id)

  const renderDashboard = () => {
    switch (agent.id) {
      case 'observer': return <MonitoringView />
      case 'predictive': return <ForecastsView />
      case 'compute': return <WorkloadsView />
      case 'thermal': return <CoolingPowerView />
      case 'environmental': return <SustainabilityView />
      default: return <RecoveryView />
    }
  }

  return (
    <div className="ag-wrap">
      {/* Unified Agent Header */}
      <div className="ps-card aws-header">
        <div className="aws-head-left">
          <button type="button" className="ps-btn-ghost" onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <ArrowLeft size={14} /> Hub
          </button>
          <AgentOrb agentId={agent.id} size={56} showShadow />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <h2 style={{ fontSize: 20, fontWeight: 600 }}>{agent.name}</h2>
              <span className={`dt-status ${stats.status.toLowerCase() === 'completed' || stats.status.toLowerCase() === 'running' ? 'healthy' : 'warning'}`}>{stats.status}</span>
            </div>
            <p style={{ fontSize: 13, color: '#8b8f98' }}>{agent.tagline} · Run ID: <span className="mono">{stats.lastRunId}</span></p>
          </div>
        </div>

        <div className="aws-kpis">
          <div><span>Total runs</span><strong>{stats.totalRuns}</strong></div>
          <div><span>Success rate</span><strong>{stats.successRate}%</strong></div>
          <div><span>Messages</span><strong>{stats.sent + stats.received}</strong></div>
        </div>
      </div>

      {/* 7 Internal Workspace Tabs */}
      <div className="ag-subnav" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`ag-subtab ${tab === t.id ? 'is-active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'dashboard' && renderDashboard()}

      {tab === 'execution' && (
        <div className="ps-card">
          <div className="ps-card-head">
            <div><h3>Execution Trace ({stats.lastRunId})</h3><p>Structured steps, inputs, and outputs (no private chain-of-thought)</p></div>
          </div>
          <div className="ag-list">
            {EXECUTION_STEPS_TEMPLATE.map((s, idx) => (
              <div key={s.step} className="ag-row is-selected">
                <CheckCircle2 size={15} color="#4ade80" />
                <div className="ag-row-main">
                  <strong>0{idx + 1}. {s.step}</strong>
                  <span>{s.detail}</span>
                </div>
                <span className="mono" style={{ fontSize: 12, color: '#9ca3af' }}>{s.duration}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'io' && (
        <div className="ag-two-col">
          <div className="ps-card">
            <div className="ps-card-head"><div><h3>Inputs Received</h3><p>Validated snapshot context</p></div></div>
            <pre className="proposal-pre">{JSON.stringify({ snapshot_id: 'SNAP-42C-001', correlation_id: 'INC-001', task: stats.currentTask, quality: 'OK' }, null, 2)}</pre>
          </div>
          <div className="ps-card">
            <div className="ps-card-head"><div><h3>Generated Output</h3><p>Typed proposal payload</p></div></div>
            <pre className="proposal-pre">{JSON.stringify(agent.sampleProposal, null, 2)}</pre>
          </div>
        </div>
      )}

      {tab === 'comms' && (
        <div className="ps-card">
          <div className="ps-card-head"><div><h3>Agent Communications</h3><p>Click any message to open the Message Inspector</p></div></div>
          <div className="ag-list">
            {myMsgs.length === 0 ? (
              <p className="ag-body-copy">No messages recorded for this agent yet.</p>
            ) : myMsgs.map((m) => (
              <button key={m.message_id} type="button" className="ag-row" onClick={() => onInspectMessage(m)}>
                <div className="ag-row-main">
                  <strong>{getNodeLabel(m.sender)} → {getNodeLabel(m.receiver)}</strong>
                  <span>{m.summary} · <span className="mono">{m.timestamp}</span></span>
                </div>
                <span className="ps-mini-badge">{m.type}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === 'decisions' && (
        <div className="ps-card">
          <div className="ps-card-head"><div><h3>Proposals & Decisions</h3><p>Accepted, rejected, and executed recommendations</p></div></div>
          <div className="ag-list">
            {myProps.length === 0 ? (
              <p className="ag-body-copy">This agent supplies verified inputs/evaluations and has no direct proposal rows for INC-001.</p>
            ) : myProps.map((p) => (
              <div key={p.id} className="ag-proposal-card">
                <div className="ag-prop-top">
                  <strong>{p.title}</strong>
                  <span className={`dt-status ${p.outcome === 'Accepted' ? 'healthy' : 'offline'}`}>{p.outcome}</span>
                </div>
                <div className="ag-diff">
                  <div className="ag-diff-box before"><small>Before</small><span>{p.before}</span></div>
                  <div className="ag-diff-box after"><small>Proposed</small><span>{p.after}</span></div>
                </div>
                <p style={{ fontSize: 12, color: '#9ca3af' }}>{p.tradeoff}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'performance' && (
        <div className="ov2-kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="ov2-kpi-card"><div className="ov2-kpi-label">Total runs</div><div className="ov2-kpi-value">{stats.totalRuns}</div><div className="ov2-kpi-meta">From run log</div></div>
          <div className="ov2-kpi-card"><div className="ov2-kpi-label">Success rate</div><div className="ov2-kpi-value is-ok">{stats.successRate}%</div><div className="ov2-kpi-meta">Computed</div></div>
          <div className="ov2-kpi-card"><div className="ov2-kpi-label">Messages sent</div><div className="ov2-kpi-value">{stats.sent}</div><div className="ov2-kpi-meta">Structured bus</div></div>
          <div className="ov2-kpi-card"><div className="ov2-kpi-label">Retries</div><div className="ov2-kpi-value">{myRuns.reduce((s, r) => s + r.retries, 0)}</div><div className="ov2-kpi-meta">Across runs</div></div>
        </div>
      )}

      {tab === 'history' && (
        <div className="ps-card">
          <div className="ps-card-head"><div><h3>Run History</h3><p>Past executions, triggers, and retries</p></div></div>
          <div className="ag-table-wrap">
            <table className="ag-table">
              <thead><tr><th>Run ID</th><th>Incident</th><th>Trigger</th><th>Duration</th><th>Status</th></tr></thead>
              <tbody>
                {myRuns.map((r) => (
                  <tr key={r.run_id}>
                    <td className="mono">{r.run_id}</td>
                    <td className="mono">{r.correlation_id}</td>
                    <td>{r.trigger}</td>
                    <td className="mono">{r.duration}</td>
                    <td><span className={`dt-status ${r.status === 'Failed' ? 'offline' : r.status === 'Completed' || r.status === 'Running' ? 'healthy' : 'warning'}`}>{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
