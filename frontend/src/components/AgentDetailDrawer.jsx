import React, { useEffect } from 'react'
import { X, ShieldAlert, CheckCircle2, FileCode2 } from 'lucide-react'
import AgentOrb from './AgentOrb.jsx'

export default function AgentDetailDrawer({ agent, onClose }) {
  useEffect(() => {
    if (!agent) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [agent, onClose])

  if (!agent) return null

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={agent.name}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <span className="drawer-eyebrow">
            <span className="sig-dot" style={{ background: agent.color }} />
            Specialist agent
          </span>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close inspector">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-hero">
          <AgentOrb agentId={agent.id} size={96} showShadow />
          <div>
            <h3>{agent.name}</h3>
            <p>{agent.tagline}</p>
          </div>
        </div>

        <div className="drawer-section">
          <div className="drawer-label">
            <CheckCircle2 size={15} /> Allowed responsibility
          </div>
          <p>{agent.allowed}</p>
        </div>

        <div className="drawer-section boundary">
          <div className="drawer-label warn">
            <ShieldAlert size={15} /> Must not do
          </div>
          <p>{agent.mustNot}</p>
        </div>

        <div className="drawer-section">
          <div className="drawer-label">
            <FileCode2 size={15} /> Sample typed proposal
          </div>
          <pre className="proposal-pre">{JSON.stringify(agent.sampleProposal, null, 2)}</pre>
        </div>

        <div className="drawer-foot">
          Agents propose changes only. They never reserve resources or command equipment.
        </div>
      </aside>
    </div>
  )
}
