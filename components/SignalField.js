'use client'

import { useEffect, useRef } from 'react'

// Visual signature: "signal from noise".
// Points start as drifting noise and settle onto the page grid, the way an investigation
// turns scattered signals into an ordered case. A few points are signals (green); once
// settled they link to nearby signals, like evidence being connected. Moving the pointer
// stirs the field back into noise, and it settles again.
// Lightweight canvas: pauses off-screen and in background tabs, static under reduced motion.

const GRID = 64

export default function SignalField({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, dpr = 1, pts = [], raf = 0, visible = true, start = performance.now()
    const pointer = { x: -9999, y: -9999, active: false }

    // Deterministic pseudo-random so the settled pattern is the same on every visit.
    let seed = 7
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 }

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width; h = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed = 7
      const cols = Math.floor(w / GRID), rows = Math.floor(h / GRID)
      const count = Math.min(w < 640 ? 70 : 170, cols * rows)
      const used = new Set()
      pts = []
      for (let i = 0; i < count; i++) {
        let c, r, k, tries = 0
        do { c = 1 + Math.floor(rand() * Math.max(1, cols - 1)); r = 1 + Math.floor(rand() * Math.max(1, rows - 1)); k = `${c}:${r}`; tries++ } while (used.has(k) && tries < 20)
        used.add(k)
        const tx = c * GRID, ty = r * GRID
        pts.push({
          tx, ty,
          x: rand() * w, y: rand() * h,
          ph: rand() * Math.PI * 2, sp: 0.4 + rand() * 0.8, amp: 24 + rand() * 60,
          signal: rand() < 0.07,
          stir: 0,
        })
      }
    }

    const draw = (now) => {
      const t = (now - start) / 1000
      // Settle over ~3.5 s after load, eased.
      const settle = reduced ? 1 : Math.min(1, Math.max(0, (t - 0.4) / 3.5))
      const ease = 1 - Math.pow(1 - settle, 3)
      ctx.clearRect(0, 0, w, h)

      const signals = []
      for (const p of pts) {
        // Pointer stirs nearby points back into noise.
        if (pointer.active) {
          const dx = p.tx - pointer.x, dy = p.ty - pointer.y
          const d2 = dx * dx + dy * dy
          if (d2 < 150 * 150) p.stir = Math.min(1, p.stir + 0.08 * (1 - Math.sqrt(d2) / 150))
        }
        p.stir *= 0.965
        const order = ease * (1 - p.stir)
        const nx = p.tx + Math.cos(t * p.sp + p.ph) * p.amp
        const ny = p.ty + Math.sin(t * p.sp * 1.3 + p.ph) * p.amp
        const gx = nx + (p.tx - nx) * order
        const gy = ny + (p.ty - ny) * order
        p.x += (gx - p.x) * (reduced ? 1 : 0.08)
        p.y += (gy - p.y) * (reduced ? 1 : 0.08)
        p.order = order

        if (p.signal) signals.push(p)
        else {
          ctx.fillStyle = `rgba(255,255,255,${0.07 + 0.16 * order})`
          ctx.fillRect(p.x - 1, p.y - 1, 2, 2)
        }
      }

      // Evidence links between settled signals that sit close together.
      ctx.lineWidth = 1
      for (let i = 0; i < signals.length; i++) {
        for (let j = i + 1; j < signals.length; j++) {
          const a = signals[i], b = signals[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d = Math.sqrt(dx * dx + dy * dy)
          const strength = Math.min(a.order, b.order)
          if (d < GRID * 4.2 && strength > 0.6) {
            ctx.strokeStyle = `rgba(52,211,153,${0.22 * (strength - 0.6) / 0.4 * (1 - d / (GRID * 4.2))})`
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }
      for (const p of signals) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 2 + p.ph)
        ctx.fillStyle = `rgba(52,211,153,${0.35 + 0.45 * p.order})`
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.8 + p.order * 0.8, 0, Math.PI * 2); ctx.fill()
        if (p.order > 0.8) {
          ctx.strokeStyle = `rgba(52,211,153,${0.12 * pulse})`
          ctx.beginPath(); ctx.arc(p.x, p.y, 6 + pulse * 4, 0, Math.PI * 2); ctx.stroke()
        }
      }
    }

    const loop = (now) => {
      draw(now)
      if (!reduced && visible && !document.hidden) raf = requestAnimationFrame(loop)
      else raf = 0
    }
    const kick = () => { if (!raf && !reduced && visible && !document.hidden) raf = requestAnimationFrame(loop) }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left; pointer.y = e.clientY - rect.top
      pointer.active = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= w && pointer.y <= h
    }
    const onLeave = () => { pointer.active = false }
    const onResize = () => { build(); draw(performance.now()); kick() }

    build()
    draw(performance.now())
    if (!reduced) {
      raf = requestAnimationFrame(loop)
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerleave', onLeave)
      document.addEventListener('visibilitychange', kick)
    }
    window.addEventListener('resize', onResize)
    const io = new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting ?? true; kick() })
    io.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', kick)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />
}
