'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

// =============== Reading progress rail (top of case-study pages) ===============
export function ReadingProgress({ color = 'bg-white' }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`fixed top-0 left-0 right-0 z-50 h-[2px] origin-left ${color}`}
    />
  )
}

// =============== One case-study format ===============
// Same four blocks on every case page: Problem, My role, What I built, Result, plus a "Built with" strip.
export function CaseSummary({ items, builtWith = [], accent = 'text-neutral-400' }) {
  return (
    <section aria-label="Case study summary" className="relative z-10 py-14 sm:py-20 border-t border-white/6">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="text-[10px] uppercase tracking-[0.28em] text-neutral-500">At a glance</div>
        <dl className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-3xl border border-white/8 bg-white/8">
          {items.map(([title, body]) => (
            <div key={title} className="bg-[#080b14] p-6 sm:p-7">
              <dt className={`text-[10px] uppercase tracking-[0.22em] ${accent}`}>{title}</dt>
              <dd className="mt-4 text-[14px] leading-[1.7] text-neutral-300">{body}</dd>
            </div>
          ))}
        </dl>
        {builtWith.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-500 mr-1">Built with</span>
            {builtWith.map((t) => (
              <span key={t} className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[11px] text-neutral-300">{t}</span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// =============== Optional video slot ===============
// Shows the video only once the file exists in /public, so the page never shows a broken player.
export function OptionalVideo({ src, poster, title }) {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    let alive = true
    fetch(src, { method: 'HEAD' })
      .then((r) => { if (alive && r.ok && (r.headers.get('content-type') || '').startsWith('video')) setOk(true) })
      .catch(() => {})
    return () => { alive = false }
  }, [src])
  if (!ok) return null
  return (
    <video
      controls
      preload="none"
      playsInline
      poster={poster}
      className="w-full aspect-video rounded-3xl border border-white/10 bg-black"
      aria-label={title}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}
