'use client'

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye, FileCheck2, Gavel, Loader2, Play, RotateCcw, Scale, ShieldCheck, PenLine, Check, X as XIcon } from "lucide-react";
import { Reveal, trackEvent } from "./shared";
import { SAMPLE_CASES, DEMO_POLICIES } from "@/lib/caseRoom";

const TRUSTOS_DEMO = "https://risk-arbiter.lovable.app/";
const POLICY = Object.fromEntries(DEMO_POLICIES.map((p) => [p.id, p]));

const STAGES = [
  { key: 'evidence', name: 'Evidence Intelligence', role: 'Pulls the signals out of the case', icon: Eye, tone: 'text-cyan-300 bg-cyan-400/10' },
  { key: 'policy', name: 'Policy Compliance', role: 'Matches signals to policy rules', icon: Scale, tone: 'text-emerald-300 bg-emerald-400/10' },
  { key: 'authenticity', name: 'Authentication', role: 'Asks: is there actual proof?', icon: ShieldCheck, tone: 'text-violet-300 bg-violet-400/10' },
  { key: 'risk', name: 'Risk Council', role: 'Weighs risk and confidence separately', icon: Gavel, tone: 'text-amber-300 bg-amber-400/10' },
  { key: 'decision', name: 'Decision Engine', role: 'A fixed rule picks the governed path', icon: FileCheck2, tone: 'text-sky-300 bg-sky-400/10' },
];

const WEIGHT_STYLE = {
  strong: 'border-red-400/30 bg-red-400/10 text-red-200',
  moderate: 'border-amber-400/30 bg-amber-400/10 text-amber-200',
  weak: 'border-white/10 bg-white/[0.03] text-neutral-400',
};
const LEVEL_COLOR = { low: 'bg-emerald-400', medium: 'bg-amber-300', high: 'bg-orange-400', critical: 'bg-red-500' };
const PATH_STYLE = {
  good: 'border-emerald-400/25 bg-emerald-400/[0.06]',
  danger: 'border-red-400/25 bg-red-400/[0.06]',
  blue: 'border-sky-400/25 bg-sky-400/[0.06]',
};
const OVERRIDES = [
  'Remove the listing and warn the seller',
  'Suspend the seller pending documents',
  'Restrict returns for this customer',
  'Refund the customer, no seller action',
  'Close the case with no action',
];
const REVEAL_GAP = 750;

