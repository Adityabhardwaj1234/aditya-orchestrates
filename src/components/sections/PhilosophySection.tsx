"use client";

import { PHILOSOPHY_PRINCIPLES, type Principle } from "@/data/content";
import { HairlineRule, MaskedLine, Reveal } from "@/components/motion/Reveal";

function PrincipleDiagram({ type }: { type: Principle["diagram"] }) {
  switch (type) {
    case "autonomy":
      return (
        <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
          <circle cx="24" cy="36" r="14" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <line x1="38" y1="36" x2="72" y2="36" stroke="rgba(243,244,246,0.6)" strokeWidth="1" />
          <polygon points="94,20 110,36 94,52 78,36" stroke="rgba(243,244,246,0.75)" strokeWidth="1" />
          <circle cx="94" cy="36" r="2.5" fill="#f3f4f6" />
        </svg>
      );
    case "orchestration":
      return (
        <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
          <circle cx="22" cy="36" r="5" fill="#f3f4f6" />
          <path d="M27 36 H48 L64 16 H94" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
          <path d="M27 36 H94" stroke="rgba(243,244,246,0.7)" strokeWidth="1" />
          <path d="M27 36 H48 L64 56 H94" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
          <circle cx="98" cy="16" r="4" stroke="rgba(243,244,246,0.7)" strokeWidth="1" />
          <circle cx="98" cy="36" r="4" fill="#cfd6e2" />
          <circle cx="98" cy="56" r="4" stroke="rgba(243,244,246,0.7)" strokeWidth="1" />
        </svg>
      );
    case "context":
      return (
        <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
          <rect x="18" y="14" width="84" height="10" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <rect x="28" y="31" width="64" height="10" stroke="rgba(255,255,255,0.42)" strokeWidth="1" />
          <rect x="38" y="48" width="44" height="10" stroke="rgba(243,244,246,0.8)" strokeWidth="1" fill="rgba(243,244,246,0.08)" />
        </svg>
      );
    case "evaluation":
      return (
        <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
          <line x1="16" y1="54" x2="104" y2="54" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="16" y1="24" x2="104" y2="24" stroke="rgba(255,255,255,0.3)" strokeWidth="0.9" strokeDasharray="3 5" />
          <polyline
            points="18,48 40,42 58,30 78,34 100,18"
            stroke="rgba(243,244,246,0.82)"
            strokeWidth="1.2"
          />
          <circle cx="100" cy="18" r="3" fill="#f3f4f6" />
        </svg>
      );
    case "observability":
      return (
        <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
          <circle cx="60" cy="36" r="24" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <circle cx="60" cy="36" r="14" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
          <line x1="20" y1="36" x2="100" y2="36" stroke="rgba(243,244,246,0.45)" strokeWidth="0.9" />
          <circle cx="60" cy="36" r="3.5" fill="#f3f4f6" />
        </svg>
      );
    case "infrastructure":
      return (
        <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
          <rect x="20" y="16" width="22" height="22" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <rect x="49" y="16" width="22" height="22" stroke="rgba(243,244,246,0.75)" strokeWidth="1" />
          <rect x="78" y="16" width="22" height="22" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <line x1="20" y1="50" x2="100" y2="50" stroke="rgba(243,244,246,0.45)" strokeWidth="1" />
          <line x1="31" y1="38" x2="31" y2="50" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <line x1="60" y1="38" x2="60" y2="50" stroke="rgba(243,244,246,0.65)" strokeWidth="1" />
          <line x1="89" y1="38" x2="89" y2="50" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
        </svg>
      );
  }
}

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="relative bg-void py-[clamp(5.5rem,11vw,10rem)]"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)]">
        <div className="mb-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-titanium">
          <span>04 / Engineering Philosophy</span>
          <span>Six Operating Principles</span>
        </div>
        <HairlineRule className="mb-14" />

        <h2 className="max-w-[780px] font-display text-[clamp(2.3rem,5vw,4.5rem)] leading-[1.03] font-normal tracking-[-0.03em] text-platinum">
          <MaskedLine>
            <span>Beyond prompting.</span>
          </MaskedLine>
          <MaskedLine delay={0.1}>
            <span>Into</span>{" "}
            <span className="font-serif text-[1.12em] italic font-normal text-rim">
              engineering.
            </span>
          </MaskedLine>
        </h2>

        <div className="mt-16 grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {PHILOSOPHY_PRINCIPLES.map((item, idx) => (
            <Reveal
              key={item.index}
              delay={idx * 0.05}
              className="group flex h-full flex-col justify-between bg-void p-8 transition-colors duration-300 hover:bg-charcoal/70 lg:p-10"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-ash">
                  {item.index}
                </span>
                <div className="opacity-75 transition-opacity duration-300 group-hover:opacity-100">
                  <PrincipleDiagram type={item.diagram} />
                </div>
              </div>

              <div className="mt-10">
                <h3 className="font-display text-xl font-medium tracking-tight text-platinum">
                  {item.title}
                </h3>
                <p className="mt-1 font-serif text-lg italic text-titanium">
                  {item.contrast}
                </p>
                <p className="mt-4 text-[14px] leading-[1.72] text-silver/85">
                  {item.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
