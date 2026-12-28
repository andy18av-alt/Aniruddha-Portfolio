'use client'

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Reveal, Eyebrow, trackEvent } from "./shared";

// =============== SCALE METRICS ===============
// Each tile opens to three short lines. The wording comes from the documented
// stories in lib/knowledgeBase.js (star_frameworks) and the career facts; no new figures.
// The three number tiles lead; the two word tiles ("secondary") sit in a quieter second row.
const METRICS = [
  {
    key: 'years', value: '13+', label: 'Years Experience', sub: 'Enterprise scale · commerce · AI',
    story: [
      ['Where', '11 years at Flipkart, July 2015 to July 2026, after retail operations at Bharat Petroleum (2010 to 2012).'],
      ['Scope', 'Post-order experience, returns, Gross-to-Net, Trust & Safety design and marketplace policy.'],
      ['Now', 'Applying AI to operations, with working prototypes such as TrustOS and EVA.'],
    ],
  },
  {
    key: '80cr', value: '₹80Cr+', label: 'Business Impact', sub: 'Realized across programs',
    story: [
      ['Problem', 'Marketplace economics needed systematic improvement across returns, risk, policy and operations.'],
      ['What I changed', 'Connected customer experience, returns, policy and operational mechanisms, working with Product, Engineering, Analytics, Finance and Business.'],
      ['Result', '₹80Cr+ business impact realized across the portfolio of programs.'],
    ],
  },
  {
    key: 'g2n', value: '250+', label: 'bps G2N Improvement', sub: 'Gross‑to‑Net optimization',
    story: [
      ['Problem', 'Gross-to-Net had to improve while balancing customer experience, returns, risk and operations.'],
      ['What I changed', 'Prioritized interventions through structured problem decomposition and data, and built scalable mechanisms instead of one-off fixes.'],
      ['Result', 'Marketplace Gross-to-Net improved by 250+ bps.'],
    ],
  },
  {
    key: 'returns', value: 'Millions', secondary: true, label: 'Customers Impacted', sub: 'Trust · CX · Reverse logistics',
    story: [
      ['Problem', 'The post-order and returns journey carried defects that hurt both customers and business economics.'],
      ['What I changed', 'Redesigned customer-facing and operational returns mechanisms, using data to find experience defects and failure points.'],
      ['Result', 'Returns experience score up 100+ bps; returns imperfections down 1,200+ ppm.'],
    ],
  },
  {
    key: 'enterprise', value: 'Enterprise', secondary: true, label: 'AI · Product · Operations', sub: 'Cross‑functional leadership',
    story: [
      ['Charters', 'Smartchecks personalization, Rules Platform migration, Perfect Order Experience and hyperlocal expansion.'],
      ['Working with', 'Product, Engineering, Analytics, Operations, Finance and Business teams.'],
      ['One result', 'Policy deployment turnaround improved from 7 days to 24 hours.'],
    ],
  },
];

function MetricTile({ m, i }) {
  const [open, setOpen] = useState(false);
  const panelId = `impact-story-${i}`;
  // Ask AI citations can point at a tile: open its story when that happens.
  useEffect(() => {
    const onFocus = (e) => { if (e.detail?.id === `src-impact-${m.key}`) setOpen(true); };
    window.addEventListener('source:focus', onFocus);
    return () => window.removeEventListener('source:focus', onFocus);
  }, [m.key]);
  return (
    <div id={`src-impact-${m.key}`} className={`bg-[#0a0a0a] h-full flex flex-col justify-between group hover:bg-[#0d0d0d] transition-colors ${m.secondary ? 'p-6 lg:p-7 min-h-[170px] lg:min-h-[190px]' : 'p-7 lg:p-8 min-h-[200px] lg:min-h-[250px]'}`}>
      <div className="text-[10px] uppercase tracking-[0.22em] text-neutral-500 tabular-nums">
        {String(i + 1).padStart(2, '0')}
      </div>
      <div>
        {m.secondary ? (
          <div className="font-display text-[22px] lg:text-[24px] leading-[1.1] tracking-[-0.02em] text-neutral-300">
            {m.value}
          </div>
        ) : (
          <div className="font-display text-[36px] sm:text-[34px] lg:text-[44px] xl:text-[52px] leading-[1] tracking-[-0.035em] text-white">
            {m.value}
          </div>
        )}
        <div className={`${m.secondary ? 'mt-3' : 'mt-5'} text-[13px] text-neutral-200 font-medium leading-snug`}>{m.label}</div>
        <div className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-neutral-500">{m.sub}</div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => {
            if (!open) trackEvent('impact_tile_open', { tile: m.label });
            setOpen((o) => !o);
          }}
          className="mt-5 inline-flex items-center gap-1.5 text-[11px] text-neutral-400 hover:text-white transition-colors"
        >
          <Plus className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-45' : ''}`} />
          {open ? 'Close' : 'How'}
        </button>

        {/* Text stays in the page when closed, so it reads without animation and for search */}
        <div
          id={panelId}
          className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        >
          <dl className="overflow-hidden">
            <div className="pt-4 space-y-3 border-t border-white/[0.06] mt-4">
              {m.story.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[9.5px] uppercase tracking-[0.2em] text-neutral-500">{k}</dt>
                  <dd className="mt-1 text-[12.5px] leading-[1.55] text-neutral-300">{v}</dd>
                </div>
              ))}
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export default function Leadership() {
  return (
    <section id="impact" className="relative py-24 lg:py-32 border-t border-white/5">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <Reveal><Eyebrow num="02">Leadership Impact</Eyebrow></Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display text-4xl lg:text-6xl tracking-[-0.04em] text-white leading-[1.02]">
                Outcomes measured in <span className="serif italic font-normal text-neutral-300">business impact</span>, not activity.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[14px] leading-relaxed text-neutral-400 max-w-md">
              A career spanning product strategy, trust systems, customer experience and AI — quantified through the metrics that matter to enterprise leaders. Open any tile to see the problem, what changed and the result.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 lg:mt-20 grid grid-cols-1 sm:grid-cols-6 gap-px bg-white/[0.06] border border-white/[0.06] rounded-2xl overflow-hidden items-start">
          {METRICS.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06} y={16} className={`h-full bg-[#0a0a0a] ${m.secondary ? 'sm:col-span-3' : 'sm:col-span-2'}`}>
              <MetricTile m={m} i={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
