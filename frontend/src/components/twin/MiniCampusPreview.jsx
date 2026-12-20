import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Grid } from '@react-three/drei'
import { FACILITY_ASSETS as ASSETS } from '../../data/facilityState.js'
import WalkingAgents3D from './WalkingAgents3D.jsx'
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
} from './CampusAssets.jsx'

function AutoOrbit({ controlsRef }) {
  useFrame((_, delta) => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = true
      controlsRef.current.autoRotateSpeed = 0.45
      controlsRef.current.update(delta)
    }
  })
  return null
}

export default function MiniCampusPreview({ viewMode = 'physical', showAgentsTags = true, height = 320 }) {
  const controlsRef = useRef()
  const noop = () => {}

  return (
    <div style={{ width: '100%', height, background: '#131b29', borderRadius: 10, overflow: 'hidden' }}>
      <Canvas camera={{ position: [14.5, 10.5, 15.5], fov: 42 }} shadows>
        <color attach="background" args={['#131b29']} />
        <hemisphereLight args={['#e2e8f0', '#1e293b', 1.15]} />
        <ambientLight intensity={1.15} />
        <directionalLight position={[14, 18, 14]} intensity={2.1} />
        <directionalLight position={[-12, 10, -10]} intensity={0.8} color="#7dd3fc" />

        <Grid args={[32, 32]} position={[1.2, 0.01, -0.5]} cellColor="#334155" sectionColor="#0ea5e9" fadeDistance={36} />

        {/* Indoor hall & outdoor yard slabs */}
        <mesh position={[1.0, -0.15, 2.0]} receiveShadow>
          <boxGeometry args={[17.8, 0.28, 10.6]} />
          <meshStandardMaterial color="#263244" metalness={0.22} roughness={0.68} />
        </mesh>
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
        <WalkingAgents3D showTags={showAgentsTags} />

        {ASSETS.map((a) => {
          if (a.id.startsWith('rack-')) return <RackUnit key={a.id} asset={a} viewMode={viewMode} selected={false} onSelect={noop} />
          if (a.id === 'net-core') return <NetworkSpine key={a.id} asset={a} selected={false} onSelect={noop} />
          if (a.id.startsWith('cdu-')) return <CduUnit key={a.id} asset={a} selected={false} onSelect={noop} />
          if (a.id.startsWith('ct-')) return <CoolingTower key={a.id} asset={a} selected={false} onSelect={noop} />
          if (a.id.startsWith('dry-')) return <DryCoolerBank key={a.id} asset={a} selected={false} onSelect={noop} />
          if (a.id.startsWith('sub-')) return <SubstationUnit key={a.id} asset={a} selected={false} onSelect={noop} />
          if (a.id.startsWith('pdu-') || a.id.startsWith('ups-')) return <PowerCabinet key={a.id} asset={a} selected={false} onSelect={noop} />
          if (a.id.startsWith('gen-')) return <GeneratorUnit key={a.id} asset={a} selected={false} onSelect={noop} />
          return <BatteryUnit key={a.id} asset={a} selected={false} onSelect={noop} />
        })}

        <AutoOrbit controlsRef={controlsRef} />
        <OrbitControls ref={controlsRef} enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2.1} />
      </Canvas>
    </div>
  )
}
