import React, { useState } from 'react'
import { AlertTriangle, CheckCircle2, Download, Lock, Search, XCircle, Clock } from 'lucide-react'
import {
  ACTIVITY_LOGS,
  EVENT_CATEGORIES,
  INCIDENT_TIMELINE,
  getActivityCounts
} from '../data/activityLogsData.js'

export default function ActivityLogPage() {
  const [category, setCategory] = useState('All')
  const [severity, setSeverity] = useState('All')
  const [status, setStatus] = useState('All')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(ACTIVITY_LOGS[3].event_id)

  const counts = getActivityCounts(ACTIVITY_LOGS)
  const selected = ACTIVITY_LOGS.find((l) => l.event_id === selectedId) || ACTIVITY_LOGS[0]

  const filtered = ACTIVITY_LOGS.filter((l) => {
    const matchCat = category === 'All' || l.category === category
    const matchSev = severity === 'All' || l.severity === severity
    const matchSt = status === 'All' || l.status === status
    const q = query.trim().toLowerCase()
    const matchQ =
      !q ||
      l.event_id.toLowerCase().includes(q) ||
      l.title.toLowerCase().includes(q) ||
      l.source.toLowerCase().includes(q) ||
      l.correlation_id.toLowerCase().includes(q) ||
      l.run_id.toLowerCase().includes(q)
    return matchCat && matchSev && matchSt && matchQ
  })

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(filtered, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'tritonflow-activity-logs.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportCsv = () => {
    const header = 'event_id,timestamp,category,source,event_type,severity,status,correlation_id,run_id,title\n'
    const rows = filtered
      .map((l) => [l.event_id, l.timestamp, l.category, l.source, l.event_type, l.severity, l.status, l.correlation_id, l.run_id, `"${l.title}"`].join(','))
      .join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'tritonflow-activity-logs.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const resetFilters = () => {
    setCategory('All')
    setSeverity('All')
    setStatus('All')
    setQuery('')
  }

  return (
    <div className="ag-wrap">
      <div className="dec-sim-strip">
        <span className="ov2-sim-badge">SIMULATION MODE</span>
        <span>Structured chronological audit trail. Illustrative records only — not connected to live telemetry.</span>
      </div>

      {/* 01. Activity Overview KPIs */}
      <div className="ov2-kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Total events</div><div className="ov2-kpi-value">{counts.total}</div><div className="ov2-kpi-meta">Stored records</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Successful</div><div className="ov2-kpi-value is-ok">{counts.success}</div><div className="ov2-kpi-meta">Completed cleanly</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Warnings</div><div className="ov2-kpi-value" style={{ color: '#fbbf24' }}>{counts.warnings}</div><div className="ov2-kpi-meta">Attention needed</div></div>
        <div className="ov2-kpi-card"><div className="ov2-kpi-label">Errors / failures</div><div className="ov2-kpi-value" style={{ color: '#f43f5e' }}>{counts.errors}</div><div className="ov2-kpi-meta">Blocked or failed</div></div>
      </div>

      {/* 02 & 04. Live Event Stream + Event Inspector */}
      <div className="ag-two-col">
        <section className="ps-card">
          <div className="ps-card-head">
            <div>
              <h2>Live Event Stream & Explorer</h2>
              <p>Newest first · click any event to inspect payload &amp; hash</p>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button type="button" className="ps-btn-ghost" onClick={exportCsv} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', fontSize: 11 }}>
                <Download size={12} /> CSV
              </button>
              <button type="button" className="ps-btn-ghost" onClick={exportJson} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', fontSize: 11 }}>
                <Download size={12} /> JSON
              </button>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="log-filters">
            <div className="ps-search">
              <Search size={13} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search EVT, INC-001, RUN-..."
                style={{ background: 'transparent', border: 'none', color: '#f3f4f6', outline: 'none', fontSize: 12, width: 165 }}
              />
            </div>

            <select value={severity} onChange={(e) => setSeverity(e.target.value)} className="log-select" aria-label="Filter by severity">
              <option value="All">Severity: All</option>
              <option value="Info">Info</option>
              <option value="Warning">Warning</option>
              <option value="Critical">Critical</option>
            </select>

            <select value={status} onChange={(e) => setStatus(e.target.value)} className="log-select" aria-label="Filter by status">
              <option value="All">Status: All</option>
              <option value="Success">Success</option>
              <option value="Failed">Failed</option>
            </select>

            <button type="button" className="dt-zone-chip" onClick={resetFilters}>Reset</button>
          </div>

          <div className="dt-zone-chips" style={{ marginBottom: 10 }}>
            {EVENT_CATEGORIES.map((c) => (
              <button key={c} type="button" className={`dt-zone-chip ${category === c ? 'is-active' : ''}`} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>

          <div className="ag-list">
            {filtered.map((l) => (
              <button
                key={l.event_id}
                type="button"
                className={`ag-row ${selectedId === l.event_id ? 'is-selected' : ''}`}
                onClick={() => setSelectedId(l.event_id)}
              >
                {l.status === 'Failed' ? <XCircle size={15} color="#f43f5e" /> : l.severity === 'Warning' ? <AlertTriangle size={15} color="#fbbf24" /> : <CheckCircle2 size={15} color="#4ade80" />}
                <div className="ag-row-main">
                  <strong>{l.title}</strong>
                  <span>{l.source} · {l.description}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="mono" style={{ display: 'block', fontSize: 11, color: '#6b7280' }}>{l.timestamp}</span>
                  <span className={`dt-status ${l.status === 'Failed' ? 'offline' : l.severity === 'Warning' ? 'warning' : 'healthy'}`}>{l.status}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Event Inspector */}
        <aside className="ps-card">
          <div className="ps-card-head">
            <div>
              <h2>Event Details</h2>
              <p>{selected.event_id} · Simulation record</p>
            </div>
            <span className={`dt-status ${selected.status === 'Failed' ? 'offline' : selected.severity === 'Warning' ? 'warning' : 'healthy'}`}>
              {selected.severity}
            </span>
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{selected.title}</h3>
          <p style={{ fontSize: 12, color: '#9ca3af', marginBottom: 12 }}>{selected.description}</p>

          <div className="dt-specs">
            <div className="dt-spec-row"><span>Event type</span><strong className="mono">{selected.event_type}</strong></div>
            <div className="dt-spec-row"><span>Category</span><strong>{selected.category}</strong></div>
            <div className="dt-spec-row"><span>Source</span><strong>{selected.source}</strong></div>
            <div className="dt-spec-row"><span>Incident / Correlation</span><strong className="mono">{selected.correlation_id}</strong></div>
            <div className="dt-spec-row"><span>Decision ID</span><strong className="mono">{selected.decision_id}</strong></div>
            <div className="dt-spec-row"><span>Run ID</span><strong className="mono">{selected.run_id}</strong></div>
            <div className="dt-spec-row"><span>Timestamp</span><strong className="mono">{selected.timestamp} IST</strong></div>
          </div>

          <div className="dt-list-label" style={{ marginTop: 12, marginBottom: 6 }}>Event payload</div>
          <pre className="proposal-pre">{JSON.stringify(selected.payload, null, 2)}</pre>

          <div className="pol-lock-note">
            <Lock size={13} />
            <span className="mono" style={{ fontSize: 11 }}>hash: {selected.hash} (prev: {selected.prev_hash})</span>
          </div>
        </aside>
      </div>

      {/* 05 & 06. Incident Timeline + Audit Integrity */}
      <div className="ag-two-col">
        <section className="ps-card">
          <div className="ps-card-head">
            <div><h2>Incident Timeline · INC-001</h2><p>Rack A1 thermal incident reconstructed via shared correlation_id</p></div>
            <span className="ps-mini-badge">INC-001</span>
          </div>
          <div className="ag-list">
            {INCIDENT_TIMELINE.map((t, i) => (
              <div key={t.step} className={`ag-row ${t.done ? 'is-selected' : ''}`} style={{ opacity: t.done ? 1 : 0.6 }}>
                {t.done ? <CheckCircle2 size={15} color="#4ade80" /> : <Clock size={15} color="#fbbf24" />}
                <div className="ag-row-main">
                  <strong>{i + 1}. {t.step}</strong>
                  <span>{t.actor} · {t.desc}</span>
                </div>
                <span className="mono" style={{ fontSize: 11, color: '#9ca3af' }}>{t.time}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="ps-card">
          <div className="ps-card-head">
            <div><h2>Audit Integrity &amp; Security</h2><p>Append-only chain making edits detectable</p></div>
            <span className="ps-mini-badge">SHA-256 chain</span>
          </div>
          <div className="dt-specs">
            <div className="dt-spec-row"><span>Formula</span><strong className="mono">Hᵢ = SHA256(Hᵢ₋₁ ∥ Eventᵢ)</strong></div>
            <div className="dt-spec-row"><span>Record mode</span><strong>Append-only</strong></div>
            <div className="dt-spec-row"><span>Timezone</span><strong className="mono">IST (+05:30)</strong></div>
            <div className="dt-spec-row"><span>Truth rule</span><strong>execution.requested ≠ completed</strong></div>
          </div>
          <p className="ag-body-copy">
            Hash chaining makes unauthorized modifications detectable across linked records. Production ingestion runs over FastAPI WebSockets/SSE backed by immutable storage.
          </p>
        </section>
      </div>
    </div>
  )
}
