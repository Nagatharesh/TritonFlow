import React, { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { AGENTS } from '../data/agents.js'
import AgentOrb from './AgentOrb.jsx'

const WAYPOINTS = [
  { id: 'tl', style: { left: '20px', top: '108px' }, enter: 'translateX(-32px)' },
  { id: 'ml', style: { left: '16px', top: '48%' }, enter: 'translateX(-36px)' },
  { id: 'bl', style: { left: '28px', bottom: '80px' }, enter: 'translateY(28px)' },
  { id: 'tr', style: { right: '24px', top: '104px' }, enter: 'translateX(32px)' },
  { id: 'mr', style: { right: '16px', top: '46%' }, enter: 'translateX(36px)' },
  { id: 'br', style: { right: '24px', bottom: '88px' }, enter: 'translateY(28px)' }
]

export default function RoamingAgents({ onSelectAgent }) {
  const [paused, setPaused] = useState(false)
  const [active, setActive] = useState(() => [
    { agent: AGENTS[0], slot: WAYPOINTS[3], visible: true, delay: '0s' },
    { agent: AGENTS[2], slot: WAYPOINTS[1], visible: true, delay: '0.8s' },
    { agent: AGENTS[4], slot: WAYPOINTS[2], visible: true, delay: '1.6s' }
  ])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) setPaused(true)
  }, [])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      const shuffledAgents = [...AGENTS].sort(() => Math.random() - 0.5)
      const shuffledSlots = [...WAYPOINTS].sort(() => Math.random() - 0.5)

      setActive((prev) => prev.map((v) => ({ ...v, visible: false })))

      setTimeout(() => {
        setActive([
          { agent: shuffledAgents[0], slot: shuffledSlots[0], visible: true, delay: '0s' },
          { agent: shuffledAgents[1], slot: shuffledSlots[1], visible: true, delay: '0.7s' },
          { agent: shuffledAgents[2], slot: shuffledSlots[2], visible: true, delay: '1.4s' }
        ])
      }, 620)
    }, 5800)

    return () => clearInterval(timer)
  }, [paused])

  return (
    <>
      <div className="roaming-layer" aria-label="Interactive roaming specialist agents">
        {active.map(({ agent, slot, visible, delay }) => (
          <button
            key={agent.id}
            type="button"
            className={`roaming-agent ${visible ? 'is-in' : 'is-out'}`}
            style={{
              ...slot.style,
              '--enter-transform': slot.enter
            }}
            onClick={() => onSelectAgent(agent)}
            aria-label={`Inspect ${agent.name}`}
          >
            <div className="roaming-agent-bob" style={{ animationDelay: delay }}>
              <div className="roaming-orb-shell" style={{ '--orb-color': agent.color }}>
                <span className="roaming-orbit" aria-hidden="true" />
                <AgentOrb agentId={agent.id} size={72} showShadow />
                <span className="roaming-live-dot" style={{ background: agent.color }} aria-hidden="true" />
              </div>
            </div>
            <span className="roaming-bubble">
              <span className="tip-dot" style={{ background: agent.color }} />
              {agent.liveStatus}
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="roaming-toggle"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Resume roaming agents' : 'Pause roaming agents'}
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
        <span>{paused ? 'Agents paused' : 'Agents roaming'}</span>
      </button>
    </>
  )
}
