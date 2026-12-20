import React, { useEffect } from 'react'
import { X, ArrowRight } from 'lucide-react'
import { getNodeLabel } from '../../data/agentOpsData.js'

export default function MessageInspector({ message, onClose }) {
  useEffect(() => {
    if (!message) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [message, onClose])

  if (!message) return null

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Message Inspector">
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <span className="drawer-eyebrow">Message Inspector · {message.message_id}</span>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close message inspector">
            <X size={18} />
          </button>
        </div>

        <div className="mi-route">
          <span>{getNodeLabel(message.sender)}</span>
          <ArrowRight size={14} color="#22d3ee" />
          <span>{getNodeLabel(message.receiver)}</span>
        </div>

        <div className="dt-specs">
          <div className="dt-spec-row"><span>Message type</span><strong className="mono">{message.type}</strong></div>
          <div className="dt-spec-row"><span>Run ID</span><strong className="mono">{message.run_id}</strong></div>
          <div className="dt-spec-row"><span>Correlation ID</span><strong className="mono">{message.correlation_id}</strong></div>
          <div className="dt-spec-row"><span>Priority</span><strong className="mono">{message.priority}</strong></div>
          <div className="dt-spec-row"><span>Status</span><strong className="mono" style={{ color: '#4ade80' }}>{message.status}</strong></div>
          <div className="dt-spec-row"><span>Timestamp</span><strong className="mono">{message.timestamp} IST</strong></div>
        </div>

        <div className="drawer-section">
          <div className="drawer-label">Payload</div>
          <pre className="proposal-pre">{JSON.stringify(message.payload, null, 2)}</pre>
        </div>

        <div className="drawer-foot">
          Illustrative message contract. Production payloads come from the FastAPI agent event bus.
        </div>
      </aside>
    </div>
  )
}
