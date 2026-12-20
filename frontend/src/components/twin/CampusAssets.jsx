import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

function getRackColor(asset, viewMode) {
  if (asset.status === 'Offline') return '#6b2434'
  if (viewMode === 'thermal') {
    if (asset.temp >= 38) return '#ef4444'
    if (asset.temp >= 34) return '#f59e0b'
    return '#3b82f6'
  }
  if (viewMode === 'energy') {
    if (asset.power >= 105) return '#22d3ee'
    if (asset.power >= 70) return '#10b981'
    return '#64748b'
  }
  return '#334155'
}

export function RackUnit({ asset, viewMode, selected, onSelect }) {
  const matRef = useRef()
  const baseColor = useMemo(() => new THREE.Color(getRackColor(asset, viewMode)), [asset, viewMode])

  useFrame((_, delta) => {
    if (matRef.current) matRef.current.color.lerp(baseColor, Math.min(1, delta * 5))
  })

  const ledColor = asset.temp >= 38.5 ? '#f43f5e' : viewMode === 'energy' ? '#22d3ee' : '#4ade80'

  return (
    <group position={asset.pos} onClick={(e) => { e.stopPropagation(); onSelect(asset) }}>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[1.18, 0.16, 1.32]} />
        <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.22, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.08, 2.15, 1.2]} />
        <meshStandardMaterial
          ref={matRef}
          color={getRackColor(asset, viewMode)}
          metalness={0.5}
          roughness={0.38}
          emissive={selected ? '#22d3ee' : viewMode === 'thermal' ? getRackColor(asset, viewMode) : '#000000'}
          emissiveIntensity={selected ? 0.32 : viewMode === 'thermal' ? 0.18 : 0}
        />
      </mesh>
      <mesh position={[0, 2.34, 0.4]}>
        <boxGeometry args={[0.92, 0.06, 0.12]} />
        <meshStandardMaterial color={ledColor} emissive={ledColor} emissiveIntensity={1.5} />
      </mesh>
      {[-0.65, -0.3, 0.05, 0.4, 0.72].map((y, i) => (
        <mesh key={i} position={[0, 1.15 + y, 0.61]}>
          <boxGeometry args={[0.8, 0.06, 0.02]} />
          <meshStandardMaterial color={ledColor} emissive={ledColor} emissiveIntensity={1.2} />
        </mesh>
      ))}
      <mesh position={[0, 2.58, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.55, 8]} />
        <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.3} />
      </mesh>
      {selected && (
        <Html position={[0, 2.85, 0]} center>
          <div className="dt-3d-tag">{asset.name} · {asset.temp}°C</div>
        </Html>
      )}
    </group>
  )
}

export function NetworkSpine({ asset, selected, onSelect }) {
  return (
    <group position={asset.pos} onClick={(e) => { e.stopPropagation(); onSelect(asset) }}>
      <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[7.4, 1.7, 0.85]} />
        <meshStandardMaterial
          color="#243447"
          metalness={0.55}
          roughness={0.35}
          emissive={selected ? '#22d3ee' : '#000000'}
          emissiveIntensity={selected ? 0.3 : 0}
        />
      </mesh>
      {[-2.8, -1.4, 0, 1.4, 2.8].map((x, i) => (
        <mesh key={i} position={[x, 1.1, 0.44]}>
          <boxGeometry args={[0.9, 0.08, 0.03]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} />
        </mesh>
      ))}
      {selected && (
        <Html position={[0, 2.1, 0]} center>
          <div className="dt-3d-tag">{asset.name}</div>
        </Html>
      )}
    </group>
  )
}

export function CduUnit({ asset, selected, onSelect }) {
  const isOffline = asset.status === 'Offline'
  const accent = isOffline ? '#f43f5e' : '#22d3ee'
  return (
    <group position={asset.pos} onClick={(e) => { e.stopPropagation(); onSelect(asset) }}>
      <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.35, 2.0, 1.35]} />
        <meshStandardMaterial
          color={isOffline ? '#6b2434' : '#2c4157'}
          metalness={0.45}
          roughness={0.38}
          emissive={selected ? accent : '#000000'}
          emissiveIntensity={selected ? 0.3 : 0}
        />
      </mesh>
      <mesh position={[0, 1.45, 0.69]}>
        <boxGeometry args={[0.95, 0.42, 0.03]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.8} />
      </mesh>
      {isOffline && (
        <mesh position={[0, 0.85, 0.72]} rotation={[0, 0, Math.PI / 6]}>
          <boxGeometry args={[1.3, 0.09, 0.04]} />
          <meshStandardMaterial color="#f43f5e" emissive="#f43f5e" emissiveIntensity={1.2} />
        </mesh>
      )}
      {selected && (
        <Html position={[0, 2.35, 0]} center>
          <div className="dt-3d-tag">{asset.name} · {asset.status}</div>
        </Html>
      )}
    </group>
  )
}

