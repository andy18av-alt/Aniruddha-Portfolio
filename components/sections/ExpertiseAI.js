'use client'

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Compass, Shield, Network, Zap, Users, GitBranch, Rocket, Workflow, Settings2, Target,
  Activity, ScanSearch, Layers, FileBarChart, BarChart3, Brain, Sparkles, Bot, ShieldCheck, Cpu, Check,
} from "lucide-react";
import { Reveal, Eyebrow } from "./shared";

// =============== EXPERTISE & AI ===============
// One section in place of the former Core Expertise, AI Leadership Accelerator,
// AI × Domain × Product and Leadership Philosophy sections. The wording and lists are
// carried over unchanged; only the layout is new (four tabs instead of four sections).
//
// Old anchors (#ai, #ai-domain-product, #philosophy) still work: they open the matching tab.
// Ask AI cites the accelerator as target 'ai' (lib/sources.js), which also opens its tab.

const EXPERTISE = [
  { icon: Compass, label: 'Strategic Operations' },
  { icon: Shield, label: 'Trust & Safety' },
  { icon: Network, label: 'Marketplace Operations' },
  { icon: Zap, label: 'Hyperlocal Commerce' },
  { icon: Users, label: 'Customer Experience Transformation' },
  { icon: GitBranch, label: 'Reverse Logistics' },
  { icon: Rocket, label: 'Business Transformation' },
  { icon: Workflow, label: 'Program Management' },
  { icon: Settings2, label: 'Product Operations' },
  { icon: Target, label: 'Operational Excellence' },
  { icon: Activity, label: 'Performance Governance' },
  { icon: ScanSearch, label: 'Risk Mitigation' },
  { icon: Layers, label: 'Stakeholder Leadership' },
  { icon: FileBarChart, label: 'Process Design' },
  { icon: BarChart3, label: 'Data‑driven Decisions' },
  { icon: Brain, label: 'Cross‑functional Execution' },
];

const ACCELERATOR = [
  { title: 'AI Foundations', icon: Sparkles, items: ['Generative AI Fundamentals', 'AI Ecosystem & Research', 'AI Productivity Systems', 'Prompt Engineering', 'LLM Workflows'] },
  { title: 'AI Product Development', icon: Rocket, items: ['Build AI Products', 'Launch AI Businesses', 'Workflow Design', 'AI Monetization', 'Product Strategy'] },
  { title: 'AI Agents & Automation', icon: Bot, items: ['AI Agents', 'Autonomous Systems', 'RAG', 'MCP', 'Voice AI', 'Claude', 'Microsoft Copilot'] },
  { title: 'AI Analytics & Storytelling', icon: BarChart3, items: ['AI Analytics', 'Power BI + AI', 'Executive Storytelling', 'Decision Intelligence'] },
  { title: 'AI Leadership', icon: ShieldCheck, items: ['Career Readiness', 'Personal Branding', 'Executive Communication', 'AI Leadership'] },
  { title: 'Applied AI Projects', icon: Cpu, items: ['TrustOS', 'EVA Command Center', 'AI Workflow Automation', 'AI Generalist Hackathon Capstone'] },
];

const TRACKS = [
  {
    title: 'AI, Data & Product Technology',
    description: 'Building technical fluency to design, prototype, integrate, and operationalize AI-powered products and systems.',
    groups: [
      { title: 'AI & Intelligence', items: ['Generative AI', 'LLMs', 'AI Agents', 'RAG', 'Multi-Agent Systems', 'Decision Intelligence'] },
      { title: 'Product & Technology', items: ['API Integrations', 'MCP', 'SQL & Data Analysis', 'Figma', 'UI/UX', 'Product Design', 'AI-assisted Development'] },
      { title: 'Automation & Systems', items: ['Workflow Automation', 'n8n', 'Make', 'Knowledge Systems', 'AI Governance & Guardrails'] },
    ],
  },
  {
    title: 'Industry AI',
    description: 'Developing domain fluency to apply AI in complex, regulated, and knowledge-intensive environments.',
    groups: [
      { title: 'Healthcare & HealthTech', description: 'AI applications across healthcare workflows, administration, decision support, and customer/patient experiences.' },
      { title: 'Insurance & Financial Services', description: 'AI applications across risk, operations, customer experience, compliance, and decision systems.' },
      { title: 'Legal & Compliance', description: 'AI applications across legal research, knowledge workflows, documentation, and compliance.' },
    ],
    footer: 'Expanding — applying the same AI and product thinking to additional industry contexts through structured learning and hands-on projects.',
  },
  {
    title: 'AI-Enabled Business Transformation',
    description: 'Exploring how AI can reshape enterprise systems, workflows, decisions, and customer experiences to create measurable business value.',
    groups: [
      { title: 'Product & Strategy', items: ['AI Product Strategy', 'Digital Product Development', 'Workflow & Process Design', 'AI Opportunity Identification'] },
      { title: 'Customer & Experience', items: ['Customer Experience', 'Customer Support & Success', 'Personalization', 'Knowledge & Service Systems'] },
      { title: 'Enterprise & Operations', items: ['Operating Model Transformation', 'Process Automation', 'Decision Systems', 'Human-in-the-loop Workflows'] },
      { title: 'Data & Decision Making', items: ['Analytics', 'Data Analysis', 'Knowledge Management', 'Executive Storytelling'] },
    ],
  },
];

