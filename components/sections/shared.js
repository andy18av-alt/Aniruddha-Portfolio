'use client'

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

// =============== HERO PORTRAIT (grayscale) ===============
export const PORTRAIT_URL = "/aniruddha.jpg";

// =============== Helper: scroll to section ===============
export const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// =============== Animated Counter ===============
export const Counter = ({ to, prefix = "", suffix = "", decimals = 0, duration = 2 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const m = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => m.stop();
  }, [inView, to, duration]);
  const formatted =
    decimals > 0 ? val.toFixed(decimals) : Math.round(val + 0.0001).toLocaleString('en-IN');
  return <span ref={ref}>{prefix}{formatted}{suffix}</span>;
};

// =============== Section Wrapper with reveal ===============
export const Reveal = ({ children, delay = 0, className = "", y = 24 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0, margin: "0px 0px 0px 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// =============== Eyebrow Label ===============
export const Eyebrow = ({ children, num }) => (
  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-neutral-400 font-medium">
    {num && <span className="text-neutral-600 tabular-nums">{num}</span>}
    <span className="relative h-px w-8 bg-gradient-to-r from-neutral-700 to-emerald-400/60">
      <span className="absolute -right-0.5 -top-[2px] h-[5px] w-[5px] rounded-full bg-emerald-400/80 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
    </span>
    <span>{children}</span>
  </div>
);

// =============== Section list (single source for menu + rail numbers) ===============
export const SECTIONS = [
  { label: 'About', id: 'about', sub: 'The leader behind the work' },
  { label: 'Impact', id: 'impact', sub: 'Outcomes measured in business impact' },
  { label: 'Expertise', id: 'expertise', sub: 'Core leadership capabilities' },
  { label: 'Case Studies', id: 'work', sub: 'Evidence of applied leadership' },
  { label: 'AI Leadership', id: 'ai', sub: 'Applied AI capabilities' },
  { label: 'AI × Domain', id: 'ai-domain-product', sub: 'AI across products and industries' },
  { label: 'Philosophy', id: 'philosophy', sub: 'Leadership Philosophy' },
  { label: 'Experience', id: 'experience', sub: 'A leadership journey' },
  { label: 'Education', id: 'education', sub: 'Engineering rigor and strategy' },
  { label: 'Voices', id: 'voices', sub: 'What collaborators say' },
  { label: 'Contact', id: 'contact', sub: 'Open to opportunities' },
];

// =============== Résumé file ===============
// Drop the PDF into /public with this exact name and the download buttons switch on.
export const RESUME_FILE = '/Aniruddha_Vanshiv_Resume.pdf';

// =============== Ask AI: open the drawer from anywhere ===============
// detail: { question?: string, tab?: 'chat' | 'fit' }
export const openAskAI = (detail = {}) => {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('ask-ai:open', { detail }));
};

// =============== Analytics: custom events (Vercel Web Analytics) ===============
export { track as trackEvent } from '@vercel/analytics';

// =============== Citations: jump to the source line on the page ===============
// target: a DOM id on the home page (e.g. 'src-impact-80cr'); href: fallback page.
export const focusSource = ({ target, href } = {}) => {
  if (typeof window === 'undefined') return false;
  const el = target ? document.getElementById(target) : null;
  if (!el) {
    if (href) window.location.href = href;
    return false;
  }
  window.dispatchEvent(new CustomEvent('source:focus', { detail: { id: target } }));
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.remove('source-flash');
  // restart the animation on repeat clicks
  void el.offsetWidth;
  el.classList.add('source-flash');
  window.setTimeout(() => el.classList.remove('source-flash'), 2600);
  return true;
};
