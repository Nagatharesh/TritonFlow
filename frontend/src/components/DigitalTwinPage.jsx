import React, { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Grid, Html } from '@react-three/drei'
import { RotateCcw, Thermometer, Zap, Box, Eye, Tag } from 'lucide-react'
import * as THREE from 'three'
import { FACILITY_ASSETS as ASSETS } from '../data/facilityState.js'
import { getAgentById } from '../data/agents.js'
import AgentOrb from './AgentOrb.jsx'
import {
  RackUnit,
  NetworkSpine,
  CduUnit,
  CoolingTower,
  DryCoolerBank,
  SubstationUnit,
  PowerCabinet,
  GeneratorUnit,
  BatteryUnit,
  PipingAndBusbars
} from './twin/CampusAssets.jsx'

const CAMERA_PRESETS = {
  campus: { pos: [14.5, 11.2, 16.0], target: [1.0, 0.5, -0.5] },
  compute: { pos: [-2.6, 5.4, 11.2], target: [-2.5, 1.0, 0.8] },
  cooling: { pos: [1.5, 6.2, -13.2], target: [0.4, 1.0, -5.8] },
  power: { pos: [13.5, 5.4, 2.6], target: [6.4, 1.0, -0.6] },
  battery: { pos: [6.4, 4.0, 11.2], target: [5.4, 1.0, 5.4] }
}

const ZONE_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'compute', label: 'Compute' },
  { id: 'cooling', label: 'Cooling' },
  { id: 'power', label: 'Power' },
  { id: 'storage', label: 'Battery' }
]

function CameraRig({ preset, controlsRef }) {
  const { camera } = useThree()
  const goalPos = useMemo(() => new THREE.Vector3(...preset.pos), [preset])
  const goalTarget = useMemo(() => new THREE.Vector3(...preset.target), [preset])

  useFrame((_, delta) => {
    camera.position.lerp(goalPos, Math.min(1, delta * 4))
    if (controlsRef.current) {
      controlsRef.current.target.lerp(goalTarget, Math.min(1, delta * 4))
      controlsRef.current.update()
    }
  })

  return null
}

function ZoneLabel({ pos, text }) {
  return (
    <Html position={pos} center>
      <div className="dt-zone-tag">{text}</div>
    </Html>
  )
}

