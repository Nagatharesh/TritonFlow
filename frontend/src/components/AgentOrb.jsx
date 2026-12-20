import React from 'react'
import { getAgentById } from '../data/agents.js'

const EXACT_AGENT_IMAGES = {
  observer: '/agents/observer.png',
  predictive: '/agents/predictive.png',
  compute: '/agents/compute.png',
  thermal: '/agents/thermal.png',
  environmental: '/agents/environmental.png',
  resilience: '/agents/resilience.png'
}

export default function AgentOrb({ agentId, size = 84, showShadow = false, className = '' }) {
  const agent = getAgentById(agentId)
  const imgSrc = EXACT_AGENT_IMAGES[agent.id]

  return (
    <div
      className={`agent-orb-wrap ${className}`}
      style={{
        width: size,
        height: showShadow ? size + 16 : size,
        '--orb-color': agent.color,
        '--orb-rim': agent.rim
      }}
    >
      <img
        src={imgSrc}
        alt={agent.name}
        width={size}
        height={size}
        className="agent-orb-img"
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          objectFit: 'cover',
          display: 'block'
        }}
      />
      {showShadow && (
        <div
          className="agent-orb-shadow"
          style={{
            background: `radial-gradient(ellipse at center, ${agent.rim} 0%, transparent 72%)`
          }}
        />
      )}
    </div>
  )
}
