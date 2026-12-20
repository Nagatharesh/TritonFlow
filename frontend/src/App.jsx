import React, { useEffect, useState } from 'react'
import { Activity, ArrowRight, FileCheck2, GitBranch, Lock } from 'lucide-react'
import TritonLogo from './components/TritonLogo.jsx'
import DataCenterCanvas from './components/DataCenterCanvas.jsx'
import AgentOrb from './components/AgentOrb.jsx'
import RoamingAgents from './components/RoamingAgents.jsx'
import AgentDetailDrawer from './components/AgentDetailDrawer.jsx'
import PlatformShell from './components/PlatformShell.jsx'
import { AGENTS } from './data/agents.js'

const MODE_METRICS = {
  wet: {
    grid: '41.2 MW',
    water: '540 m³/d',
    verdict: 'Blocked',
    color: '#f472b6',
    explain: 'Wet (water cooling): uses less power, but too much water.'
  },
  dry: {
    grid: '44.6 MW',
    water: '190 m³/d',
    verdict: 'Warning',
    color: '#fbbf24',
    explain: 'Dry (air cooling): saves water, but uses more power and carbon.'
  },
  hybrid: {
    grid: '38.4 MW',
    water: '340 m³/d',
    verdict: 'Safe',
    color: '#4ade80',
    explain: 'Hybrid (water + air + battery): keeps both power and water safe.'
  }
}

const layers = [
  { num: '01', title: 'Perception and evidence', desc: 'Timestamped, unit-aware telemetry with explicit OK, STALE, and MISSING quality flags' },
  { num: '02', title: 'Shared world model', desc: 'One versioned snapshot of topology, asset limits, capability manifests, and uncertainty' },
  { num: '03', title: 'Agent society', desc: 'Six narrow specialist agents emitting typed proposals with provenance and no direct write path' },
  { num: '04', title: 'Negotiation and planning', desc: 'Builds complete candidate trajectories and compares them against a matched baseline' },
  { num: '05', title: 'Governance kernel', desc: 'Deterministic CEBC, CERV, EVC verifier, and CCRC atomic contracts with fencing tokens' },
  { num: '06', title: 'Execution and learning', desc: 'Allowlisted Gateway dispatch, local controller read-back, and Reconciliation Ledger' }
]

const mechanisms = [
  { icon: GitBranch, title: 'CEBC — Boundary compiler', desc: 'Compares candidate plans against a matched baseline across electricity, local water, upstream water, and carbon' },
  { icon: Activity, title: 'CERV — Resource viability', desc: 'Checks workload deadlines and physical plant limits jointly across the full transition and recovery trajectory' },
  { icon: FileCheck2, title: 'EVC — Viability certificate', desc: 'Issues an independent deterministic verdict (CERTIFY, REJECT, or UNKNOWN) separately from the environmental label' },
  { icon: Lock, title: 'CCRC — Atomic contracts', desc: 'Reserves overlapping power, water, thermal headroom, and workload budgets all-or-none with fencing tokens' }
]

