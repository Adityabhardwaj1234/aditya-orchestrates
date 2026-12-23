import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import { LogoMark } from "@/components/ui/LogoMark";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-void">
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-titanium">
              {SITE.eyebrow}
            </p>
            <div className="mt-3 flex items-center gap-3">
              <LogoMark className="h-6 w-6 text-platinum" />
              <p className="font-display text-2xl tracking-tight text-platinum sm:text-3xl">
                {SITE.brand}
              </p>
            </div>
            <p className="mt-2 font-serif text-xl italic text-silver">
              {SITE.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
            <a
              href={SITE.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-silver transition-colors hover:text-platinum"
            >
              <span>Instagram · {SITE.socials.instagram.handle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={SITE.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-silver transition-colors hover:text-platinum"
            >
              <span>GitHub · {SITE.socials.github.handle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/8 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-ash sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {SITE.owner} · {SITE.handle}</span>
          <div className="flex items-center gap-5">
            <Link href="/#projects" className="transition-colors hover:text-silver">
              Projects
            </Link>
            <Link href="/#ecosystem" className="transition-colors hover:text-silver">
              Ecosystem
            </Link>
            <Link href="/#hero" className="transition-colors hover:text-silver">
              Back to top
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
