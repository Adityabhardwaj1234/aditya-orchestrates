"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import { EASE_ARCH } from "@/components/motion/Reveal";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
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
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-500",
          scrolled || mobileOpen || !isHome
            ? "border-b border-white/10 bg-black/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-[clamp(1.25rem,4vw,4rem)]">
          <Link
            href={isHome ? "#hero" : "/"}
            className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-platinum"
            onClick={(e) => {
              setMobileOpen(false);
              if (isHome) {
                e.preventDefault();
                window.history.replaceState(null, "", "#hero");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            <span
              className="inline-block h-2 w-2 rotate-45 border border-platinum/80 transition-transform duration-500 group-hover:rotate-[135deg]"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">{SITE.brand}</span>
            <span className="sm:hidden">{SITE.shortBrand}</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.slice(0, 6).map((item) => {
              const isActive = isHome && activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={navHref(item.id)}
                  className={cn(
                    "relative py-1 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300",
                    isActive ? "text-platinum" : "text-titanium hover:text-platinum"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute right-0 -bottom-1 left-0 h-px bg-platinum"
                      transition={{ duration: 0.4, ease: EASE_ARCH }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={SITE.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 border border-white/18 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-platinum transition-colors duration-300 hover:border-platinum hover:bg-platinum hover:text-void sm:inline-flex"
            >
              <span>Instagram</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-platinum transition-colors hover:border-white/40 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_ARCH }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-black/97 px-6 pt-28 pb-10 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {[...NAV_ITEMS, { id: "contact", label: "Contact", index: "08" }].map(
                (item, idx) => (
                  <motion.a
                    key={item.id}
                    href={navHref(item.id)}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.45, ease: EASE_ARCH }}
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
                className="flex items-center justify-between border border-white/25 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-platinum"
              >
                <span>Instagram · {SITE.socials.instagram.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-white/12 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-silver"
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
