'use client'

import Image from "next/image";
import { Reveal, Eyebrow } from "./shared";

// =============== BEYOND WORK ===============
// Personal side, kept to one short block before Contact. No family names or places.
const ITEMS = [
  {
    id: 'src-life-karate', label: 'Karate', title: 'Rank 1 black belt',
    text: 'Ranked first in the Shotokan karate black belt examination. State-level silver medal, and two years teaching self-defence.',
  },
  {
    id: 'src-life-games', label: 'Volunteering · Pune 2008', title: 'Commonwealth Youth Games',
    text: 'Press Operations Volunteer at an international multi-sport event.',
  },
  {
    id: 'src-life-robocon', label: 'Building · 2009', title: 'Robocon robots',
    text: 'Designed and strategised three robots for Robocon 2009, an international-level robotics competition.',
  },
];

const Label = ({ children }) => (
  <div className="text-[10px] uppercase tracking-[0.22em] text-neutral-500">{children}</div>
);

const Title = ({ children }) => (
  <h3 className="mt-2 font-display text-xl lg:text-2xl tracking-[-0.02em] text-white leading-tight">{children}</h3>
);

export default function BeyondWork({ hasPhoto }) {
  return (
    <section id="beyond" className="relative py-24 lg:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal><Eyebrow>Off the clock</Eyebrow></Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 font-display text-4xl lg:text-5xl tracking-[-0.04em] text-white leading-[1.05]">
            Beyond <span className="serif italic font-normal text-neutral-300">work.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-12 gap-4">
          <div className={`grid gap-4 content-stretch ${hasPhoto ? 'lg:col-span-7' : 'lg:col-span-12 md:grid-cols-3'}`}>
            {ITEMS.map(({ id, label, title, text }, i) => (
              <Reveal key={id} delay={i * 0.06} className="h-full">
                <article id={id} className="h-full rounded-2xl border border-white/10 p-7 flex flex-col justify-center">
                  <Label>{label}</Label>
                  <Title>{title}</Title>
                  <p className="mt-3 text-[14px] text-neutral-400 leading-relaxed max-w-md">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.18} className={hasPhoto ? 'lg:col-span-5' : 'lg:col-span-12'}>
            <article id="src-life-home" className="h-full rounded-2xl border border-white/10 overflow-hidden">
              {hasPhoto && (
                <Image
                  src="/beyond-family.jpg"
                  alt="Aniruddha on a garden path with a child and two dogs, a golden retriever and a Shih Tzu"
                  width={800}
                  height={1000}
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="w-full h-auto"
                />
              )}
              <div className="p-7">
                <Label>Home</Label>
                <Title>Father and family person</Title>
                <p className="mt-3 text-[14px] text-neutral-400 leading-relaxed">
                  Two dogs at home: a golden retriever and a Shih Tzu.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