function StageBody({ k, out }) {
  if (!out) return null;
  if (k === 'evidence') {
    return (
      <div className="space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {out.signals?.map((s, i) => (
            <span key={i} className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11.5px] leading-snug ${WEIGHT_STYLE[s.weight]}`}>
              <span className="text-[9px] uppercase tracking-[0.14em] opacity-70">{s.weight}</span>{s.signal}
            </span>
          ))}
        </div>
        {out.summary && <p className="text-[12px] text-neutral-500">{out.summary}</p>}
      </div>
    );
  }
  if (k === 'policy') {
    return (
      <ul className="space-y-1.5">
        {out.matches?.length ? out.matches.map((m) => (
          <li key={m.id} className="text-[12.5px] text-neutral-300 leading-snug">
            <span className="font-mono text-[11px] text-emerald-300 mr-1.5">{m.id}</span>
            <span className="text-neutral-200">{POLICY[m.id]?.name}</span>
            <span className="text-neutral-500"> · {m.why}</span>
          </li>
        )) : <li className="text-[12.5px] text-neutral-500">No rule clearly applies.</li>}
      </ul>
    );
  }
  if (k === 'authenticity') {
    return (
      <p className="text-[12.5px] leading-relaxed text-neutral-300">
        <span className={`mr-2 inline-flex items-center rounded-full border px-2 h-5 text-[10px] uppercase tracking-[0.14em] ${out.conclusive ? 'border-red-400/30 text-red-200' : 'border-white/15 text-neutral-300'}`}>
          {out.conclusive ? 'Conclusive proof' : 'No conclusive proof'}
        </span>
        {out.finding}
      </p>
    );
  }
  if (k === 'risk') {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-semibold text-white tabular-nums">{out.score}<span className="text-sm text-neutral-500">/100</span></div>
          <div className="flex-1">
            <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: `${out.score}%` }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className={`h-full rounded-full ${LEVEL_COLOR[out.level]}`} />
            </div>
            <div className="mt-1.5 flex gap-3 text-[10.5px] uppercase tracking-[0.14em] text-neutral-400">
              <span>Risk · <span className="text-white">{out.level}</span></span>
              <span>Confidence · <span className="text-white">{out.confidence}</span></span>
            </div>
          </div>
        </div>
        {out.rationale && <p className="text-[12.5px] leading-relaxed text-neutral-400">{out.rationale}</p>}
      </div>
    );
  }
  if (k === 'decision') {
    return (
      <div className={`rounded-xl border p-3.5 ${PATH_STYLE[out.tone]}`}>
        <div className="text-[15px] font-semibold text-white">{out.path}</div>
        <p className="mt-1 text-[12.5px] leading-relaxed text-neutral-300">{out.detail}</p>
        <p className="mt-1.5 text-[11.5px] text-neutral-500">{out.humanStep}</p>
      </div>
    );
  }
  return null;
}

function ReviewerPanel({ caseId, data }) {
  const [mode, setMode] = useState(null); // 'approve' | 'override'
  const [action, setAction] = useState(OVERRIDES[0]);
  const [log, setLog] = useState(null);
  const decision = data.decision;
  const risk = data.risk;

  const sign = (choice) => {
    trackEvent('case_room_review', { case: caseId, choice: choice === 'approve' ? 'approve' : 'override' });
    setLog({
      at: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      choice: choice === 'approve' ? `Approved: ${decision.path}` : `Overrode to: ${action}`,
    });
  };

  if (log) {
    return (
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-[11.5px] leading-6 text-neutral-400">
        <div className="text-[9.5px] uppercase tracking-[0.2em] text-neutral-500 font-sans mb-1">Audit log · stays in your browser</div>
        <div><span className="text-neutral-600">time</span> {log.at}</div>
        <div><span className="text-neutral-600">case</span> {caseId}</div>
        <div><span className="text-neutral-600">ai</span> {decision.path} · risk {risk.level} ({risk.score}) · confidence {risk.confidence}</div>
        <div><span className="text-neutral-600">reviewer</span> you</div>
        <div className="text-emerald-300"><span className="text-neutral-600">decision</span> {log.choice}</div>
        <p className="mt-2 font-sans text-[11.5px] text-neutral-500">That is the TrustOS principle: the AI prepares the case, a person owns the consequential call, and both are on the record.</p>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-white/12 bg-white/[0.03] p-4">
      <div className="text-[13px] text-white font-medium">You&apos;re the reviewer. What&apos;s your call?</div>
      <p className="mt-1 text-[12px] text-neutral-500">Approve the recommendation, or override it the way an analyst would.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => sign('approve')} className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white text-black text-[12px] font-medium hover:bg-neutral-200 transition">
          <Check className="w-3.5 h-3.5" /> Approve recommendation
        </button>
        <button type="button" onClick={() => setMode(mode === 'override' ? null : 'override')} className={`inline-flex items-center gap-1.5 h-9 px-4 rounded-full border text-[12px] font-medium transition ${mode === 'override' ? 'border-white/30 bg-white/10 text-white' : 'border-white/15 text-neutral-200 hover:border-white/30'}`}>
          <XIcon className="w-3.5 h-3.5" /> Override
        </button>
      </div>
      {mode === 'override' && (
        <div className="mt-3 flex flex-col sm:flex-row gap-2">
          <label htmlFor="override-action" className="sr-only">Override action</label>
          <select id="override-action" value={action} onChange={(e) => setAction(e.target.value)} className="flex-1 h-9 rounded-xl bg-[#111] border border-white/12 px-3 text-[12px] text-neutral-200 focus:outline-none focus:border-white/30">
            {OVERRIDES.map((o) => <option key={o}>{o}</option>)}
          </select>
          <button type="button" onClick={() => sign('override')} className="h-9 px-4 rounded-full border border-white/20 text-[12px] text-white hover:bg-white/10 transition">Sign off</button>
        </div>
      )}
    </motion.div>
  );
}

export default function CaseRoom() {
  const [pick, setPick] = useState(SAMPLE_CASES[0].id);
  const [custom, setCustom] = useState('');
  const [status, setStatus] = useState('idle'); // idle | running | done | error
  const [data, setData] = useState({});
  const [meta, setMeta] = useState({});
  const [error, setError] = useState('');
  const [runId, setRunId] = useState(0);
  const lastReveal = useRef(0);
  const timers = useRef([]);
  const runRef = useRef(0);
  const pipelineRef = useRef(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Show each stage at least REVEAL_GAP after the previous one, so cached runs still
  // read as agents finishing one after another.
  const reveal = (myRun, fn) => {
    const now = Date.now();
    const at = Math.max(now, lastReveal.current + REVEAL_GAP);
    lastReveal.current = at;
    timers.current.push(setTimeout(() => { if (runRef.current === myRun) fn(); }, at - now));
  };

  // Switching cases clears the previous result, so an old run never shows under a new case id.
  const selectCase = (id) => {
    if (id === pick) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    runRef.current += 1;
    setRunId(runRef.current);
    setData({});
    setMeta({});
    setError('');
    setStatus('idle');
    setPick(id);
  };

  const run = async () => {
    if (status === 'running') return;
    const isCustom = pick === 'custom';
    if (isCustom && custom.trim().length < 40) {
      setError('Describe the case in at least 40 characters: what happened, who is involved and what evidence there is.');
      setStatus('error');
      return;
    }
    timers.current.forEach(clearTimeout);
    timers.current = [];
    runRef.current += 1;
    const myRun = runRef.current;
    setRunId(myRun);
    setData({});
    setMeta({});
    setError('');
    setStatus('running');
    lastReveal.current = Date.now();
    trackEvent('case_room_run', { case: isCustom ? 'custom' : pick });
    // On phones the pipeline sits below the picker: bring it into view so the run is seen.
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      window.setTimeout(() => pipelineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    }

    try {
      const res = await fetch('/api/case-room', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isCustom ? { custom: custom.trim() } : { caseId: pick }),
      });
      if (!res.ok || !res.body) {
        const info = await res.json().catch(() => ({}));
        throw new Error(info.error || 'The run could not start. Please try again.');
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = '';
      for (;;) {
        if (runRef.current !== myRun) { reader.cancel().catch(() => {}); break; }
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        let nl;
        while ((nl = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, nl).trim();
          buf = buf.slice(nl + 1);
          if (!line) continue;
          let ev;
          try { ev = JSON.parse(line); } catch { continue; }
          if (ev.stage === 'error') {
            reveal(myRun, () => { setError(ev.error); setStatus('error'); });
          } else if (ev.stage === 'done') {
            reveal(myRun, () => { setMeta(ev); setStatus('done'); });
          } else {
            reveal(myRun, () => setData((d) => ({ ...d, [ev.stage]: ev.output })));
          }
        }
      }
    } catch (err) {
      if (runRef.current !== myRun) return;
      setError(err.message);
      setStatus('error');
    }
  };

  const activeCase = SAMPLE_CASES.find((c) => c.id === pick);
  const caseLabel = pick === 'custom' ? 'CUSTOM' : pick;
  const firstPending = STAGES.findIndex((s) => !data[s.key]);

  return (
    <section id="case-room" className="relative py-24 lg:py-32 border-t border-white/5 overflow-hidden">
      <div className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[620px] rounded-full bg-emerald-500/[0.05] blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-neutral-400 font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
            <span>Live demo · TrustOS case room</span>
          </div>
        </Reveal>
        <div className="mt-6 grid lg:grid-cols-12 gap-8 items-end">
          <Reveal className="lg:col-span-7" delay={0.04}>
            <h2 className="font-display text-4xl lg:text-5xl tracking-[-0.04em] text-white leading-[1.05]">
              Run a Trust &amp; Safety investigation. <span className="serif italic font-normal text-neutral-300">Then make the call.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}>
            <p className="text-[14px] leading-relaxed text-neutral-400">
              Five agents from the TrustOS design work the case live on this page. High risk alone never triggers enforcement: a fixed rule weighs risk against proof, and a person signs off.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-6">
          {/* Case picker */}
          <div className="lg:col-span-5 space-y-3">
            <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">1 · Pick a case</div>
            {SAMPLE_CASES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => selectCase(c.id)}
                aria-pressed={pick === c.id}
                className={`w-full text-left rounded-2xl border p-4 transition ${pick === c.id ? 'border-white/25 bg-white/[0.05]' : 'border-white/8 bg-white/[0.015] hover:border-white/15'}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-neutral-500">{c.kind}</span>
                  <span className="font-mono text-[10.5px] text-neutral-600">{c.id}</span>
                </div>
                <div className="mt-1.5 text-[14px] text-white font-medium">{c.title}</div>
                <div className="mt-1 text-[12.5px] text-neutral-400 leading-snug">{c.blurb}</div>
              </button>
            ))}
            <button
              type="button"
              onClick={() => selectCase('custom')}
              aria-pressed={pick === 'custom'}
              className={`w-full text-left rounded-2xl border border-dashed p-4 transition ${pick === 'custom' ? 'border-white/30 bg-white/[0.05]' : 'border-white/12 hover:border-white/25'}`}
            >
              <div className="flex items-center gap-2 text-[13.5px] text-white"><PenLine className="w-3.5 h-3.5" /> Write your own case</div>
              <div className="mt-1 text-[12px] text-neutral-500">Describe a marketplace risk in a few lines.</div>
            </button>
            {pick === 'custom' && (
              <div>
                <label htmlFor="case-custom" className="sr-only">Your case</label>
                <textarea
                  id="case-custom"
                  value={custom}
                  onChange={(e) => setCustom(e.target.value)}
                  rows={4}
                  maxLength={700}
                  placeholder="e.g. A seller with 3 weeks of history sells 200 units of a premium perfume at half price; 5 buyers report a weak scent and different packaging…"
                  className="w-full resize-y rounded-2xl bg-white/[0.03] border border-white/10 px-4 py-3 text-[13px] leading-relaxed text-white placeholder-neutral-600 focus:outline-none focus:border-white/30"
                />
                <div className="mt-1 text-right text-[10.5px] text-neutral-600 tabular-nums">{custom.length} / 700</div>
              </div>
            )}

            <button
              type="button"
              onClick={run}
              disabled={status === 'running'}
              className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-full bg-white text-black text-[13px] font-medium hover:bg-neutral-200 active:scale-[0.99] disabled:opacity-60 transition"
            >
              {status === 'running' ? <Loader2 className="w-4 h-4 animate-spin" /> : status === 'done' ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {status === 'running' ? 'Agents working…' : status === 'done' ? 'Run again' : 'Run the investigation'}
            </button>
            <p className="text-[11px] leading-relaxed text-neutral-600">
              Sample cases and the policy library are synthetic, written for this demo. No real seller or customer data. Runs live on open AI models.
            </p>
          </div>

          {/* Pipeline */}
          <div className="lg:col-span-7">
            <div ref={pipelineRef} className="scroll-mt-20 rounded-3xl border border-white/10 bg-[#0b0f19] p-5 sm:p-6" aria-live="polite">
              <div className="flex items-center justify-between gap-3">
                <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">2 · Watch the agents · <span className="font-mono normal-case tracking-normal text-neutral-400">{caseLabel}</span></div>
                {status === 'done' && (
                  <span className="text-[10.5px] text-neutral-500">
                    {meta.recorded ? 'Recorded run' : meta.cached ? 'Replayed from a recent live run' : `Live · ${(meta.ms / 1000).toFixed(1)} s`}
                  </span>
                )}
              </div>

              {status === 'idle' && activeCase && (
                <div className="mt-4 rounded-2xl border border-white/8 bg-white/[0.02] p-4 text-[12.5px] leading-relaxed text-neutral-400">
                  <div className="text-[9.5px] uppercase tracking-[0.2em] text-neutral-600 mb-1.5">Case file</div>
                  {activeCase.signal}
                </div>
              )}

              <ol className="mt-4 space-y-2.5">
                {STAGES.map((s, idx) => {
                  const out = data[s.key];
                  const running = status === 'running' && idx === firstPending;
                  const Icon = s.icon;
                  if (status === 'idle') {
                    return (
                      <li key={s.key} className="flex items-center gap-3 rounded-2xl border border-white/6 px-3.5 py-2.5">
                        <span className={`h-8 w-8 rounded-xl flex items-center justify-center ${s.tone} opacity-60`}><Icon className="w-4 h-4" /></span>
                        <div><div className="text-[13px] text-neutral-300">{s.name}</div><div className="text-[11px] text-neutral-600">{s.role}</div></div>
                      </li>
                    );
                  }
                  return (
                    <li key={`${runId}-${s.key}`} className={`rounded-2xl border px-3.5 py-3 transition-colors ${out ? 'border-white/12 bg-white/[0.025]' : running ? 'border-white/15' : 'border-white/6 opacity-50'}`}>
                      <div className="flex items-center gap-3">
                        <span className={`h-8 w-8 shrink-0 rounded-xl flex items-center justify-center ${s.tone}`}>
                          {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <Icon className="w-4 h-4" />}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="text-[13px] text-white">{s.name}{s.key === 'decision' && <span className="ml-2 text-[9.5px] uppercase tracking-[0.14em] text-neutral-500">rule, not AI</span>}</div>
                          <div className="text-[11px] text-neutral-500">{running ? 'Working…' : out ? s.role : 'Waiting'}</div>
                        </div>
                        {out && <Check className="w-4 h-4 text-emerald-400" />}
                      </div>
                      <AnimatePresence>
                        {out && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.35 }} className="overflow-hidden">
                            <div className="pt-3 pl-11"><StageBody k={s.key} out={out} /></div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ol>

              {status === 'error' && (
                <div role="alert" className="mt-4 rounded-2xl border border-red-400/20 bg-red-400/[0.05] p-4 text-[12.5px] text-red-200">{error}</div>
              )}

              {status === 'done' && data.decision && (
                <div className="mt-4"><ReviewerPanel key={runId} caseId={caseLabel} data={data} /></div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px]">
              <a href={TRUSTOS_DEMO} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('demo_launch', { product: 'TrustOS', from: 'case-room' })} className="inline-flex items-center gap-1 text-neutral-300 hover:text-white link-underline">
                Open the full TrustOS demo <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a href="/case-studies/trustos" className="inline-flex items-center gap-1 text-neutral-400 hover:text-white link-underline">
                How TrustOS is designed <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