const PRINCIPLES = [
  'Customer Obsession', 'Systems Thinking', 'Structured Execution', 'Ownership Mindset',
  'Scalable Mechanism Building', 'Data‑driven Decisions', 'Cross‑functional Leadership',
  'Continuous Improvement', 'AI‑augmented Productivity', 'Calm Execution Under Ambiguity',
];

const TABS = [
  { id: 'core', label: 'Core expertise', anchor: 'expertise' },
  { id: 'accelerator', label: 'AI Leadership Accelerator', anchor: 'ai' },
  { id: 'domain', label: 'AI × Domain × Product', anchor: 'ai-domain-product' },
  { id: 'philosophy', label: 'Leadership philosophy', anchor: 'philosophy' },
];

// Old section ids and the tab each one opens
const ANCHOR_TO_TAB = { ai: 'accelerator', 'ai-domain-product': 'domain', philosophy: 'philosophy' };

const Chip = ({ children }) => (
  <span className="rounded-full border border-white/10 px-3 py-1.5 text-[12px] text-neutral-300">{children}</span>
);

function CorePanel() {
  return (
    <div>
      <p className="max-w-2xl text-[14px] text-neutral-400 leading-relaxed">
        A multi‑disciplinary toolkit refined over 13+ years — operating where business outcomes meet operational design and customer trust.
      </p>
      <ul className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-xl overflow-hidden">
        {EXPERTISE.map(({ icon: Icon, label }) => (
          <li key={label} className="bg-[#0a0a0a] p-4 lg:p-5 flex items-start gap-3 min-h-[76px]">
            <Icon className="mt-0.5 w-4 h-4 shrink-0 text-neutral-500" strokeWidth={1.5} />
            <span className="text-[13px] text-neutral-200 font-medium leading-snug">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AcceleratorPanel() {
  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <p className="max-w-2xl text-[14px] text-neutral-400 leading-relaxed">
          Applied AI capability built through structured learning and real-world implementation,
          spanning foundations to autonomous enterprise systems.
        </p>
        <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-emerald-400 shrink-0">
          <Check className="w-3.5 h-3.5" /> All six modules completed
        </span>
      </div>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACCELERATOR.map(({ title, icon: Icon, items }) => (
          <div key={title} className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-lg bg-emerald-400/10 border border-emerald-400/20 text-emerald-400">
                <Icon className="w-4 h-4" />
              </div>
              <h3 className="text-[15px] text-white font-medium">{title}</h3>
            </div>
            <p className="mt-3 text-[13px] leading-[1.7] text-neutral-400">{items.join(' · ')}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.04] p-5 lg:p-6">
        <div className="text-[10px] uppercase tracking-[0.22em] text-emerald-400 font-medium">Current Focus</div>
        <h3 className="mt-1 text-lg text-white font-display">Building Enterprise AI Operating Systems</h3>
        <p className="mt-2 text-neutral-300 text-sm leading-relaxed max-w-3xl">
          Combining Product Strategy, Trust & Safety, Workflow Automation,
          and Multi-Agent AI to solve complex operational challenges at scale.
        </p>
      </div>
    </div>
  );
}

function DomainPanel() {
  return (
    <div>
      <h3 className="max-w-3xl text-xl lg:text-2xl font-medium tracking-tight text-neutral-100">
        Building the fluency to apply AI across products, industries, and business functions.
      </h3>
      <p className="mt-4 max-w-3xl text-[14px] leading-relaxed text-neutral-400">
        My foundation is in product, operations, Trust &amp; Safety, and
        business transformation. I’m extending that foundation through
        hands-on work across AI, data, digital product, automation, and
        industry-specific applications — with a focus on turning
        technology into better decisions, workflows, and customer
        outcomes.
      </p>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {TRACKS.map((track) => (
          <article key={track.title} className="rounded-xl border border-white/10 bg-white/[0.02] p-5 lg:p-6">
            <h4 className="text-[16px] font-medium text-neutral-100">{track.title}</h4>
            <p className="mt-2 text-[13px] leading-6 text-neutral-400">{track.description}</p>
            {track.groups.map((group) => (
              <div key={group.title} className="mt-5">
                <div className="mb-2 text-[10px] uppercase tracking-[0.18em] text-neutral-500">{group.title}</div>
                {group.items ? (
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => <Chip key={item}>{item}</Chip>)}
                  </div>
                ) : (
                  <p className="text-[13px] leading-6 text-neutral-400">{group.description}</p>
                )}
              </div>
            ))}
            {track.footer && (
              <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-5 text-neutral-500">{track.footer}</p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function PhilosophyPanel() {
  return (
    <div className="max-w-4xl">
      <p className="font-display text-2xl lg:text-4xl tracking-[-0.03em] leading-[1.2] text-neutral-100">
        <span className="serif italic font-normal text-neutral-300">"</span>Known for bringing <span className="serif italic font-normal text-neutral-300">clarity, structure,</span> and <span className="serif italic font-normal text-neutral-300">calm execution</span> to high‑scale, ambiguous operational environments.<span className="serif italic font-normal text-neutral-300">"</span>
      </p>
      <ol className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-3">
        {PRINCIPLES.map((p, i) => (
          <li key={p} className="flex items-center gap-3 text-[13px] border-b border-white/[0.05] pb-3">
            <span className="text-neutral-600 tabular-nums text-[10px]">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-neutral-200">{p}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const PANELS = { core: CorePanel, accelerator: AcceleratorPanel, domain: DomainPanel, philosophy: PhilosophyPanel };

export default function ExpertiseAI() {
  const [tab, setTab] = useState('core');
  const tabRefs = useRef({});
  const barRef = useRef(null);

  // Open a tab and bring the tab bar into view (used by old anchors and Ask AI citations)
  const openFromAnchor = useCallback((anchor, { scroll = true } = {}) => {
    const next = ANCHOR_TO_TAB[anchor];
    if (!next) return false;
    setTab(next);
    if (scroll) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        barRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }));
    }
    return true;
  }, []);

  useEffect(() => {
    const fromHash = () => openFromAnchor(window.location.hash.replace('#', ''));
    fromHash();
    const onFocus = (e) => openFromAnchor(e.detail?.id);
    window.addEventListener('hashchange', fromHash);
    window.addEventListener('source:focus', onFocus);
    return () => {
      window.removeEventListener('hashchange', fromHash);
      window.removeEventListener('source:focus', onFocus);
    };
  }, [openFromAnchor]);

  const onKeyDown = (e) => {
    const i = TABS.findIndex((t) => t.id === tab);
    let j = null;
    if (e.key === 'ArrowRight') j = (i + 1) % TABS.length;
    if (e.key === 'ArrowLeft') j = (i - 1 + TABS.length) % TABS.length;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = TABS.length - 1;
    if (j === null) return;
    e.preventDefault();
    setTab(TABS[j].id);
    tabRefs.current[TABS[j].id]?.focus();
  };

  return (
    <section id="expertise" className="relative py-24 lg:py-32 border-t border-white/5">
      {/* Old section anchors, kept so existing links and citations still land here */}
      <span id="ai" className="block relative -top-24" aria-hidden="true" />
      <span id="ai-domain-product" className="block relative -top-24" aria-hidden="true" />
      <span id="philosophy" className="block relative -top-24" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal><Eyebrow num="03">Expertise &amp; AI</Eyebrow></Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-3xl font-display text-3xl lg:text-5xl tracking-[-0.04em] text-white leading-[1.05]">
            Leadership <span className="serif italic font-normal text-neutral-300">capabilities</span> built across enterprise systems.
          </h2>
        </Reveal>

        <div ref={barRef} className="scroll-mt-24 mt-10 -mx-6 px-6 lg:mx-0 lg:px-0 overflow-x-auto scrollbar-none">
          <div
            role="tablist"
            aria-label="Expertise and AI"
            onKeyDown={onKeyDown}
            className="inline-flex gap-1 rounded-full border border-white/10 bg-white/[0.02] p-1"
          >
            {TABS.map((t) => {
              const selected = tab === t.id;
              return (
                <button
                  key={t.id}
                  ref={(el) => { tabRefs.current[t.id] = el; }}
                  role="tab"
                  type="button"
                  id={`tab-${t.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setTab(t.id)}
                  className={`whitespace-nowrap h-9 px-4 rounded-full text-[12.5px] font-medium transition-colors ${
                    selected ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* All panels stay in the page (hidden when not selected) so they read for search and print */}
        <div className="mt-10">
          {TABS.map((t) => {
            const Panel = PANELS[t.id];
            return (
              <div
                key={t.id}
                role="tabpanel"
                id={`panel-${t.id}`}
                aria-labelledby={`tab-${t.id}`}
                hidden={tab !== t.id}
                tabIndex={0}
                className="focus:outline-none"
              >
                <Panel />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
