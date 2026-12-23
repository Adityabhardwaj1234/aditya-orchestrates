"use client";

import { ABOUT_PILLARS } from "@/data/content";
import { HairlineRule, MaskedLine, Reveal } from "@/components/motion/Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-obsidian py-[clamp(5.5rem,11vw,10rem)]"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)]">
        <div className="mb-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-titanium">
          <span>01 / Identity</span>
          <span>Independent Practice</span>
        </div>
        <HairlineRule className="mb-16" />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial headline + subtle architectural geometry */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.3rem,5vw,4.5rem)] leading-[1.03] font-normal tracking-[-0.03em] text-platinum">
              <MaskedLine>
                <span>Building towards</span>
              </MaskedLine>
              <MaskedLine delay={0.1}>
                <span className="font-serif text-[1.1em] italic font-normal text-rim">
                  autonomous
                </span>{" "}
                <span>systems.</span>
              </MaskedLine>
            </h2>

            {/* Subtle architectural wire sculpture accent */}
            <Reveal delay={0.22} className="mt-12 hidden lg:block">
              <div className="relative h-56 w-full max-w-[420px] border border-white/8 bg-charcoal/40 p-6">
                <svg
                  viewBox="0 0 360 180"
                  className="h-full w-full opacity-75"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="110" cy="90" r="68" stroke="rgba(255,255,255,0.12)" strokeWidth="0.9" />
                  <circle cx="110" cy="90" r="46" stroke="rgba(255,255,255,0.2)" strokeWidth="0.9" strokeDasharray="3 6" />
                  <polygon
                    points="110,48 148,90 110,132 72,90"
                    stroke="rgba(243,244,246,0.45)"
                    strokeWidth="0.9"
                  />
                  <line x1="148" y1="90" x2="290" y2="90" stroke="rgba(255,255,255,0.22)" strokeWidth="0.9" />
                  <line x1="210" y1="42" x2="290" y2="90" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8" />
                  <line x1="210" y1="138" x2="290" y2="90" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8" />
                  <rect x="202" y="34" width="16" height="16" stroke="rgba(255,255,255,0.32)" strokeWidth="0.9" />
                  <rect x="202" y="130" width="16" height="16" stroke="rgba(255,255,255,0.32)" strokeWidth="0.9" />
                  <circle cx="290" cy="90" r="5" fill="#f3f4f6" />
                  <circle cx="110" cy="90" r="3" fill="#cfd6e2" />
                </svg>
                <div className="mt-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-ash">
                  <span>Agent · Context · Verification</span>
                  <span>Systems Study</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right narrative prose */}
          <div className="lg:col-span-6">
            <Reveal delay={0.12} className="space-y-6 text-[16px] leading-[1.78] text-silver">
              <p>
                I’m <span className="text-platinum">Aditya Bhardwaj</span>, an aspiring AI
                systems engineer focused on agentic engineering, autonomous workflows, and
                multi-agent software systems.
              </p>
              <p>
                My work revolves around understanding how intelligent agents can plan,
                collaborate, execute complex tasks, interact with software environments,
                and improve through evaluation — moving beyond isolated prompts toward
                reliable engineering systems.
              </p>
              <p>
                I build independently, experiment openly with agentic development
                environments, and share both working software and early concepts clearly so
                each stage is represented honestly.
              </p>
            </Reveal>

            {/* Verified public footprint summary (zero invented metrics) */}
            <Reveal delay={0.22}>
              <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-3">
                <div>
                  <p className="font-display text-2xl font-normal tracking-tight text-platinum">
                    02
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-titanium">
                    Implemented Suites
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-normal tracking-tight text-platinum">
                    02
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-titanium">
                    Proto / Designed Repos
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-display text-2xl font-normal tracking-tight text-platinum">
                    Honest
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-titanium">
                    Build-Stage Labeling
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Four engineering focus pillars along crisp hairlines */}
        <div className="mt-20 grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {ABOUT_PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.index}
              delay={idx * 0.06}
              className="flex h-full flex-col justify-between bg-obsidian p-7 transition-colors duration-300 hover:bg-charcoal/80 lg:p-8"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-ash">
                {pillar.index}
              </span>
              <div className="mt-8">
                <h3 className="font-display text-lg font-medium tracking-tight text-platinum">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.68] text-titanium">
                  {pillar.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
