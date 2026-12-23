"use client";

import { EXPLORING_TOPICS } from "@/data/content";
import { HairlineRule, MaskedLine, Reveal } from "@/components/motion/Reveal";

export function ExploringSection() {
  return (
    <section
      id="exploring"
      className="relative bg-obsidian py-[clamp(5.5rem,11vw,10rem)]"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)]">
        <div className="mb-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-titanium">
          <span>07 / Currently Exploring</span>
          <span>Forward Horizon</span>
        </div>
        <HairlineRule className="mb-14" />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[clamp(2.2rem,4.8vw,4.2rem)] leading-[1.04] font-normal tracking-[-0.03em] text-platinum">
            <MaskedLine>
              <span>Questions shaping</span>
            </MaskedLine>
            <MaskedLine delay={0.1}>
              <span>what I build</span>{" "}
              <span className="font-serif text-[1.12em] italic font-normal text-rim">
                next.
              </span>
            </MaskedLine>
          </h2>
          <Reveal delay={0.12}>
            <p className="max-w-[40ch] text-[15px] leading-[1.68] text-titanium">
              Eight active technical directions defining where my reading, prototyping,
              and system designs are heading.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {EXPLORING_TOPICS.map((topic, idx) => (
            <Reveal
              key={topic.index}
              delay={idx * 0.03}
              className="group grid gap-3 py-6 transition-colors duration-300 hover:bg-white/[0.02] md:grid-cols-12 md:items-center md:px-4"
            >
              <span className="font-mono text-[10px] tracking-[0.22em] text-ash md:col-span-1">
                {topic.index}
              </span>
              <h3 className="font-display text-xl font-normal tracking-tight text-platinum transition-transform duration-300 group-hover:translate-x-1 md:col-span-5 md:text-2xl">
                {topic.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-titanium md:col-span-6">
                {topic.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