export default function DigitalTwinPage({ onSelectAgent }) {
  const [viewMode, setViewMode] = useState('physical')
  const [xray, setXray] = useState(false)
  const [showLabels, setShowLabels] = useState(true)
  const [presetKey, setPresetKey] = useState('campus')
  const [zoneFilter, setZoneFilter] = useState('all')
  const [selected, setSelected] = useState(ASSETS[0])
  const controlsRef = useRef()

  const owner = getAgentById(selected.ownerAgent)
  const filteredAssets = zoneFilter === 'all' ? ASSETS : ASSETS.filter((a) => a.category === zoneFilter)

  return (
    <div className="dt-layout">
      <section className="ps-card dt-stage">
        <div className="dt-toolbar">
          <div className="dt-mode-group" role="group" aria-label="Viewing modes">
            <button type="button" className={`dt-mode-btn ${viewMode === 'physical' ? 'is-active' : ''}`} onClick={() => setViewMode('physical')}>
              <Box size={14} /> Physical
            </button>
            <button type="button" className={`dt-mode-btn ${viewMode === 'thermal' ? 'is-active' : ''}`} onClick={() => setViewMode('thermal')}>
              <Thermometer size={14} /> Thermal
            </button>
            <button type="button" className={`dt-mode-btn ${viewMode === 'energy' ? 'is-active' : ''}`} onClick={() => setViewMode('energy')}>
              <Zap size={14} /> Energy
            </button>
          </div>

          <div className="dt-toolbar-right">
            <div className="dt-mode-group" role="group" aria-label="Camera presets">
              {Object.keys(CAMERA_PRESETS).map((k) => (
                <button key={k} type="button" className={`dt-mode-btn ${presetKey === k ? 'is-active' : ''}`} onClick={() => setPresetKey(k)}>
                  {k.charAt(0).toUpperCase() + k.slice(1)}
                </button>
              ))}
            </div>
            <button type="button" className={`dt-mode-btn ${showLabels ? 'is-active' : ''}`} onClick={() => setShowLabels((v) => !v)} style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
              <Tag size={13} /> Labels
            </button>
            <button type="button" className={`dt-mode-btn ${xray ? 'is-active' : ''}`} onClick={() => setXray((v) => !v)} style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
              <Eye size={13} /> {xray ? 'X-Ray' : 'Glass'}
            </button>
            <button type="button" className="ps-btn-ghost" onClick={() => setPresetKey('campus')} style={{ display: 'inline-flex', alignItems: 'center', padding: '6px 10px' }} title="Reset camera">
              <RotateCcw size={13} />
            </button>
          </div>
        </div>

        <div className="dt-canvas-wrap">
          <Canvas camera={{ position: CAMERA_PRESETS.campus.pos, fov: 44 }} shadows>
            <color attach="background" args={['#131b29']} />
            <hemisphereLight args={['#e2e8f0', '#1e293b', 1.15]} />
            <ambientLight intensity={1.15} />
            <directionalLight position={[14, 18, 14]} intensity={2.2} castShadow />
            <directionalLight position={[-12, 10, -10]} intensity={0.9} color="#7dd3fc" />

            <CameraRig preset={CAMERA_PRESETS[presetKey]} controlsRef={controlsRef} />

            <Grid args={[34, 34]} position={[1.2, 0.01, -0.5]} cellColor="#334155" sectionColor="#0ea5e9" fadeDistance={38} />

            {/* Main Indoor Hall Raised Floor (Compute + Power + Battery) */}
            <mesh position={[1.0, -0.15, 2.0]} receiveShadow>
              <boxGeometry args={[17.8, 0.28, 10.6]} />
              <meshStandardMaterial color="#263244" metalness={0.22} roughness={0.68} />
            </mesh>

            {/* Outdoor Utility Concrete Pad (North Cooling Yard & Generators) */}
            <mesh position={[1.5, -0.16, -6.1]} receiveShadow>
              <boxGeometry args={[19.0, 0.26, 4.6]} />
              <meshStandardMaterial color="#1f2937" metalness={0.15} roughness={0.85} />
            </mesh>

            {/* Cold & Hot Aisle Floor Markings */}
            <mesh position={[-2.55, 0.02, 2.2]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[9.0, 1.15]} />
              <meshStandardMaterial color="#06b6d4" transparent opacity={0.32} />
            </mesh>
            <mesh position={[-2.55, 0.02, -0.55]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[9.0, 1.15]} />
              <meshStandardMaterial color="#f59e0b" transparent opacity={0.24} />
            </mesh>

            <PipingAndBusbars viewMode={viewMode} />

            {/* Zone Perimeter Glass Walls */}
            {!xray && (
              <group>
                <mesh position={[-7.85, 1.6, 2.0]}>
                  <boxGeometry args={[0.1, 3.2, 10.6]} />
                  <meshStandardMaterial color="#334155" transparent opacity={0.18} roughness={0.2} />
                </mesh>
                <mesh position={[1.0, 1.6, -3.28]}>
                  <boxGeometry args={[17.8, 3.2, 0.1]} />
                  <meshStandardMaterial color="#334155" transparent opacity={0.2} roughness={0.2} />
                </mesh>
              </group>
            )}

            {/* Toggleable Floating Zone Labels */}
            {showLabels && (
              <group>
                <ZoneLabel pos={[-2.6, 3.8, 0.8]} text="Compute Hall · 18 Racks" />
                <ZoneLabel pos={[0.2, 3.4, -6.4]} text="Outdoor Cooling Yard" />
                <ZoneLabel pos={[6.6, 3.4, -0.4]} text="Power Room & Generators" />
                <ZoneLabel pos={[5.4, 3.0, 5.4]} text="Battery Farm (ESS)" />
              </group>
            )}

            {/* Render All Campus Assets */}
            {ASSETS.map((a) => {
              const sel = selected?.id === a.id
              if (a.id.startsWith('rack-')) return <RackUnit key={a.id} asset={a} viewMode={viewMode} selected={sel} onSelect={setSelected} />
              if (a.id === 'net-core') return <NetworkSpine key={a.id} asset={a} selected={sel} onSelect={setSelected} />
              if (a.id.startsWith('cdu-')) return <CduUnit key={a.id} asset={a} selected={sel} onSelect={setSelected} />
              if (a.id.startsWith('ct-')) return <CoolingTower key={a.id} asset={a} selected={sel} onSelect={setSelected} />
              if (a.id.startsWith('dry-')) return <DryCoolerBank key={a.id} asset={a} selected={sel} onSelect={setSelected} />
              if (a.id.startsWith('sub-')) return <SubstationUnit key={a.id} asset={a} selected={sel} onSelect={setSelected} />
              if (a.id.startsWith('pdu-') || a.id.startsWith('ups-')) return <PowerCabinet key={a.id} asset={a} selected={sel} onSelect={setSelected} />
              if (a.id.startsWith('gen-')) return <GeneratorUnit key={a.id} asset={a} selected={sel} onSelect={setSelected} />
              return <BatteryUnit key={a.id} asset={a} selected={sel} onSelect={setSelected} />
            })}

            <OrbitControls ref={controlsRef} makeDefault enableDamping maxPolarAngle={Math.PI / 2.08} />
          </Canvas>
        </div>

        <div className="dt-hint">
          {ASSETS.length} assets across 4 zones · Drag to orbit · Scroll to zoom · Cyan = cold supply · Amber = warm return
        </div>
      </section>

      {/* Right Click-to-Inspect Panel with Zone Filters */}
      <aside className="ps-card dt-inspector">
        <div className="ps-card-head">
          <div>
            <h2>{selected.name}</h2>
            <p>{selected.zone} · {selected.type}</p>
          </div>
          <span className={`dt-status ${selected.status.toLowerCase()}`}>{selected.status}</span>
        </div>

        <div className="dt-specs">
          <div className="dt-spec-row">
            <span>Temperature</span>
            <strong className="mono">{selected.status === 'Offline' ? '—' : `${selected.temp} °C`}</strong>
          </div>
          <div className="dt-spec-row">
            <span>Power draw</span>
            <strong className="mono">{selected.power} kW</strong>
          </div>
          {selected.gpu !== undefined && (
            <div className="dt-spec-row">
              <span>GPU utilization</span>
              <strong className="mono">{selected.gpu}%</strong>
            </div>
          )}
          {selected.flow && (
            <div className="dt-spec-row">
              <span>Loop flow</span>
              <strong className="mono">{selected.flow}</strong>
            </div>
          )}
          {selected.soc !== undefined && (
            <div className="dt-spec-row">
              <span>State of charge</span>
              <strong className="mono" style={{ color: '#4ade80' }}>{selected.soc}%</strong>
            </div>
          )}
        </div>

        {owner && (
          <button type="button" className="ps-activity-row" onClick={() => onSelectAgent && onSelectAgent(owner)}>
            <AgentOrb agentId={owner.id} size={34} />
            <div className="ps-activity-meta">
              <span className="ps-activity-name">{owner.name}</span>
              <span className="ps-activity-sub">Monitoring this asset</span>
            </div>
          </button>
        )}

        <div className="dt-zone-chips">
          {ZONE_FILTERS.map((z) => (
            <button
              key={z.id}
              type="button"
              className={`dt-zone-chip ${zoneFilter === z.id ? 'is-active' : ''}`}
              onClick={() => setZoneFilter(z.id)}
            >
              {z.label}
            </button>
          ))}
        </div>

        <div className="dt-asset-list">
          {filteredAssets.map((a) => (
            <button key={a.id} type="button" className={`dt-asset-btn ${selected.id === a.id ? 'is-active' : ''}`} onClick={() => setSelected(a)}>
              <span>{a.name}</span>
              <span className="mono">{a.status}</span>
            </button>
          ))}
        </div>
      </aside>
    </div>
  )
}
