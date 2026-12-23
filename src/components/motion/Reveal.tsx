"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

export const EASE_ARCH: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function Reveal({ children, delay = 0, className, y = 20 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
        transition={{ duration: 0.75, delay, ease: EASE_ARCH }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface MaskedLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Observes the static outer wrapper (never the translated inner node) so
 * IntersectionObserver reliably fires even when the text begins offset below
 * its overflow-hidden mask. Uses valid inline-block <span> phrasing so it can
 * safely live inside <h1> / <h2> headings.
 */
export function MaskedLine({
  children,
  delay = 0,
  className,
  immediate = false,
}: MaskedLineProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`block ${className ?? ""}`}>{children}</span>;
  }

  const shouldShow = immediate ? true : isInView;

  return (
    <span ref={ref} className="block overflow-hidden">
      <motion.span
        className={`block ${className ?? ""}`}
        initial={{ y: "100%", opacity: 0 }}
        animate={shouldShow ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
        transition={{ duration: 0.82, delay, ease: EASE_SETTLE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function HairlineRule({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={`h-px w-full bg-white/10 ${className}`} />;
  }

  return (
    <div ref={ref} className={`w-full overflow-hidden ${className}`}>
      <motion.div
        className="h-px w-full origin-left bg-white/10"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.9, delay, ease: EASE_ARCH }}
      />
    </div>
  );
}
