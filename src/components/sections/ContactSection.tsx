"use client";

import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import { HairlineRule, MaskedLine, Reveal } from "@/components/motion/Reveal";
import { DottedWavesBackdrop } from "@/components/motion/DottedWavesBackdrop";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-void py-[clamp(6rem,13vw,11.5rem)]"
    >
      {/* Subtle interactive monochrome dotted waves horizon */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%]" aria-hidden="true">
        <DottedWavesBackdrop variant="monochrome" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-void to-transparent" />
      </div>
      {/* Restrained studio rim glow behind CTA */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.045] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)]">
        <div className="mb-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-titanium">
          <span>08 / Contact &amp; Presence</span>
          <span>Instagram-First</span>
        </div>
        <HairlineRule className="mb-16" />

        <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] font-normal tracking-[-0.035em] text-platinum">
              <MaskedLine>
                <span>Have something</span>
              </MaskedLine>
              <MaskedLine delay={0.1}>
                <span className="font-serif text-[1.12em] italic font-normal text-rim">
                  ambitious
                </span>{" "}
                <span>in mind?</span>
              </MaskedLine>
            </h2>

            <Reveal delay={0.18}>
              <p className="mt-7 max-w-[46ch] text-[16px] leading-[1.72] text-silver/90 sm:text-[17px]">
                I’m interested in ambitious ideas, intelligent systems, and building what
                comes next. Reach out directly on Instagram or inspect the repositories on
                GitHub.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="flex flex-col gap-4 lg:col-span-5">
            {/* Primary Instagram CTA */}
            <a
              href={SITE.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border border-platinum/80 bg-platinum px-7 py-6 text-void transition-all duration-300 hover:bg-transparent hover:text-platinum"
            >
              <div>
                <span className="block font-mono text-[9px] uppercase tracking-[0.24em] opacity-70">
                  Primary Channel
                </span>
                <span className="mt-1.5 block font-display text-2xl font-medium tracking-tight">
                  Instagram
                </span>
                <span className="mt-1 block font-mono text-[11px] tracking-[0.08em] opacity-80">
                  {SITE.socials.instagram.handle}
                </span>
              </div>
              <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

            {/* Secondary GitHub link */}
            <a
              href={SITE.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border border-white/18 bg-charcoal/50 px-7 py-5 text-platinum transition-all duration-300 hover:border-white/55 hover:bg-charcoal"
            >
              <div>
                <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-ash">
                  Repositories &amp; Code
                </span>
                <span className="mt-1.5 block font-display text-xl font-normal tracking-tight">
                  GitHub · {SITE.socials.github.handle}
                </span>
              </div>
              <ArrowUpRight className="h-5 w-5 text-titanium transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-platinum" />
            </a>

            {/* Optional future contact slots rendered automatically when configured in src/data/site.ts */}
            {SITE.optional.email && (
              <a
                href={`mailto:${SITE.optional.email}`}
                className="flex items-center justify-between border border-white/12 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-silver transition-colors hover:border-white/40 hover:text-platinum"
              >
                <span>{SITE.optional.email}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {SITE.optional.linkedin && (
              <a
                href={SITE.optional.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-white/12 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-silver transition-colors hover:border-white/40 hover:text-platinum"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
