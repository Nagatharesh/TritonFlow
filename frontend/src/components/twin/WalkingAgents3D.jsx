import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { AGENTS } from '../../data/agents.js'

const LIVE_QUOTES = {
  observer: ['Scanning Row A', 'Rack A1: 88°C', '37/37 feeds OK'],
  predictive: ['+18% load in 2h', 'Peak heat: 42°C', 'Forecast ready'],
  compute: ['Deferring Row C', 'SLA 99.9% safe', 'Balancing GPUs'],
  thermal: ['Hybrid loop ON', 'ESS +6 MW flow', 'Cooling steady'],
  environmental: ['CO₂ down 22.5%', 'Water: 340 m³/d', 'No burden shift'],
  resilience: ['20% ESS locked', 'N+1 verified', 'Fallback ready']
}

// Patrol paths inside the 3D campus so every agent walks cleanly around its zone
const PATROLS = {
  observer: [[-6.0, 2.2], [-2.5, 2.2], [1.2, 2.2], [-2.5, 2.2]],
  predictive: [[-5.6, -0.55], [-1.0, -0.55], [1.5, -0.55], [-1.0, -0.55]],
  compute: [[-5.5, 4.9], [-2.0, 4.9], [1.0, 4.9], [-2.0, 4.9]],
  thermal: [[2.8, 1.5], [5.8, 1.5], [5.8, -2.5], [2.8, -2.5]],
  environmental: [[-5.0, -5.1], [0.0, -5.1], [4.0, -5.1], [0.0, -5.1]],
  resilience: [[3.2, 4.2], [7.2, 4.2], [7.2, 1.8], [3.2, 1.8]]
}

