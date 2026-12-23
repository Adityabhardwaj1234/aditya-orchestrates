"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WORKFLOW_STAGES } from "@/data/content";
import { cn } from "@/lib/utils";
import { HairlineRule, MaskedLine, Reveal } from "@/components/motion/Reveal";

gsap.registerPlugin(ScrollTrigger);

export function WorkflowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduce.matches) {
      setActiveIndex(WORKFLOW_STAGES.length - 1);
      if (railFillRef.current) railFillRef.current.style.transform = "scaleX(1)";
      return;
    }

    const ctx = gsap.context(() => {
      if (railFillRef.current) {
        gsap.fromTo(
          railFillRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 68%",
              end: "bottom 58%",
              scrub: 0.4,
              onUpdate: (self) => {
                const idx = Math.min(
                  WORKFLOW_STAGES.length - 1,
                  Math.floor(self.progress * WORKFLOW_STAGES.length)
                );
                setActiveIndex(idx);
              },
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentStage = WORKFLOW_STAGES[activeIndex] ?? WORKFLOW_STAGES[0];

  return (
    <section
      id="workflow"
      ref={sectionRef}
      className="relative bg-obsidian py-[clamp(5.5rem,11vw,10rem)]"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)]">
        <div className="mb-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-titanium">
          <span>05 / Engineering Workflow</span>
          <span>Scroll-Linked Pipeline</span>
        </div>
        <HairlineRule className="mb-14" />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[clamp(2.2rem,4.8vw,4.2rem)] leading-[1.04] font-normal tracking-[-0.03em] text-platinum">
            <MaskedLine>
              <span>How systems</span>
            </MaskedLine>
            <MaskedLine delay={0.1}>
              <span>move from</span>{" "}
              <span className="font-serif text-[1.1em] italic font-normal text-rim">
                spec to proof.
              </span>
            </MaskedLine>
          </h2>

          <Reveal delay={0.12}>
            <p className="max-w-[42ch] text-[15px] leading-[1.68] text-titanium">
              Eight sequential gates separating deliberate AI engineering from ad-hoc
              prompting. Scroll or select any stage to inspect its output artifact.
            </p>
          </Reveal>
        </div>

        {/* Continuous horizontal titanium signal rail */}
        <div className="relative mt-16 hidden h-px w-full bg-white/12 lg:block">
          <div
            ref={railFillRef}
            className="absolute inset-y-0 left-0 w-full origin-left bg-platinum"
          />
        </div>

        {/* 8-stage pipeline */}
        <div className="mt-8 grid gap-px bg-white/10 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4 xl:grid-cols-8">
          {WORKFLOW_STAGES.map((stage, idx) => {
            const isActive = idx <= activeIndex;
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={stage.index}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "group relative flex min-h-[158px] flex-col justify-between bg-obsidian p-5 text-left transition-colors duration-300",
                  isCurrent
                    ? "bg-graphite"
                    : isActive
                      ? "bg-charcoal/80 hover:bg-graphite/70"
                      : "hover:bg-charcoal/50"
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "font-mono text-[10px] tracking-[0.2em] transition-colors",
                      isCurrent ? "text-platinum" : isActive ? "text-silver" : "text-ash"
                    )}
                  >
                    {stage.index}
                  </span>
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-all duration-300",
                      isCurrent
                        ? "bg-platinum shadow-[0_0_8px_rgba(243,244,246,0.65)]"
                        : isActive
                          ? "bg-titanium"
                          : "border border-white/25 bg-transparent"
                    )}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3
                    className={cn(
                      "font-display text-[15px] font-medium tracking-tight transition-colors",
                      isCurrent ? "text-platinum" : isActive ? "text-silver" : "text-titanium"
                    )}
                  >
                    {stage.name}
                  </h3>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ash">
                    {idx < WORKFLOW_STAGES.length - 1 ? "Next →" : "Loop ↺"}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active stage detail strip */}
        <div className="mt-8 grid gap-6 border border-white/10 bg-charcoal/55 p-7 md:grid-cols-12 md:items-center md:p-9">
          <div className="md:col-span-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
              Stage {currentStage.index} / 08
            </span>
            <p className="mt-2 font-display text-2xl font-normal tracking-tight text-platinum">
              {currentStage.name}
            </p>
          </div>
          <div className="md:col-span-6">
            <p className="text-[15px] leading-[1.7] text-silver">
              {currentStage.summary}
            </p>
          </div>
          <div className="md:col-span-3 md:border-l md:border-white/10 md:pl-6">
            <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ash">
              Primary Artifact
            </span>
            <p className="mt-1.5 font-mono text-[12px] text-platinum">
              {currentStage.artifact}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
