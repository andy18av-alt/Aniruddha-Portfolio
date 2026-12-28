'use client'

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { PORTRAIT_URL, Reveal, scrollTo, trackEvent, RESUME_FILE } from "./shared";
import SignalField from "../SignalField";

const TRUSTOS_DEMO = "https://risk-arbiter.lovable.app/";

// Figures already used elsewhere on the site (Impact section) and in the career facts.
const PROOF_CHIPS = [
  { value: "₹80Cr+", label: "business impact" },
  { value: "250+ bps", label: "Gross-to-Net improvement" },
  { value: "Team of 7", label: "led directly" },
];

// =============== HERO ===============
export default function Hero({ hasResume = false }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yShift = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const requestResume = () => {
    trackEvent("resume_request_click", { from: "hero" });
    sessionStorage.setItem("resumeRequest", "true");
    window.dispatchEvent(new Event("storage"));
    scrollTo("contact");
  };

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden pt-28 lg:pt-24"
    >
      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />

      {/* Visual signature: signals settle out of noise onto the grid */}
      <SignalField
        className="absolute inset-0 w-full h-full"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(to right, rgba(10,10,10,0.72) 0%, rgba(10,10,10,0.35) 45%, rgba(10,10,10,0) 70%), linear-gradient(to top, #0a0a0a 0%, rgba(10,10,10,0) 22%)' }}
      />

      {/* Ambient gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-60 left-1/2 -translate-x-1/2 w-[100vw] h-[70vh] rounded-full blur-[140px] bg-gradient-to-b from-white/[0.035] to-transparent" />
      </div>

      <motion.div
        style={{ y: yShift, opacity }}
        className="relative mx-auto max-w-7xl px-6 lg:px-10 w-full grid lg:grid-cols-12 gap-x-12 gap-y-12 lg:gap-y-0 items-start py-8 lg:py-10 min-h-[calc(100svh-6rem)]"
      >
        {/* LEFT — content */}
        <div className="lg:col-span-7 xl:col-span-7 flex flex-col justify-center space-y-6 lg:space-y-7">

          {/* First screen: rendered without entrance animation so it is readable on first paint */}
          <div className="inline-flex items-center gap-2.5 sm:gap-3 px-3 sm:px-3.5 min-h-8 py-1.5 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-sm w-fit max-w-full">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
            <span className="leading-snug text-[9px] sm:text-[10.5px] tracking-[0.1em] sm:tracking-[0.24em] uppercase text-neutral-300 font-medium">
              Available for Executive Leadership Opportunities
            </span>
          </div>

          <div>
            <h1 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.05] tracking-[-0.035em] font-medium text-white">
              Aniruddha Vanshiv
            </h1>
            <p className="mt-3 max-w-[600px] text-[14px] sm:text-[16px] leading-[1.6] text-neutral-300">
              Associate Director · Operations, Trust &amp; Safety, Customer Experience and AI‑enabled transformation · 13+ years in operations and strategy, 11 years at Flipkart
            </p>
          </div>

          <p className="font-display text-[32px] sm:text-[44px] lg:text-[50px] xl:text-[56px] leading-[1] tracking-[-0.045em] font-medium text-white">
            <span className="block">
              Building{" "}
              <span className="serif italic font-normal text-neutral-200">
                AI-powered
              </span>{" "}
              products
            </span>
            <span className="block">
              that{" "}
              <span className="serif italic font-normal text-neutral-200">
                transform
              </span>{" "}
              operations
            </span>
            <span className="block">
              at enterprise scale.
            </span>
          </p>

          {/* Proof chips */}
          <ul className="flex flex-wrap gap-2 sm:gap-2.5" aria-label="Proof points">
            {PROOF_CHIPS.map((c) => (
              <li
                key={c.value}
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3 sm:px-4 h-9 sm:h-10"
              >
                <span className="font-display text-[14px] sm:text-[15px] tracking-[-0.02em] text-white">{c.value}</span>
                <span className="text-[11px] sm:text-[12px] text-neutral-400">{c.label}</span>
              </li>
            ))}
          </ul>


          <div className="flex flex-wrap items-center gap-3 pt-1">
            {hasResume ? (
              <a
                href={RESUME_FILE}
                download
                onClick={() => trackEvent("resume_download", { from: "hero" })}
                className="group inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-black text-[13px] font-medium hover:bg-neutral-200 active:scale-[0.98] transition"
              >
                <Download className="w-4 h-4" />
                Download résumé
              </a>
            ) : (
              <button
                onClick={requestResume}
                className="group inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-black text-[13px] font-medium hover:bg-neutral-200 active:scale-[0.98] transition"
              >
                Request résumé
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => { trackEvent("case_room_open", { from: "hero" }); scrollTo("case-room"); }}
              className="group inline-flex items-center gap-2 h-11 px-6 rounded-full border border-white/15 text-[13px] font-medium text-neutral-100 hover:border-white/35 hover:bg-white/[0.03] active:scale-[0.98] transition"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Try TrustOS live
              <ArrowUpRight className="w-4 h-4 rotate-90 opacity-70 group-hover:opacity-100 group-hover:translate-y-0.5 transition-all" />
            </button>

            <button
              onClick={() => scrollTo("work")}
              className="inline-flex items-center gap-1.5 h-11 px-3 text-[13px] text-neutral-400 hover:text-white transition-colors link-underline"
            >
              View case studies
            </button>
          </div>

          {hasResume && (
            <button
              onClick={requestResume}
              className="-mt-4 w-fit text-[12px] text-neutral-500 hover:text-neutral-300 transition-colors underline underline-offset-4 decoration-white/20"
            >
              Prefer to ask? Request it through the contact form
            </button>
          )}

          <p className="max-w-[560px] text-[15px] sm:text-base leading-[1.7] text-neutral-400">
            <span className="text-neutral-200">13+ years</span> in operations
            and strategy, including 11 years at Flipkart, building
            products, trust systems, and AI-enabled operating models that
            improve customer experience, reduce risk, and deliver measurable
            business outcomes.
          </p>

          <p className="hidden lg:block max-w-[560px] text-[14px] leading-[1.75] text-neutral-500">
            I design products that simplify complexity—combining product
            strategy, operational excellence, trust &amp; safety, and
            practical AI to create scalable systems that help businesses
            move faster, operate smarter, and serve customers better.
          </p>

          {/* Capability line (hidden on phones, where the portrait caption covers it) */}
          <Reveal delay={0.40} className="hidden sm:block">
            <div className="pt-8 border-t border-white/[0.06] max-w-[560px]">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.22em] text-neutral-500">

                <span>AI Strategy</span>
                <span className="text-neutral-700">•</span>

                <span>Product Leadership</span>
                <span className="text-neutral-700">•</span>

                <span>Trust &amp; Safety</span>
                <span className="text-neutral-700">•</span>

                <span>Marketplace Operations</span>
                <span className="text-neutral-700">•</span>

                <span>CX Transformation</span>
                <span className="text-neutral-700">•</span>

                <span>Enterprise AI</span>

              </div>
            </div>
          </Reveal>

        </div>

        {/* RIGHT — Portrait (the AI twin video now lives in About) */}
        <div className="lg:col-span-5 xl:col-span-5 relative flex flex-col items-center justify-start space-y-8">

          {/* Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 1.4,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.15,
            }}
            className="relative aspect-[4/5] lg:aspect-[2/3] lg:max-h-[calc(100svh-9.5rem)] w-full max-w-[340px] sm:max-w-[500px]"
          >
            {/* soft glow */}
            <div className="absolute -inset-8 bg-gradient-to-tr from-white/[0.04] via-transparent to-transparent blur-2xl rounded-[32px]" />

            <div className="relative h-full w-full rounded-[20px] overflow-hidden border border-white/[0.08]">

              <img
                src={PORTRAIT_URL}
                alt="Aniruddha Vanshiv"
                width={1152}
                height={768}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-[center_20%] grayscale contrast-[1.08] brightness-[0.95]"
              />

              {/* vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />

              {/* editorial caption */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">

                <div>
                  <div className="text-[10px] uppercase tracking-[0.28em] text-neutral-300/90">
                    Aniruddha Vanshiv
                  </div>

                  <div className="mt-2 text-[13px] text-white font-medium">
                    Product Strategy • Trust &amp; Safety • AI
                  </div>
                </div>

                <div className="text-[10px] uppercase tracking-[0.24em] text-neutral-400/80 text-right leading-tight">
                  Bengaluru
                  <br />
                  India
                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.9 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none"
      >
        <div className="scroll-indicator" />

        <span className="text-[9.5px] uppercase tracking-[0.32em] text-neutral-600">
          Scroll
        </span>
      </motion.div>

    </section>
  );
}