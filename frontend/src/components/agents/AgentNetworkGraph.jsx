import React, { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import AgentOrb from '../AgentOrb.jsx'
import { AGENTS } from '../../data/agents.js'
import { AGENT_MESSAGES, getAgentStats, getNodeLabel } from '../../data/agentOpsData.js'

// Hexagon ring positions inside the 100x100 SVG viewBox
const POS = {
  observer: { x: 50, y: 12 },
  predictive: { x: 84, y: 31 },
  compute: { x: 84, y: 69 },
  thermal: { x: 50, y: 88 },
  environmental: { x: 16, y: 69 },
  resilience: { x: 16, y: 31 },
  engine: { x: 50, y: 50 }
}

export default function AgentNetworkGraph({ onOpenWorkspace, onInspectMessage }) {
  const [selectedId, setSelectedId] = useState('observer')
  const selectedAgent = AGENTS.find((a) => a.id === selectedId)
  const stats = getAgentStats(selectedId)

  const connectedMsgs = AGENT_MESSAGES.filter(
    (m) => m.sender === selectedId || m.receiver === selectedId
  )

  // Draw clickable links between agents/engine based on actual AGENT_MESSAGES
  const edges = AGENT_MESSAGES.filter((m) => POS[m.sender] && POS[m.receiver])

  return (
    <div className="ang-grid">
      <div className="ang-stage">
        <svg viewBox="0 0 100 100" className="ang-svg" aria-label="Agent communication network">
          {/* Outer guide ring */}
          <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.6" strokeDasharray="2 2" />

          {edges.map((m) => {
            const p1 = POS[m.sender]
            const p2 = POS[m.receiver]
            const isHighlighted = m.sender === selectedId || m.receiver === selectedId
            const col = AGENTS.find((a) => a.id === m.sender)?.color || '#22d3ee'
            return (
              <g key={m.message_id} onClick={() => onInspectMessage(m)} style={{ cursor: 'pointer' }}>
                <line
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={isHighlighted ? col : 'rgba(255,255,255,0.12)'}
                  strokeWidth={isHighlighted ? '1.2' : '0.6'}
                  strokeOpacity={isHighlighted ? 0.9 : 0.45}
                />
                {isHighlighted && (
                  <circle r="1.6" fill={col}>
                    <animateMotion dur="2.2s" repeatCount="indefinite" path={`M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`} />
                  </circle>
                )}
              </g>
            )
          })}
        </svg>

        {/* Central Resource Negotiation Engine */}
        <div className="ang-engine">
          <strong>Negotiation</strong>
          <span>Engine</span>
        </div>

        {/* 6 exact uploaded PNG agent orbs */}
        {AGENTS.map((a) => {
          const p = POS[a.id]
          const isSel = a.id === selectedId
          return (
            <button
              key={a.id}
              type="button"
              className={`ang-node ${isSel ? 'is-selected' : ''}`}
              style={{ left: `${p.x}%`, top: `${p.y}%`, '--node-color': a.color }}
              onClick={() => setSelectedId(a.id)}
              title={a.name}
            >
              <AgentOrb agentId={a.id} size={isSel ? 54 : 44} />
              <span className="ang-node-lbl">{a.name.split(' ')[0]}</span>
            </button>
          )
        })}
      </div>

      {/* Selected Agent Detail Card */}
      <aside className="ang-panel">
        <div className="ang-panel-head">
          <AgentOrb agentId={selectedAgent.id} size={48} showShadow />
          <div>
            <h3>{selectedAgent.name}</h3>
            <span className="mono" style={{ fontSize: 11, color: selectedAgent.color }}>{stats.status} · {stats.lastRunId}</span>
          </div>
        </div>

        <p className="ang-task">{stats.currentTask}</p>

        <div className="ang-mini-stats">
          <div><span>Sent</span><strong>{stats.sent}</strong></div>
          <div><span>Received</span><strong>{stats.received}</strong></div>
          <div><span>Success</span><strong>{stats.successRate}%</strong></div>
        </div>

        <div className="ang-msg-list">
          <div className="dt-list-label">Connected messages (click to inspect)</div>
          {connectedMsgs.map((m) => (
            <button key={m.message_id} type="button" className="ang-msg-row" onClick={() => onInspectMessage(m)}>
              <span className="mono">{getNodeLabel(m.sender).split(' ')[0]} → {getNodeLabel(m.receiver).split(' ')[0]}</span>
              <span className="ang-msg-sum">{m.summary}</span>
            </button>
          ))}
        </div>

        <button type="button" className="ps-btn-primary" onClick={() => onOpenWorkspace(selectedAgent.id)} style={{ width: '100%', justifyContent: 'center', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          Open workspace <ArrowRight size={14} />
        </button>
      </aside>
    </div>
  )
}