export function CoolingTower({ asset, selected, onSelect }) {
  const fanRef = useRef()
  const isOffline = asset.status === 'Offline'
  useFrame((_, delta) => {
    if (fanRef.current && !isOffline) fanRef.current.rotation.y += delta * 3.2
  })
  const accent = isOffline ? '#f43f5e' : '#38bdf8'

  return (
    <group position={asset.pos} onClick={(e) => { e.stopPropagation(); onSelect(asset) }}>
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 2.1, 1.9]} />
        <meshStandardMaterial
          color={isOffline ? '#6b2434' : '#304054'}
          metalness={0.4}
          roughness={0.45}
          emissive={selected ? accent : '#000000'}
          emissiveIntensity={selected ? 0.3 : 0}
        />
      </mesh>
      <group ref={fanRef} position={[0, 2.14, 0]}>
        <mesh>
          <cylinderGeometry args={[0.72, 0.72, 0.08, 24]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[1.2, 0.04, 0.18]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.85} />
        </mesh>
        <mesh position={[0, 0.05, 0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[1.2, 0.04, 0.18]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.85} />
        </mesh>
      </group>
      {selected && (
        <Html position={[0, 2.65, 0]} center>
          <div className="dt-3d-tag">{asset.name} · {asset.status}</div>
        </Html>
      )}
    </group>
  )
}

export function DryCoolerBank({ asset, selected, onSelect }) {
  const f1 = useRef()
  const f2 = useRef()
  useFrame((_, delta) => {
    if (f1.current) f1.current.rotation.y += delta * 4.5
    if (f2.current) f2.current.rotation.y -= delta * 4.5
  })
  return (
    <group position={asset.pos} onClick={(e) => { e.stopPropagation(); onSelect(asset) }}>
      <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 1.7, 1.6]} />
        <meshStandardMaterial
          color="#3b4252"
          metalness={0.5}
          roughness={0.4}
          emissive={selected ? '#fbbf24' : '#000000'}
          emissiveIntensity={selected ? 0.3 : 0}
        />
      </mesh>
      <group ref={f1} position={[-0.85, 1.73, 0]}>
        <mesh>
          <boxGeometry args={[1.1, 0.04, 0.16]} />
          <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.8} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[1.1, 0.04, 0.16]} />
          <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.8} />
        </mesh>
      </group>
      <group ref={f2} position={[0.85, 1.73, 0]}>
        <mesh>
          <boxGeometry args={[1.1, 0.04, 0.16]} />
          <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.8} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[1.1, 0.04, 0.16]} />
          <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.8} />
        </mesh>
      </group>
      {selected && (
        <Html position={[0, 2.3, 0]} center>
          <div className="dt-3d-tag">{asset.name}</div>
        </Html>
      )}
    </group>
  )
}

export function SubstationUnit({ asset, selected, onSelect }) {
  return (
    <group position={asset.pos} onClick={(e) => { e.stopPropagation(); onSelect(asset) }}>
      <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 2.3, 2.4]} />
        <meshStandardMaterial
          color="#3b495e"
          metalness={0.5}
          roughness={0.42}
          emissive={selected ? '#fbbf24' : '#000000'}
          emissiveIntensity={selected ? 0.3 : 0}
        />
      </mesh>
      {[-0.6, 0, 0.6].map((z, i) => (
        <mesh key={i} position={[0, 2.55, z]}>
          <cylinderGeometry args={[0.14, 0.2, 0.55, 12]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.25} />
        </mesh>
      ))}
      {selected && (
        <Html position={[0, 3.1, 0]} center>
          <div className="dt-3d-tag">{asset.name} · {asset.power} kW</div>
        </Html>
      )}
    </group>
  )
}

