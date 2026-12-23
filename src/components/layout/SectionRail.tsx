"use client";

import { useEffect, useState } from "react";
import { SECTION_ORDER } from "@/data/site";
import { cn } from "@/lib/utils";

export function SectionRail() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const syncActive = () => {
      const midline = window.innerHeight * 0.42;
      let bestId: string = SECTION_ORDER[0].id;
      let bestDist = Infinity;

      for (const section of SECTION_ORDER) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midline && rect.bottom >= midline) {
          bestId = section.id;
          bestDist = 0;
          break;
        }
        const dist = Math.min(
          Math.abs(rect.top - midline),
          Math.abs(rect.bottom - midline)
        );
        if (dist < bestDist) {
          bestDist = dist;
          bestId = section.id;
        }
      }
      setActive(bestId);
    };

    syncActive();
    window.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("resize", syncActive, { passive: true });
    window.addEventListener("popstate", syncActive);
    return () => {
      window.removeEventListener("scroll", syncActive);
      window.removeEventListener("resize", syncActive);
      window.removeEventListener("popstate", syncActive);
    };
  }, []);

  return (
    <aside
      aria-label="Section progress"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {SECTION_ORDER.map((section) => {
        const isCurrent = active === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            title={section.label}
            aria-label={`Jump to ${section.label}`}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={cn(
                "font-mono text-[9px] uppercase tracking-[0.2em] transition-all duration-300",
                isCurrent
                  ? "translate-x-0 text-platinum opacity-100"
                  : "translate-x-1 text-titanium opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              )}
            >
              {section.index}
            </span>
            <span
              className={cn(
                "block rounded-full transition-all duration-300",
                isCurrent
                  ? "h-2 w-2 border border-platinum bg-platinum shadow-[0_0_8px_rgba(243,244,246,0.45)]"
                  : "h-1.5 w-1.5 border border-white/25 bg-transparent group-hover:border-white/60"
              )}
            />
          </a>
        );
      })}
    </aside>
  );
}
