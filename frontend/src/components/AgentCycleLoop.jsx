import React from 'react'
import AgentOrb from './AgentOrb.jsx'
import { AGENTS } from '../data/agents.js'

// Hexagon ring positions (percentage inside 260x260 container)
const RING_POS = [
  { x: 50, y: 12 }, // 0: Observer (top)
  { x: 85, y: 31 }, // 1: Predictive (top-right)
  { x: 85, y: 69 }, // 2: Compute (bottom-right)
  { x: 50, y: 88 }, // 3: Thermal (bottom)
  { x: 15, y: 69 }, // 4: Environmental (bottom-left)
  { x: 15, y: 31 }  // 5: Resilience (top-left)
]

export default function AgentCycleLoop({ activeIdx, onSelectAgent, handoff }) {
  const nextIdx = (activeIdx + 1) % AGENTS.length
  const from = RING_POS[activeIdx]
  const to = RING_POS[nextIdx]
  const activeAgent = AGENTS[activeIdx]

  return (
    <div className="acl-wrap">
      <div className="acl-stage">
        <svg viewBox="0 0 100 100" className="acl-svg" aria-hidden="true">
          {/* Base outer subtle ring + dashed track */}
          <circle
            cx="50"
            cy="50"
            r="43"
            fill="none"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="0.6"
          />
          <circle
            cx="50"
            cy="50"
            r="38"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="0.9"
            strokeDasharray="2.2 2.4"
          />

          {/* Spokes to central engine */}
          {RING_POS.map((p, i) => (
            <line
              key={`spoke-${i}`}
              x1={p.x}
              y1={p.y}
              x2="50"
              y2="50"
              stroke={i === activeIdx ? AGENTS[i].color : 'rgba(255,255,255,0.06)'}
              strokeWidth={i === activeIdx ? '0.9' : '0.5'}
              strokeOpacity={i === activeIdx ? 0.85 : 1}
            />
          ))}

          {/* Active handoff line traveling between current agent and next agent */}
          <line
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke={activeAgent.color}
            strokeWidth="1.6"
            strokeLinecap="round"
            className="acl-active-link"
          />
          <circle r="2.2" fill={activeAgent.color}>
            <animateMotion
              key={activeIdx}
              dur="1.6s"
              repeatCount="1"
              path={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
            />
          </circle>
        </svg>

        {/* Central Resource Negotiation Engine node */}
        <div className="acl-core" style={{ '--core-color': activeAgent.color }}>
          <span>Engine</span>
          <small>{activeIdx + 1}/6</small>
        </div>

        {/* Live floating speech bubble anchored to the active speaking agent */}
        <div
          className="acl-speech"
          style={{
            left: `${from.x}%`,
            top: `${from.y}%`,
            '--node-color': activeAgent.color
          }}
        >
          {handoff}
        </div>

        {/* 6 exact uploaded agent orbs positioned on the ring */}
        {AGENTS.map((agent, idx) => {
          const p = RING_POS[idx]
          const isActive = idx === activeIdx
          return (
            <button
              key={agent.id}
              type="button"
              className={`acl-node ${isActive ? 'is-active' : ''}`}
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                '--node-color': agent.color
              }}
              onClick={() => onSelectAgent(agent)}
              title={agent.name}
              aria-label={`Inspect ${agent.name}`}
            >
              <AgentOrb agentId={agent.id} size={isActive ? 46 : 38} />
            </button>
          )
        })}
      </div>

      {/* Live handoff caption underneath */}
      <div className="acl-caption" style={{ '--node-color': activeAgent.color }}>
        <span className="acl-caption-dot" />
        <span>{handoff}</span>
      </div>
    </div>
  )
}
