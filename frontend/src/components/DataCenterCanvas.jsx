import React, { useEffect, useRef } from 'react'

export default function DataCenterCanvas({ mode = 'hybrid' }) {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let rafId
    let t = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 2
      }
    }
    canvas.addEventListener('mousemove', onMove)

    const iso = (x, y, z, cx, cy) => {
      const px = (x - y) * 30 + mouseRef.current.x * 12
      const py = (x + y) * 16 - z * 28 + mouseRef.current.y * 8
      return [cx + px, cy + py]
    }

    const drawBox = (x, y, z, w, d, h, topCol, leftCol, rightCol, strokeCol, cx, cy) => {
      const p000 = iso(x, y, z, cx, cy)
      const p100 = iso(x + w, y, z, cx, cy)
      const p110 = iso(x + w, y + d, z, cx, cy)
      const p010 = iso(x, y + d, z, cx, cy)
      const p001 = iso(x, y, z + h, cx, cy)
      const p101 = iso(x + w, y, z + h, cx, cy)
      const p111 = iso(x + w, y + d, z + h, cx, cy)
      const p011 = iso(x, y + d, z + h, cx, cy)

      // Top
      ctx.beginPath()
      ctx.moveTo(...p001)
      ctx.lineTo(...p101)
      ctx.lineTo(...p111)
      ctx.lineTo(...p011)
      ctx.closePath()
      ctx.fillStyle = topCol
      ctx.fill()
      if (strokeCol) { ctx.strokeStyle = strokeCol; ctx.lineWidth = 0.8; ctx.stroke() }

      // Left face (y+d)
      ctx.beginPath()
      ctx.moveTo(...p010)
      ctx.lineTo(...p110)
      ctx.lineTo(...p111)
      ctx.lineTo(...p011)
      ctx.closePath()
      ctx.fillStyle = leftCol
      ctx.fill()
      if (strokeCol) ctx.stroke()

      // Right face (x+w)
      ctx.beginPath()
      ctx.moveTo(...p100)
      ctx.lineTo(...p110)
      ctx.lineTo(...p111)
      ctx.lineTo(...p101)
      ctx.closePath()
      ctx.fillStyle = rightCol
      ctx.fill()
      if (strokeCol) ctx.stroke()
    }

    // Moving coolant / data packets
    const packets = Array.from({ length: 26 }, (_, i) => ({
      lane: i % 4,
      pos: Math.random(),
      speed: 0.004 + Math.random() * 0.004
    }))

    const palette = {
      wet: { flow: '#00E5FF', glow: 'rgba(0, 229, 255, 0.14)', rackTop: '#0d2b3b', rackLed: '#00E5FF', fanSpeed: 0.06 },
      dry: { flow: '#FF9F43', glow: 'rgba(255, 159, 67, 0.14)', rackTop: '#332018', rackLed: '#FF9F43', fanSpeed: 0.14 },
      hybrid: { flow: '#10F5A0', glow: 'rgba(16, 245, 160, 0.14)', rackTop: '#0c2c26', rackLed: '#10F5A0', fanSpeed: 0.09 }
    }

    const render = () => {
      t += 1
      const w = canvas.getBoundingClientRect().width
      const h = canvas.getBoundingClientRect().height
      ctx.clearRect(0, 0, w, h)

      const cx = w * 0.5
      const cy = h * 0.36
      const p = palette[mode] || palette.hybrid

      // Base glowing platform
      drawBox(-4.6, -3.2, -0.35, 9.2, 7.2, 0.35, '#0b1523', '#070f1a', '#060c16', 'rgba(0,229,255,0.18)', cx, cy)

      // Subtle isometric floor grid
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.08)'
      ctx.lineWidth = 1
      for (let gx = -4; gx <= 4; gx += 1) {
        const a = iso(gx, -3, 0, cx, cy)
        const b = iso(gx, 3.8, 0, cx, cy)
        ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke()
      }
      for (let gy = -3; gy <= 3.8; gy += 1) {
        const a = iso(-4.2, gy, 0, cx, cy)
        const b = iso(4.2, gy, 0, cx, cy)
        ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke()
      }

      // Cooling Units (back row)
      const coolers = [
        { x: -3.6, y: -2.4, label: 'CU-1', status: 'ok' },
        { x: -1.1, y: -2.4, label: 'CU-2', status: 'ok' },
        { x: 1.4, y: -2.4, label: 'CU-3', status: 'maint' }
      ]
      coolers.forEach((c, idx) => {
        const isMaint = c.status === 'maint'
        drawBox(
          c.x, c.y, 0, 1.8, 1.3, 1.5,
          isMaint ? '#2e161d' : '#102436',
          isMaint ? '#1f0f15' : '#0a1926',
          isMaint ? '#180b10' : '#08131d',
          isMaint ? 'rgba(244,63,94,0.6)' : 'rgba(0,229,255,0.38)',
          cx, cy
        )
        // Animated spinning fan on top of cooling unit
        const [fx, fy] = iso(c.x + 0.9, c.y + 0.65, 1.53, cx, cy)
        ctx.save()
        ctx.translate(fx, fy)
        ctx.scale(1, 0.55)
        ctx.beginPath()
        ctx.arc(0, 0, 14, 0, Math.PI * 2)
        ctx.strokeStyle = isMaint ? '#f43f5e' : p.flow
        ctx.lineWidth = 1.4
        ctx.stroke()
        const angle = isMaint ? 0.3 : t * p.fanSpeed + idx
        for (let b = 0; b < 4; b++) {
          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.lineTo(Math.cos(angle + (b * Math.PI) / 2) * 12, Math.sin(angle + (b * Math.PI) / 2) * 12)
          ctx.strokeStyle = isMaint ? 'rgba(244,63,94,0.5)' : p.flow
          ctx.lineWidth = 2.2
          ctx.stroke()
        }
        ctx.restore()
      })

      // Pipes + Moving coolant/airflow particles
      const lanes = [-2.7, -0.2, 1.2, 2.6]
      lanes.forEach((lx) => {
        const start = iso(lx, -1.1, 0.12, cx, cy)
        const end = iso(lx, 2.8, 0.12, cx, cy)
        ctx.beginPath()
        ctx.moveTo(...start)
        ctx.lineTo(...end)
        ctx.strokeStyle = p.glow
        ctx.lineWidth = 3
        ctx.stroke()
      })

      packets.forEach((pk) => {
        pk.pos = (pk.pos + pk.speed * (mode === 'dry' ? 1.5 : 1)) % 1
        const lx = lanes[pk.lane]
        const py = -1.1 + pk.pos * 3.9
        const [px, pz] = iso(lx, py, 0.14, cx, cy)
        ctx.beginPath()
        ctx.arc(px, pz, 3, 0, Math.PI * 2)
        ctx.fillStyle = p.flow
        ctx.fill()
      })

      // 4 Server Racks (2 Critical + 2 Flexible)
      const racks = [
        { x: -3.5, y: 0.9, h: 2.35, crit: true },
        { x: -2.0, y: 0.9, h: 2.35, crit: true },
        { x: -0.3, y: 0.9, h: 1.95, crit: false },
        { x: 1.1, y: 0.9, h: 1.95, crit: false }
      ]
      racks.forEach((r, ri) => {
        const bob = Math.sin(t * 0.03 + ri) * 0.03
        drawBox(
          r.x, r.y, 0, 1.0, 1.4, r.h + bob,
          r.crit ? p.rackTop : '#101d2e',
          '#09131f',
          '#070e18',
          r.crit ? 'rgba(0,229,255,0.45)' : 'rgba(16,245,160,0.32)',
          cx, cy
        )
        // Blinking LED blade bars
        for (let lv = 0.35; lv < r.h - 0.2; lv += 0.35) {
          const [lx, ly] = iso(r.x + 0.15, r.y + 1.42, lv + bob, cx, cy)
          const [rx, ry] = iso(r.x + 0.85, r.y + 1.42, lv + bob, cx, cy)
          const pulse = (Math.sin(t * 0.08 + ri * 2 + lv * 5) + 1) / 2
          ctx.beginPath()
          ctx.moveTo(lx, ly)
          ctx.lineTo(rx, ry)
          ctx.strokeStyle = r.crit ? p.rackLed : '#34d399'
          ctx.globalAlpha = 0.35 + pulse * 0.65
          ctx.lineWidth = 2.2
          ctx.stroke()
          ctx.globalAlpha = 1
        }
      })

      // Battery / Thermal Storage Column (right side)
      const soc = mode === 'hybrid' ? 0.72 : mode === 'dry' ? 0.54 : 0.85
      drawBox(2.8, 0.7, 0, 1.1, 1.6, 2.2, '#0c2321', '#081717', '#061212', 'rgba(16,245,160,0.55)', cx, cy)
      drawBox(2.9, 0.8, 0.1, 0.9, 1.4, soc * 1.9, '#10F5A0', '#0bb578', '#089161', null, cx, cy)

      // Simple clear labels so anyone understands the 3D scene immediately
      ctx.font = '500 11px "JetBrains Mono", monospace'
      ctx.textAlign = 'center'
      const drawLabel = (lx, ly, lz, text, col) => {
        const [tx, ty] = iso(lx, ly, lz, cx, cy)
        ctx.fillStyle = col
        ctx.fillText(text, tx, ty)
      }
      drawLabel(-1.2, 2.8, 0.2, 'Servers', '#cbd5e1')
      drawLabel(-1.5, -2.5, 2.0, 'Coolers', '#94a3b8')
      drawLabel(2.3, -1.75, 2.0, 'Offline', '#f43f5e')
      drawLabel(3.35, 1.5, 2.55, `Battery ${Math.round(soc * 100)}%`, '#4ade80')

      rafId = requestAnimationFrame(render)
    }

    render()
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', onMove)
    }
  }, [mode])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '380px', display: 'block', cursor: 'crosshair' }}
      aria-label="Interactive animated 3D isometric data centre visualization"
    />
  )
}
