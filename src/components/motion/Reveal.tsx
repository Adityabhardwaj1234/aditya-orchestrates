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
        transition={{ duration: 0.78, delay, ease: EASE_ARCH }}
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
 * Adds generous vertical descender room (pb/mb) inside the overflow-hidden
 * mask so letters like y, j, g, and p never clip on tight display headlines.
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
    return <span className={`block pb-[0.12em] -mb-[0.12em] ${className ?? ""}`}>{children}</span>;
  }

  const shouldShow = immediate ? true : isInView;

  return (
    <span ref={ref} className="block overflow-hidden pt-[0.04em] pb-[0.16em] -mt-[0.04em] -mb-[0.16em]">
      <motion.span
        className={`block ${className ?? ""}`}
        initial={{ y: "102%", opacity: 0 }}
        animate={shouldShow ? { y: "0%", opacity: 1 } : { y: "102%", opacity: 0 }}
        transition={{ duration: 0.85, delay, ease: EASE_SETTLE }}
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
