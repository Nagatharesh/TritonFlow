import React from 'react'

export default function TritonLogo({ size = 34 }) {
  // 6 orbiting specialist agent nodes around the central deterministic kernel
  const nodes = [
    { x: 20, y: 7.5, c: '#22D3EE' },   // Observer (Cyan)
    { x: 30.8, y: 13.7, c: '#60A5FA' }, // Predictive (Blue)
    { x: 30.8, y: 26.3, c: '#A78BFA' }, // Compute (Purple)
    { x: 20, y: 32.5, c: '#FBBF24' },   // Thermal (Amber)
    { x: 9.2, y: 26.3, c: '#4ADE80' },  // Environmental (Green)
    { x: 9.2, y: 13.7, c: '#F472B6' }   // Resilience (Pink)
  ]

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="TritonFlow Agentic OS Logo"
    >
      <defs>
        <linearGradient id="tf-os-bg" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0E1726" />
          <stop offset="100%" stopColor="#060B12" />
        </linearGradient>
      </defs>

      {/* Outer OS boundary hexagon */}
      <path
        d="M20 2.5L35 11.2V28.8L20 37.5L5 28.8V11.2L20 2.5Z"
        fill="url(#tf-os-bg)"
        stroke="rgba(237,242,247,0.22)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Orbital bus connecting the 6 agents */}
      <circle
        cx="20"
        cy="20"
        r="12.5"
        stroke="rgba(237,242,247,0.18)"
        strokeWidth="1"
        strokeDasharray="2 2.2"
      />

      {/* Spokes: proposals flowing from agents to central kernel */}
      {nodes.map((n, i) => (
        <line
          key={`l-${i}`}
          x1={n.x}
          y1={n.y}
          x2="20"
          y2="20"
          stroke={n.c}
          strokeOpacity="0.45"
          strokeWidth="1.1"
        />
      ))}

      {/* Central deterministic OS kernel */}
      <circle cx="20" cy="20" r="5" fill="#080B10" stroke="#EDF2F7" strokeWidth="1.8" />
      <circle cx="20" cy="20" r="2" fill="#22D3EE" />

      {/* 6 specialist agent nodes in their exact colors */}
      {nodes.map((n, i) => (
        <circle key={`n-${i}`} cx={n.x} cy={n.y} r="2.2" fill={n.c} />
      ))}
    </svg>
  )
}