function WalkingAgentBot({ agent, path, speed = 0.2, showTags = true }) {
  const groupRef = useRef()
  const bodyRef = useRef()
  const headRef = useRef()
  const leftLegRef = useRef()
  const rightLegRef = useRef()
  const leftArmRef = useRef()
  const rightArmRef = useRef()
  const ringRef = useRef()
  const [msgIdx, setMsgIdx] = useState(0)
  const quotes = LIVE_QUOTES[agent.id] || [agent.liveStatus]

  useEffect(() => {
    const id = setInterval(() => {
      setMsgIdx((m) => (m + 1) % quotes.length)
    }, 3200 + (speed * 2000))
    return () => clearInterval(id)
  }, [quotes.length, speed])

  const segCount = path.length
  const totalLen = useMemo(() => {
    let sum = 0
    for (let i = 0; i < segCount; i++) {
      const a = path[i]
      const b = path[(i + 1) % segCount]
      sum += Math.hypot(b[0] - a[0], b[1] - a[1])
    }
    return sum || 1
  }, [path, segCount])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    const dist = (t * speed * 4.2) % totalLen
    let acc = 0
    let x = path[0][0]
    let z = path[0][1]
    let yaw = 0

    for (let i = 0; i < segCount; i++) {
      const a = path[i]
      const b = path[(i + 1) % segCount]
      const segLen = Math.hypot(b[0] - a[0], b[1] - a[1]) || 0.001
      if (acc + segLen >= dist) {
        const u = (dist - acc) / segLen
        x = a[0] + (b[0] - a[0]) * u
        z = a[1] + (b[1] - a[1]) * u
        yaw = Math.atan2(b[0] - a[0], b[1] - a[1])
        break
      }
      acc += segLen
    }

    groupRef.current.position.set(x, 0, z)
    groupRef.current.rotation.y = yaw

    const stride = t * 7.2
    const swing = Math.sin(stride) * 0.48
    if (bodyRef.current) bodyRef.current.position.y = Math.abs(Math.sin(stride)) * 0.045
    if (headRef.current) headRef.current.rotation.y = Math.sin(t * 1.4) * 0.22
    if (leftLegRef.current) leftLegRef.current.rotation.x = swing
    if (rightLegRef.current) rightLegRef.current.rotation.x = -swing
    if (leftArmRef.current) leftArmRef.current.rotation.x = -swing * 0.72
    if (rightArmRef.current) rightArmRef.current.rotation.x = swing * 0.72
    if (ringRef.current) ringRef.current.rotation.z = t * 1.4
  })

  return (
    <group ref={groupRef}>
      {/* Ground scanner halo */}
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.46, 32]} />
        <meshStandardMaterial color={agent.color} emissive={agent.color} emissiveIntensity={1.15} transparent opacity={0.6} />
      </mesh>
      <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.3, 24]} />
        <meshStandardMaterial color={agent.color} emissive={agent.color} emissiveIntensity={0.4} transparent opacity={0.18} />
      </mesh>

      {/* Articulated Body Group (subtle walk bob) */}
      <group ref={bodyRef}>
        {/* Left Leg + Boot */}
        <group ref={leftLegRef} position={[-0.12, 0.56, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.065, 0.28, 6, 10]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.28} />
          </mesh>
          <mesh position={[0, -0.46, 0.04]}>
            <boxGeometry args={[0.13, 0.09, 0.22]} />
            <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
          </mesh>
        </group>

        {/* Right Leg + Boot */}
        <group ref={rightLegRef} position={[0.12, 0.56, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.065, 0.28, 6, 10]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.28} />
          </mesh>
          <mesh position={[0, -0.46, 0.04]}>
            <boxGeometry args={[0.13, 0.09, 0.22]} />
            <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
          </mesh>
        </group>

        {/* Sleek Waist Joint */}
        <mesh position={[0, 0.58, 0]}>
          <cylinderGeometry args={[0.16, 0.14, 0.12, 16]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Tapered Pearl-White Chest Torso */}
        <mesh position={[0, 0.88, 0]} castShadow>
          <boxGeometry args={[0.42, 0.48, 0.26]} />
          <meshStandardMaterial color="#f1f5f9" metalness={0.4} roughness={0.22} />
        </mesh>
        {/* Glowing Core Ring */}
        <mesh position={[0, 0.9, 0.14]}>
          <cylinderGeometry args={[0.09, 0.09, 0.03, 18]} rotation={[Math.PI / 2, 0, 0]} />
          <meshStandardMaterial color={agent.color} emissive={agent.color} emissiveIntensity={1.8} />
        </mesh>
        {/* Back battery pack */}
        <mesh position={[0, 0.9, -0.16]}>
          <boxGeometry args={[0.26, 0.34, 0.1]} />
          <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.3} />
        </mesh>

        {/* Left Shoulder & Arm */}
        <group ref={leftArmRef} position={[-0.28, 1.04, 0]}>
          <mesh>
            <sphereGeometry args={[0.09, 14, 14]} />
            <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.055, 0.24, 6, 10]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.45} roughness={0.26} />
          </mesh>
          <mesh position={[0, -0.34, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.05, 12]} />
            <meshStandardMaterial color={agent.color} emissive={agent.color} emissiveIntensity={1.4} />
          </mesh>
        </group>

        {/* Right Shoulder & Arm */}
        <group ref={rightArmRef} position={[0.28, 1.04, 0]}>
          <mesh>
            <sphereGeometry args={[0.09, 14, 14]} />
            <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.055, 0.24, 6, 10]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.45} roughness={0.26} />
          </mesh>
          <mesh position={[0, -0.34, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.05, 12]} />
            <meshStandardMaterial color={agent.color} emissive={agent.color} emissiveIntensity={1.4} />
          </mesh>
        </group>

        {/* Articulated Helmet Head + Glossy Visor + Glowing Eye Bar */}
        <group ref={headRef} position={[0, 1.32, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.23, 20, 20]} />
            <meshStandardMaterial color="#f8fafc" metalness={0.38} roughness={0.2} />
          </mesh>
          {/* Dark glossy face visor */}
          <mesh position={[0, 0.01, 0.14]} scale={[1.05, 0.58, 0.6]}>
            <sphereGeometry args={[0.17, 16, 16]} />
            <meshStandardMaterial color="#0b1120" metalness={0.9} roughness={0.1} />
          </mesh>
          {/* Glowing agent-color eyes */}
          <mesh position={[-0.065, 0.015, 0.225]}>
            <boxGeometry args={[0.06, 0.032, 0.02]} />
            <meshStandardMaterial color={agent.color} emissive={agent.color} emissiveIntensity={2.0} />
          </mesh>
          <mesh position={[0.065, 0.015, 0.225]}>
            <boxGeometry args={[0.06, 0.032, 0.02]} />
            <meshStandardMaterial color={agent.color} emissive={agent.color} emissiveIntensity={2.0} />
          </mesh>
          {/* Subtle floating orbital halo above head */}
          <mesh ref={ringRef} position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.18, 0.014, 8, 28]} />
            <meshStandardMaterial color={agent.color} emissive={agent.color} emissiveIntensity={1.4} />
          </mesh>
        </group>
      </group>

      {/* Stylish dynamic floating speech bubble */}
      {showTags && (
        <Html position={[0, 2.22, 0]} center distanceFactor={13}>
          <div className="twx-bot-bubble" style={{ '--bot-col': agent.color }}>
            <div className="twx-bot-bubble-top">
              <span className="twx-bot-dot" />
              <span className="twx-bot-name">{agent.name.split(' ')[0]}</span>
            </div>
            <div className="twx-bot-bubble-msg">{quotes[msgIdx]}</div>
          </div>
        </Html>
      )}
    </group>
  )
}

export default function WalkingAgents3D({ showTags = true }) {
  return (
    <group>
      {AGENTS.map((agent, i) => (
        <WalkingAgentBot
          key={agent.id}
          agent={agent}
          path={PATROLS[agent.id] || PATROLS.observer}
          speed={0.2 + (i % 3) * 0.04}
          showTags={showTags}
        />
      ))}
    </group>
  )
}
