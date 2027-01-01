'use client'

import { useState } from "react";
import Image from "next/image";
import { Reveal, Eyebrow } from "./shared";

// =============== BEYOND WORK ===============
// Personal side, kept to one short block before Contact. No family names or places.
const ITEMS = [
  {
    id: 'src-life-karate', label: 'Karate', title: 'Rank 1 black belt',
    text: "I topped my black belt exam. I've also won a state silver and taught self-defence for two years.",
  },
  {
    id: 'src-life-games', label: 'Volunteering', title: 'Commonwealth Youth Games',
    text: 'Press volunteer at the Commonwealth Youth Games, Pune 2008.',
  },
  {
    id: 'src-life-robocon', label: 'Building', title: 'Robocon robots',
    text: 'I designed three robots for Robocon 2009.',
  },
];

const Label = ({ children }) => (
  <div className="text-[10px] uppercase tracking-[0.22em] text-neutral-500">{children}</div>
);

const Title = ({ children }) => (
  <h3 className="mt-2 font-display text-xl lg:text-2xl tracking-[-0.02em] text-white leading-tight">{children}</h3>
);

// Black and white like the rest of the site. Colour shows on mouse hover, or stays on
// after a tap, click or keyboard press.
function FamilyPhoto() {
  const [colour, setColour] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setColour((v) => !v)}
      aria-pressed={colour}
      className="group relative block w-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
    >
      <Image
        src="/beyond-family.jpg"
        alt="Aniruddha with a child and two dogs, a golden retriever and a Shih Tzu"
        width={800}
        height={1000}
        sizes="(min-width: 1024px) 390px, 100vw"
        className={`w-full h-auto transition-[filter] duration-500 ${colour ? '' : 'grayscale [@media(hover:hover)]:group-hover:grayscale-0'}`}
      />
      <span className="absolute bottom-3 right-3 rounded-full border border-white/20 bg-black/75 backdrop-blur px-3 h-8 inline-flex items-center text-[11px] text-neutral-100">
        {colour ? 'Back to black and white' : 'See in colour'}
      </span>
    </button>
  );
}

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
          <div className={`grid gap-4 content-stretch ${hasPhoto ? 'lg:col-span-8' : 'lg:col-span-12 md:grid-cols-3'}`}>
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

          <Reveal delay={0.18} className={hasPhoto ? 'lg:col-span-4' : 'lg:col-span-12'}>
            <article id="src-life-home" className="h-full rounded-2xl border border-white/10 overflow-hidden">
              {hasPhoto && <FamilyPhoto />}
              <div className="p-7">
                <Label>Family</Label>
                <Title>At home</Title>
                <p className="mt-3 text-[14px] text-neutral-400 leading-relaxed">
                  Dad first. Also run by a golden retriever and a Shih Tzu.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