export function PowerCabinet({ asset, selected, onSelect }) {
  const isUps = asset.id.startsWith('ups')
  const col = isUps ? '#334e47' : '#3a4252'
  const glow = isUps ? '#4ade80' : '#fbbf24'
  return (
    <group position={asset.pos} onClick={(e) => { e.stopPropagation(); onSelect(asset) }}>
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 2.1, 1.1]} />
        <meshStandardMaterial
          color={col}
          metalness={0.55}
          roughness={0.35}
          emissive={selected ? glow : '#000000'}
          emissiveIntensity={selected ? 0.3 : 0}
        />
      </mesh>
      <mesh position={[0, 1.75, 0.57]}>
        <boxGeometry args={[0.6, 0.14, 0.02]} />
        <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={1.1} />
      </mesh>
      {selected && (
        <Html position={[0, 2.4, 0]} center>
          <div className="dt-3d-tag">{asset.name}</div>
        </Html>
      )}
    </group>
  )
}

export function GeneratorUnit({ asset, selected, onSelect }) {
  return (
    <group position={asset.pos} onClick={(e) => { e.stopPropagation(); onSelect(asset) }}>
      <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 2.0, 1.8]} />
        <meshStandardMaterial
          color="#4b5563"
          metalness={0.45}
          roughness={0.45}
          emissive={selected ? '#f59e0b' : '#000000'}
          emissiveIntensity={selected ? 0.3 : 0}
        />
      </mesh>
      {/* Exhaust stack */}
      <mesh position={[0.7, 2.45, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 1.1, 12]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.3} />
      </mesh>
      {selected && (
        <Html position={[0, 3.2, 0]} center>
          <div className="dt-3d-tag">{asset.name} · {asset.status}</div>
        </Html>
      )}
    </group>
  )
}

export function BatteryUnit({ asset, selected, onSelect }) {
  const fillH = ((asset.soc || 70) / 100) * 1.9
  return (
    <group position={asset.pos} onClick={(e) => { e.stopPropagation(); onSelect(asset) }}>
      <mesh position={[0, 1.1, 0]}>
        <boxGeometry args={[1.3, 2.2, 1.4]} />
        <meshStandardMaterial color="#0f2924" transparent opacity={0.45} metalness={0.35} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.15 + fillH / 2, 0]}>
        <boxGeometry args={[1.04, fillH, 1.14]} />
        <meshStandardMaterial color="#4ade80" emissive="#4ade80" emissiveIntensity={0.75} />
      </mesh>
      {selected && (
        <Html position={[0, 2.6, 0]} center>
          <div className="dt-3d-tag">{asset.name} · {asset.soc}%</div>
        </Html>
      )}
    </group>
  )
}

function FlowMarkers({ color, z, xStart, xEnd, speed = 1.6, dir = 1, count = 6 }) {
  const refs = useRef([])
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    refs.current.forEach((m, i) => {
      if (!m) return
      const prog = ((t * speed * 0.14 + i / count) % 1)
      const x = dir > 0 ? xStart + prog * (xEnd - xStart) : xEnd - prog * (xEnd - xStart)
      m.position.set(x, 0.18, z)
    })
  })
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => (
        <mesh key={i} ref={(el) => (refs.current[i] = el)}>
          <sphereGeometry args={[0.1, 10, 10]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} />
        </mesh>
      ))}
    </group>
  )
}

export function PipingAndBusbars({ viewMode }) {
  const em = viewMode === 'physical' ? 0.25 : 0.75
  return (
    <group>
      {/* Main Supply (Cyan) & Return (Amber) headers between Cooling Yard and Compute Hall */}
      <mesh position={[0.2, 0.12, -4.35]}>
        <boxGeometry args={[15.2, 0.1, 0.2]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={em} />
      </mesh>
      <mesh position={[0.2, 0.12, -3.95]}>
        <boxGeometry args={[15.2, 0.1, 0.2]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={em} />
      </mesh>
      <FlowMarkers color="#22d3ee" z={-4.35} xStart={-7.0} xEnd={7.2} speed={1.7} dir={1} />
      <FlowMarkers color="#fbbf24" z={-3.95} xStart={-7.0} xEnd={7.2} speed={1.4} dir={-1} />

      {/* Overhead Cable Trays above all 3 compute rack rows */}
      {[3.6, 0.8, -1.9].map((z) => (
        <mesh key={z} position={[-2.55, 2.86, z]}>
          <boxGeometry args={[8.8, 0.07, 0.44]} />
          <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}
