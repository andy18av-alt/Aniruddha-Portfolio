'use client'

import { useEffect, useState } from "react";
import { SECTIONS, scrollTo } from "./shared";

// =============== Sticky section rail (desktop) ===============
// Replaces the long top-bar link list on wide screens. Highlights the section in view.
export default function SectionRail() {
  const [active, setActive] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      // A section counts as current when it crosses the middle band of the screen
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      aria-label="Sections"
      className={`hidden xl:block fixed left-3 2xl:left-6 top-1/2 -translate-y-1/2 z-40 transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
    >
      <ol className="space-y-1.5">
        {SECTIONS.map(({ label, id }, i) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => scrollTo(id)}
                aria-current={isActive ? 'true' : undefined}
                className="group relative flex items-center gap-2 h-6 pr-2"
              >
                <span className={`text-[9.5px] tabular-nums transition-colors ${isActive ? 'text-white' : 'text-neutral-600 group-hover:text-neutral-300'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={`h-px transition-all duration-300 ${isActive ? 'w-6 bg-white' : 'w-3 bg-neutral-700 group-hover:w-5 group-hover:bg-neutral-400'}`} />
                <span
                  className={`whitespace-nowrap rounded-full border border-white/10 bg-black/80 backdrop-blur px-2 py-0.5 text-[10.5px] tracking-tight transition-opacity ${
                    isActive ? 'text-white min-[1600px]:opacity-100 opacity-0 group-hover:opacity-100' : 'text-neutral-300 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
