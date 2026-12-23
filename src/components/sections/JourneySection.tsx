"use client";

import { ArrowUpRight } from "lucide-react";
import { JOURNEY_MILESTONES } from "@/data/content";
import { HairlineRule, MaskedLine, Reveal } from "@/components/motion/Reveal";

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative bg-void py-[clamp(5.5rem,11vw,10rem)]"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)]">
        <div className="mb-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-titanium">
          <span>06 / Development Journey</span>
          <span>Verified Repository Dates Only</span>
        </div>
        <HairlineRule className="mb-14" />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.08] font-normal tracking-[-0.03em] text-platinum">
              <MaskedLine>
                <span>An evolving</span>
              </MaskedLine>
              <MaskedLine delay={0.1}>
                <span className="font-serif text-[1.12em] italic font-normal text-rim">
                  engineering
                </span>{" "}
                <span>practice.</span>
              </MaskedLine>
            </h2>

            <Reveal delay={0.15}>
              <p className="mt-6 max-w-[44ch] text-[15px] leading-[1.75] text-silver/85">
                My background is rooted in independent learning, building, and systematic
                experimentation with modern AI development environments — no fabricated
                titles, employment history, or invented timelines.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                  Active Environments &amp; Practice
                </p>
                <p className="mt-3 text-[13.5px] leading-[1.85] text-titanium">
                  OpenCode · Claude Code · Google ADK · Gemini · Antigravity · Cursor ·
                  MCP Integrations · Agentic Workflows · Multi-Agent Systems · RAG
                  Experimentation
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {JOURNEY_MILESTONES.map((milestone, idx) => (
                <Reveal
                  key={milestone.title}
                  delay={idx * 0.05}
                  className="py-7 sm:py-8"
                >
                  {/* Clean stacked editorial paragraph layout on mobile/tablet, crisp horizontal header on wide screens */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-platinum">{milestone.period}</span>
                    <span className="text-ash" aria-hidden="true">·</span>
                    <span className="text-titanium">{milestone.type}</span>
                  </div>

                  <h3 className="mt-3 font-display text-[clamp(1.25rem,2.2vw,1.5rem)] leading-[1.2] font-normal tracking-tight text-platinum">
                    {milestone.title}
                  </h3>

                  <p className="mt-3 max-w-[65ch] text-[14.5px] leading-[1.78] text-silver/88 sm:text-[15px]">
                    {milestone.summary}
                  </p>

                  {milestone.href && milestone.evidence && (
                    <a
                      href={milestone.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-4 inline-flex max-w-full items-center gap-1.5 break-all font-mono text-[10px] tracking-[0.12em] text-titanium transition-colors hover:text-platinum"
                    >
                      <span>{milestone.evidence}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
