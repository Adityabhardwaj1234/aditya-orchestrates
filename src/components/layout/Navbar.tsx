"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import { EASE_ARCH } from "@/components/motion/Reveal";
import { LogoMark } from "@/components/ui/LogoMark";

const PILL_ITEMS = NAV_ITEMS.slice(0, 6);

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const ids = ["hero", ...NAV_ITEMS.map((i) => i.id), "contact"];
    const syncActive = () => {
      const midline = window.innerHeight * 0.38;
      let current = "hero";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midline && rect.bottom >= midline) {
          current = id;
          break;
        }
      }
      setActiveId(current);
    };
    syncActive();
    window.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("popstate", syncActive);
    return () => {
      window.removeEventListener("scroll", syncActive);
      window.removeEventListener("popstate", syncActive);
    };
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <>
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 flex justify-center px-3 pt-4 sm:px-6 sm:pt-5">
        <motion.div
          layout
          transition={{ duration: 0.45, ease: EASE_ARCH }}
          className={cn(
            "pointer-events-auto flex w-full max-w-[1060px] items-center justify-between rounded-full border px-2 py-2 transition-all duration-500 lg:w-auto lg:gap-2",
            scrolled || mobileOpen
              ? "border-white/18 bg-[#0b0c10]/76 shadow-[0_14px_40px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl"
              : "border-white/12 bg-[#07080b]/58 shadow-[0_10px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.11)] backdrop-blur-xl"
          )}
        >
          {/* Left Logo + Wordmark */}
          <Link
            href={isHome ? "#hero" : "/"}
            className="group flex items-center gap-2.5 rounded-full py-1 pr-3 pl-2 text-platinum transition-opacity hover:opacity-90"
            onClick={(e) => {
              setMobileOpen(false);
              if (isHome) {
                e.preventDefault();
                window.history.replaceState(null, "", "#hero");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            <LogoMark className="h-[19px] w-[19px] text-platinum transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-platinum whitespace-nowrap">
              <span className="hidden sm:inline lg:hidden xl:inline">{SITE.brand}</span>
              <span className="sm:hidden lg:inline xl:hidden">{SITE.shortBrand}</span>
            </span>
          </Link>

          {/* Center Apple Dark Glass Pill Switcher */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-full border border-white/[0.06] bg-white/[0.03] p-1 lg:flex"
          >
            {PILL_ITEMS.map((item) => {
              const isActive = isHome && activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={navHref(item.id)}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-300",
                    isActive ? "text-platinum" : "text-titanium hover:text-platinum"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="glass-nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-white/16 bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Pill + Mobile Toggle */}
          <div className="flex items-center gap-1.5 pl-1">
            <a
              href={SITE.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-white/20 bg-platinum px-4 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-void transition-all duration-300 hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.22)] sm:inline-flex"
            >
              <span>Follow</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/14 bg-white/[0.05] text-platinum transition-colors hover:border-white/35 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Dark Glass Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-overlay"
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.35, ease: EASE_ARCH }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#050508]/92 px-6 pt-28 pb-10 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {[...NAV_ITEMS, { id: "contact", label: "Contact", index: "08" }].map(
                (item, idx) => (
                  <motion.a
                    key={item.id}
                    href={navHref(item.id)}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.035 * idx, duration: 0.42, ease: EASE_ARCH }}
                    className="flex items-baseline justify-between border-b border-white/10 py-4 text-platinum transition-colors hover:text-silver"
                  >
                    <span className="font-display text-2xl tracking-tight">{item.label}</span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-titanium">
                      {item.index}
                    </span>
                  </motion.a>
                )
              )}
            </nav>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-6">
              <a
                href={SITE.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-full border border-white/25 bg-platinum px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-void"
              >
                <span>Instagram · {SITE.socials.instagram.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-full border border-white/14 bg-white/[0.04] px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-silver"
              >
                <span>GitHub · {SITE.socials.github.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
