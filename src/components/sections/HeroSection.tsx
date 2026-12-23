"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { SITE } from "@/data/site";
import { EASE_SETTLE, MaskedLine } from "@/components/motion/Reveal";
import { AstrolabeFallback } from "@/components/three/AstrolabeFallback";

const HeroCanvas = dynamic(
  () => import("@/components/three/HeroCanvas").then((m) => m.HeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center md:justify-end md:pr-[6vw]">
        <AstrolabeFallback />
      </div>
    ),
  }
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const [ringProgress, setRingProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height, 1);
      const progress = Math.min(Math.max(-rect.top / total, 0), 1);
      scrollProgressRef.current = progress;
      setRingProgress(progress);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const dashOffset = 100 - Math.min(100, ringProgress * 100);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-void pt-[72px]"
    >
      {/* Diagonal cinema light shafts (inspired by reference studio aesthetic) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="light-shaft absolute -top-[24%] left-[44%] h-[155%] w-[18vw] min-w-[160px] max-w-[300px] bg-gradient-to-b from-white/[0.11] via-white/[0.03] to-transparent blur-2xl"
        />
        <div
          className="light-shaft absolute -top-[30%] left-[62%] h-[160%] w-[7vw] min-w-[70px] max-w-[120px] bg-gradient-to-b from-white/[0.07] via-white/[0.02] to-transparent blur-xl"
          style={{ animationDelay: "-6s" }}
        />
        {/* Radial vignette keeping typography razor-legible over pure black */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_55%,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.45)_52%,rgba(0,0,0,0.22)_100%)]" />
        {/* Mobile legibility scrim behind bottom-anchored typography */}
        <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-black via-black/88 to-transparent md:hidden" />
        {/* Bottom fade seamlessly into About */}
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-obsidian via-black/70 to-transparent" />
      </div>

      {/* Interactive 3D Autonomous Astrolabe */}
      <HeroCanvas scrollProgressRef={scrollProgressRef} />

      {/* Top whisper-quiet metadata line */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] pt-5 md:pt-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE_SETTLE }}
          className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-titanium"
        >
          <span>{SITE.eyebrow}</span>
          <span className="hidden sm:inline">
            AI Systems · Multi-Agent Orchestration · {SITE.handle}
          </span>
        </motion.div>
      </div>

      {/* Main monumental typography anchor */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-10 md:py-24">
        <div className="max-w-[780px] pt-[24vh] sm:pt-[20vh] md:pt-0">
          <MaskedLine immediate delay={0.2}>
            <span className="mb-3 block font-mono text-[11px] uppercase tracking-[0.26em] text-silver/90">
              {SITE.brand}
            </span>
          </MaskedLine>

          <h1 className="font-display text-[clamp(3rem,8.4vw,7.9rem)] leading-[0.92] font-medium tracking-[-0.04em] text-platinum">
            <MaskedLine immediate delay={0.3}>
              <span>Aditya</span>
            </MaskedLine>
            <MaskedLine immediate delay={0.42}>
              <span>Bhardwaj</span>
            </MaskedLine>
          </h1>

          <MaskedLine immediate delay={0.58}>
            <span className="mt-4 block font-display text-[clamp(1.45rem,3vw,2.5rem)] leading-[1.1] font-light tracking-[-0.025em] text-platinum/92 md:mt-5">
              Engineering{" "}
              <span className="font-serif text-[1.14em] italic font-normal text-rim">
                Autonomy.
              </span>
            </span>
          </MaskedLine>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.72, ease: EASE_SETTLE }}
            className="mt-4 max-w-[46ch] text-[14.5px] leading-[1.68] text-silver/90 sm:mt-6 sm:text-[16px]"
          >
            {SITE.heroSupporting}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.86, ease: EASE_SETTLE }}
            className="mt-6 flex flex-wrap items-center gap-5 sm:mt-9 sm:gap-6"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-3 border border-white/30 bg-black/65 px-5 py-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-platinum backdrop-blur-sm transition-all duration-300 hover:border-platinum hover:bg-platinum hover:text-void sm:px-6 sm:py-3.5 sm:text-[11px]"
            >
              <span>Explore Selected Work</span>
              <span
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </a>

            <a
              href="#ecosystem"
              className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-titanium transition-colors duration-300 hover:text-platinum sm:text-[11px]"
            >
              View Ecosystem
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom cue & circular progress ring */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between px-[clamp(1.25rem,4vw,4rem)] pb-6 md:pb-8">
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="group inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-titanium transition-colors hover:text-platinum"
        >
          <span>Scroll to explore</span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex items-center gap-3"
          aria-hidden="true"
        >
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.22em] text-ash sm:inline">
            00 / Origin
          </span>
          <svg className="h-9 w-9 -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18"
              cy="18"
              r="15.9"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
            />
            <circle
              cx="18"
              cy="18"
              r="15.9"
              fill="none"
              stroke="rgba(243,244,246,0.85)"
              strokeWidth="1"
              strokeDasharray="100"
              strokeDashoffset={dashOffset}
            />
            <circle cx="18" cy="18" r="1.4" fill="rgba(243,244,246,0.75)" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
