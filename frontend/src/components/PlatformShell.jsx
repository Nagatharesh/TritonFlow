import React, { useState } from 'react'
import {
  Activity,
  ArrowLeft,
  Box,
  Cpu,
  FlaskConical,
  GitBranch,
  Home,
  LayoutGrid,
  Settings,
  ShieldCheck
} from 'lucide-react'
import TritonLogo from './TritonLogo.jsx'
import OverviewPage from './OverviewPage.jsx'
import DigitalTwinPage from './DigitalTwinPage.jsx'
import AgentsPage from './AgentsPage.jsx'
import ActionPlansPage from './ActionPlansPage.jsx'
import PoliciesPage from './PoliciesPage.jsx'
import ActivityLogPage from './ActivityLogPage.jsx'
import SimulationsPage from './SimulationsPage.jsx'
import SettingsPage from './SettingsPage.jsx'
import { FACILITY_ASSETS, FACILITY_META, getFacilitySummary } from '../data/facilityState.js'
import { AGENTS } from '../data/agents.js'

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'twin', label: 'Digital Twin', icon: Box },
  { id: 'agents', label: 'Agents', icon: Cpu },
  { id: 'decisions', label: 'Action Plans', icon: GitBranch },
  { id: 'policies', label: 'Policies', icon: ShieldCheck },
  { id: 'activity', label: 'Activity Log', icon: Activity },
  { id: 'simulations', label: 'Simulations', icon: FlaskConical }
]

export default function PlatformShell({ onBackToLanding, onSelectAgent }) {
  const [active, setActive] = useState('overview')
  const current = NAV_ITEMS.find((n) => n.id === active) || NAV_ITEMS[0]
  const summary = getFacilitySummary(FACILITY_ASSETS)

  return (
    <div className="ps-shell">
      {/* Narrow Left Icon Rail (matches reference screenshot) */}
      <aside className="ps-rail" aria-label="Platform navigation">
        <button
          type="button"
          className="ps-rail-logo"
          onClick={onBackToLanding}
          title="Back to Landing Page"
        >
          <TritonLogo size={32} />
        </button>

        <nav className="ps-rail-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`ps-rail-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActive(item.id)}
                title={item.label}
                aria-label={item.label}
              >
                <Icon size={18} strokeWidth={1.7} />
              </button>
            )
          })}
        </nav>

        <div className="ps-rail-bottom">
          <button
            type="button"
            className="ps-rail-btn"
            onClick={onBackToLanding}
            title="Back to Landing"
            aria-label="Back to Landing"
          >
            <Home size={18} strokeWidth={1.7} />
          </button>
          <button
            type="button"
            className={`ps-rail-btn ${active === 'settings' ? 'is-active' : ''}`}
            onClick={() => setActive('settings')}
            title="Settings"
            aria-label="Settings"
          >
            <Settings size={18} strokeWidth={1.7} />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="ps-main">
        {/* Top Live-Stat Pill Strip (synced with facilityState.js) */}
        <header className="ps-topbar">
          <div className="ps-pills">
            <span className="ps-pill">
              <span className="ps-dot ok" /> Agents <strong>{AGENTS.length}/{AGENTS.length}</strong>
            </span>
            <span className="ps-pill">
              IT Power <strong>{summary.totalPowerKw} kW</strong>
            </span>
            <span className="ps-pill">
              WUE <strong>{FACILITY_META.wue} L/kWh</strong>
            </span>
            <span className="ps-pill">
              PUE <strong>{FACILITY_META.pue}</strong>
            </span>
            <span className="ps-pill">
              Mode <strong className="ps-ok-text">Simulated</strong>
            </span>
          </div>

          <div className="ps-top-right">
            <button type="button" className="ps-back-btn" onClick={onBackToLanding}>
              <ArrowLeft size={14} /> Landing
            </button>
          </div>
        </header>

        {/* Title */}
        <div className="ps-header">
          <div className="ps-title-row">
            <h1>{active === 'settings' ? 'Settings' : current.label}</h1>
          </div>
        </div>

        {/* Main Outline Content Stage */}
        <div className="ps-content">
          {active === 'overview' ? (
            <OverviewPage onSelectAgent={onSelectAgent} onNavigate={setActive} />
          ) : active === 'twin' ? (
            <DigitalTwinPage onSelectAgent={onSelectAgent} />
          ) : active === 'agents' ? (
            <AgentsPage onSelectAgent={onSelectAgent} onNavigate={setActive} />
          ) : active === 'decisions' ? (
            <ActionPlansPage onSelectAgent={onSelectAgent} />
          ) : active === 'policies' ? (
            <PoliciesPage onSelectAgent={onSelectAgent} />
          ) : active === 'activity' ? (
            <ActivityLogPage />
          ) : active === 'simulations' ? (
            <SimulationsPage onSelectAgent={onSelectAgent} />
          ) : active === 'settings' ? (
            <SettingsPage />
          ) : (
            <section className="ps-card ps-outline-empty">
              <h2>{active === 'settings' ? 'Settings' : current.label} — Outline Ready</h2>
              <p>
                We are building one section at a time. Verify this platform shell and the{' '}
                <strong>Agents Hub</strong> first, then tell me to build{' '}
                <strong>{active === 'settings' ? 'Settings' : current.label}</strong> next.
              </p>
              <button type="button" className="ps-btn-ghost" onClick={() => setActive('agents')}>
                Open Agents Hub
              </button>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
