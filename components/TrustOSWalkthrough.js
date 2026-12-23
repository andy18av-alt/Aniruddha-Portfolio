'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BrainCircuit, Gavel, Network, Pause, Play, RotateCcw, UserRoundCheck, Zap } from 'lucide-react'
import { OptionalVideo } from './CaseStudyKit'

// A replay of the representative TKT-1001 investigation shown further down the TrustOS page.
// Every detail here comes from that page's own sample case.
const STEPS = [
  {
    key: 'Detect', icon: Zap, tone: 'text-cyan-300 bg-cyan-400/10',
    title: 'A suspicious signal enters TrustOS',
    body: 'Ticket TKT-1001: a customer alleges that AirPods Pro sold by SELLER-1004 are counterfeit electronics.',
    facts: [['Ticket', 'TKT-1001'], ['Type', 'Counterfeit electronics']],
  },
  {
    key: 'Investigate', icon: BrainCircuit, tone: 'text-sky-300 bg-sky-400/10',
    title: 'Evidence Intelligence gathers the signals',
    body: 'Customer allegations, seller history and marketplace indicators are pulled into one investigation-ready evidence set.',
    facts: [['Evidence signals', '5 behavioural indicators']],
  },
  {
    key: 'Reason', icon: Network, tone: 'text-violet-300 bg-violet-400/10',
    title: 'Policy, brand and risk agents evaluate independently',
    body: 'The Policy Compliance Engine maps signals to rules; the Brand Authentication Engine checks counterfeit indicators without treating weak signals as proof.',
    facts: [['Policy matches', '3 matched rules']],
  },
  {
    key: 'Deliberate', icon: Gavel, tone: 'text-amber-300 bg-amber-400/10',
    title: 'The Risk Council weighs competing evidence',
    body: 'Risk is high, but no direct, conclusive evidence of counterfeiting is found, so confidence stays medium.',
    facts: [['Risk score', '80 / 100 · High'], ['AI confidence', 'Medium']],
  },
  {
    key: 'Govern', icon: UserRoundCheck, tone: 'text-emerald-300 bg-emerald-400/10',
    title: 'The Decision Engine picks a governed path',
    body: 'No immediate enforcement. The case goes to manual Trust & Safety review with an auditable rationale, and human approval is required.',
    facts: [['Decision', 'Manual review'], ['Completed', '4.2 seconds']],
  },
]

const STEP_MS = 4200

export default function TrustOSWalkthrough() {
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    if (!playing) return
    timer.current = setTimeout(() => {
      if (i < STEPS.length - 1) setI(i + 1)
      else setPlaying(false)
    }, STEP_MS)
    return () => clearTimeout(timer.current)
  }, [playing, i])

  const play = () => {
    if (i === STEPS.length - 1) setI(0)
    setStarted(true)
    setPlaying(true)
  }

  const step = STEPS[i]
  const Icon = step.icon
  const done = !playing && started && i === STEPS.length - 1

  return (
    <section id="walkthrough" className="relative z-10 py-16 sm:py-24 border-t border-white/6">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="text-[10px] uppercase tracking-[0.28em] text-neutral-500">Walkthrough</div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.04em] text-white">Watch one investigation, <span className="serif italic font-normal text-neutral-400">step by step.</span></h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-500">A 20-second replay of the sample counterfeit case from the TrustOS demo. Press play, or pick a step.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={playing ? () => setPlaying(false) : play}
              className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-xs font-medium hover:bg-neutral-200 active:scale-[0.98] transition"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : done ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? 'Pause' : done ? 'Replay' : 'Play walkthrough'}
            </button>
          </div>
        </div>

        <div className="mt-6">
          <OptionalVideo src="/trustos-walkthrough.mp4" poster="/trustos-walkthrough-poster.jpg" title="TrustOS walkthrough video" />
        </div>

        <div className="mt-6 grid lg:grid-cols-[0.8fr_1.2fr] gap-5">
          <ol className="rounded-3xl border border-white/10 bg-white/[0.02] p-3 space-y-1" aria-label="Investigation steps">
            {STEPS.map((s, idx) => {
              const SIcon = s.icon
              const active = idx === i
              return (
                <li key={s.key}>
                  <button
                    type="button"
                    onClick={() => { setPlaying(false); setI(idx); setStarted(true) }}
                    aria-current={active ? 'step' : undefined}
                    className={`relative w-full overflow-hidden text-left rounded-2xl px-4 py-3 flex items-center gap-3 transition ${active ? 'bg-white/[0.07] border border-white/15' : 'border border-transparent hover:bg-white/[0.03]'}`}
                  >
                    <span className={`h-8 w-8 rounded-xl flex items-center justify-center ${s.tone}`}><SIcon className="w-4 h-4" /></span>
                    <span className="flex-1">
                      <span className="block text-[9px] uppercase tracking-[0.2em] text-neutral-600">0{idx + 1}</span>
                      <span className={`block text-sm ${active ? 'text-white' : 'text-neutral-400'}`}>{s.key}</span>
                    </span>
                    {active && playing && (
                      <motion.span
                        key={`bar-${i}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: STEP_MS / 1000, ease: 'linear' }}
                        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-white/40"
                      />
                    )}
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="relative rounded-3xl border border-white/10 bg-[#0b1020] p-7 sm:p-9 min-h-[300px] overflow-hidden" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3">
                  <span className={`h-11 w-11 rounded-2xl flex items-center justify-center ${step.tone}`}><Icon className="w-5 h-5" /></span>
                  <div>
                    <div className="text-[9px] uppercase tracking-[0.22em] text-neutral-500">Step {i + 1} of {STEPS.length} · {step.key}</div>
                    <h3 className="mt-1 text-lg sm:text-xl font-semibold text-white">{step.title}</h3>
                  </div>
                </div>
                <p className="mt-6 text-sm sm:text-[15px] leading-7 text-neutral-400 max-w-xl">{step.body}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  {step.facts.map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3">
                      <div className="text-[9px] uppercase tracking-[0.2em] text-neutral-500">{k}</div>
                      <div className="mt-1 text-sm font-medium text-neutral-200">{v}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