export default function App() {
  const [view, setView] = useState('landing')
  const [mode, setMode] = useState('hybrid')
  const [selectedAgent, setSelectedAgent] = useState(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [parallaxY, setParallaxY] = useState(0)
  const m = MODE_METRICS[mode]

  // Smooth scroll progress + background parallax
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY || 0
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        setScrollProgress(Math.min(1, y / max))
        setParallaxY(Math.min(160, y * 0.14))
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Calm section reveal on scroll (re-runs when returning to landing view)
  useEffect(() => {
    if (view !== 'landing') return
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [view])

  if (view === 'platform') {
    return (
      <>
        <PlatformShell
          onBackToLanding={() => setView('landing')}
          onSelectAgent={setSelectedAgent}
        />
        <AgentDetailDrawer agent={selectedAgent} onClose={() => setSelectedAgent(null)} />
      </>
    )
  }

  return (
    <div>
      {/* Scroll progress hairline */}
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} />

      {/* Generated architectural data-centre background with scroll parallax */}
      <div className="site-bg" style={{ transform: `translate3d(0, ${-parallaxY}px, 0)` }} aria-hidden="true" />
      <div className="site-bg-scrim" aria-hidden="true" />

      {/* Playful roaming specialist agents */}
      <RoamingAgents onSelectAgent={setSelectedAgent} />

      {/* Click-to-explain agent drawer */}
      <AgentDetailDrawer agent={selectedAgent} onClose={() => setSelectedAgent(null)} />

      {/* Quiet sticky navbar */}
      <header className="nav">
        <div className="container nav-inner">
          <a href="#" className="brand">
            <TritonLogo size={42} />
            <span className="brand-name">TritonFlow</span>
          </a>
          <nav className="nav-links">
            <a href="#agents">Agents</a>
            <a href="#architecture">Architecture</a>
            <a href="#governance">Governance</a>
          </nav>
          <button type="button" className="btn btn-primary" onClick={() => setView('platform')}>
            Open Platform <ArrowRight size={15} />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="container hero">
        <div>
          <div className="hero-meta">
            <span className="sig-dot" />
            <span>Environmental governance layer for AI data centres</span>
          </div>
          <h1>Balance compute, cooling, power and water before execution</h1>
          <p className="hero-sub">
            Six specialist agents coordinate facility plans over one shared snapshot.
            An independent deterministic kernel verifies cross-boundary impacts before
            any command reaches equipment.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={() => setView('platform')}>
              Open Agents Hub <ArrowRight size={15} />
            </button>
            <a href="#governance" className="btn btn-secondary">
              How verification works
            </a>
          </div>
          <div className="hero-rule">
            <strong>Design rule:</strong> AI agents may propose and coordinate.
            Deterministic verification, policy, and local safety interlocks govern execution.
          </div>
        </div>

        {/* Interactive Isometric Data Centre Moment */}
        <div className="stage-card">
          <div className="stage-top">
            <span className="stage-title">
              <span className="sig-dot" />
              Live Data Centre · Cooling
            </span>
            <div className="mode-pills" role="group" aria-label="Cooling mode">
              {['wet', 'dry', 'hybrid'].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setMode(k)}
                  className={`mode-pill ${mode === k ? 'is-active' : ''}`}
                >
                  {k.charAt(0).toUpperCase() + k.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <DataCenterCanvas mode={mode} />

          <div className="stage-telemetry">
            <div className="tel-box">
              <div className="tel-label">Power used</div>
              <div className="tel-val mono">{m.grid}</div>
            </div>
            <div className="tel-box">
              <div className="tel-label">Water used</div>
              <div className="tel-val mono">{m.water}</div>
            </div>
            <div className="tel-box">
              <div className="tel-label">Plan check</div>
              <div className="tel-val mono" style={{ color: m.color }}>{m.verdict}</div>
            </div>
          </div>
          <p className="stage-note" style={{ marginTop: 10, fontSize: 13, color: 'var(--text-secondary)' }}>
            {m.explain}
          </p>
        </div>
      </section>

      {/* Agent Society (matching uploaded reference image) */}
      <section id="agents" className="section">
        <div className="container reveal">
          <div className="section-head">
            <div className="section-label">
              <span className="sig-dot" /> TritonFlow / Agent society
            </div>
            <h2>Meet the six specialist agents</h2>
            <p className="lead">
              One shared view of the data centre. Click any agent—here or roaming the page—to
              inspect its exact responsibility, boundary, and sample typed proposal.
            </p>
          </div>

          <div className="agent-grid">
            {AGENTS.map((agent) => (
              <button
                key={agent.id}
                type="button"
                className="agent-card"
                style={{ '--agent-rim': agent.rim }}
                onClick={() => setSelectedAgent(agent)}
              >
                <AgentOrb agentId={agent.id} size={92} showShadow />
                <h3>{agent.name}</h3>
                <p>{agent.tagline}</p>
                <span className="agent-card-hint">Click to inspect</span>
              </button>
            ))}
          </div>

          <p className="agent-society-foot">
            Agents propose changes. They do not command equipment.
          </p>
        </div>
      </section>

      {/* 6-Layer Architecture */}
      <section id="architecture" className="section">
        <div className="container reveal">
          <div className="section-head">
            <div className="section-label">
              <span className="sig-dot" /> Six-layer architecture
            </div>
            <h2>Sits above existing controllers without replacing safety</h2>
            <p className="lead">
              Wraps BMS, EPMS, DCIM, Kubernetes, GPU managers, and independent PLC interlocks.
            </p>
          </div>
          <div className="layers">
            {layers.map((layer) => (
              <div key={layer.num} className="layer-item">
                <div className="layer-num">{layer.num}</div>
                <div>
                  <h3>{layer.title}</h3>
                  <p>{layer.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance Kernel */}
      <section id="governance" className="section">
        <div className="container reveal">
          <div className="section-head">
            <div className="section-label">
              <span className="sig-dot" /> Governance kernel
            </div>
            <h2>Verification and environmental impact stay separate</h2>
            <p className="lead">
              A feasible plan can still shift burden upstream. TritonFlow checks hard limits
              deterministically and records predicted versus actual outcomes.
            </p>
          </div>

          <div className="gov-grid">
            {mechanisms.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="gov-card">
                  <Icon size={18} strokeWidth={1.6} color="#a8b6c8" />
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              )
            })}
          </div>

          <div className="verdict-row">
            <div className="verdict-card">
              <div className="verdict-label" style={{ color: '#4ade80' }}>
                <span className="sig-dot" style={{ background: '#4ade80' }} /> CERTIFY
              </div>
              <p>Required checks pass within stated bounds, policy, and validity window.</p>
            </div>
            <div className="verdict-card">
              <div className="verdict-label" style={{ color: '#f472b6' }}>
                <span className="sig-dot" style={{ background: '#f472b6' }} /> REJECT
              </div>
              <p>A required hard constraint is violated. Blocked before resource reservation.</p>
            </div>
            <div className="verdict-card">
              <div className="verdict-label" style={{ color: '#fbbf24' }}>
                <span className="sig-dot" style={{ background: '#fbbf24' }} /> UNKNOWN
              </div>
              <p>Missing, stale, or inconclusive evidence. Never treated as zero impact.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <TritonLogo size={22} /> TritonFlow
          </span>
          <span>Local safety controls retain final authority</span>
        </div>
      </footer>
    </div>
  )
}
