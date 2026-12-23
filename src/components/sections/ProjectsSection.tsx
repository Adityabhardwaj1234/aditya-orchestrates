"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  PROJECTS,
  STATUS_FILTER_GROUPS,
  matchesStatusFilter,
  type StatusFilterKey,
} from "@/data/projects";
import { cn } from "@/lib/utils";
import { StatusTag } from "@/components/ui/StatusTag";
import { EASE_ARCH, HairlineRule, MaskedLine, Reveal } from "@/components/motion/Reveal";

export function ProjectsSection() {
  const [filter, setFilter] = useState<StatusFilterKey>("all");

  const filtered = useMemo(
    () => PROJECTS.filter((p) => matchesStatusFilter(p.status, filter)),
    [filter]
  );

  return (
    <section
      id="projects"
      className="relative bg-obsidian py-[clamp(5.5rem,11vw,10rem)]"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)]">
        <div className="mb-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-titanium">
          <span>03 / Selected Projects</span>
          <span>Evidence-Backed Statuses</span>
        </div>
        <HairlineRule className="mb-14" />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[clamp(2.3rem,5vw,4.6rem)] leading-[1.02] font-normal tracking-[-0.03em] text-platinum">
            <MaskedLine>
              <span>Systems built,</span>
            </MaskedLine>
            <MaskedLine delay={0.1}>
              <span>designed &amp;</span>{" "}
              <span className="font-serif text-[1.1em] italic font-normal text-rim">
                envisioned.
              </span>
            </MaskedLine>
          </h2>

          <Reveal delay={0.12}>
            <p className="max-w-[44ch] text-[15px] leading-[1.68] text-titanium">
              Implemented repositories are labeled distinctly from prototypes, architecture
              foundations, and early concepts. Select any entry for the full case study.
            </p>
          </Reveal>
        </div>

        {/* Status Filter Bar */}
        <div
          className="relative z-10 mt-12 flex flex-wrap gap-2 border-y border-white/10 py-4"
          role="tablist"
          aria-label="Filter projects by verified status"
        >
          {STATUS_FILTER_GROUPS.map((group) => (
            <button
              key={group.key}
              type="button"
              role="tab"
              aria-selected={filter === group.key}
              onClick={() => setFilter(group.key)}
              className={cn(
                "cursor-pointer px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors",
                filter === group.key
                  ? "bg-platinum text-void"
                  : "text-titanium hover:text-platinum"
              )}
            >
              {group.label}
            </button>
          ))}
        </div>

        {/* Alternating Editorial Showcase Plates */}
        <div className="mt-16 flex flex-col divide-y divide-white/10">
          {filtered.map((project, idx) => {
            const imageLeft = idx % 2 === 0;
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.8, ease: EASE_ARCH }}
                className="group grid gap-10 py-14 first:pt-2 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-20"
              >
                {/* Visual plate */}
                <div
                  className={cn(
                    "lg:col-span-7",
                    imageLeft ? "lg:order-1" : "lg:order-2"
                  )}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden border border-white/10 bg-void"
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      priority={idx === 0}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15 opacity-80 transition-opacity duration-500 group-hover:opacity-45"
                      aria-hidden="true"
                    />
                    <div className="pointer-events-none absolute top-4 left-4 font-mono text-[10px] tracking-[0.22em] text-platinum/75">
                      {project.index}
                    </div>
                  </Link>
                </div>

                {/* Editorial text column */}
                <div
                  className={cn(
                    "flex flex-col lg:col-span-5",
                    imageLeft ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                      {project.index} · {project.category}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <StatusTag status={project.status} />
                    {project.verifiedDate && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                        {project.verifiedDate}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.06] font-normal tracking-[-0.025em] text-platinum">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-rim"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.72] text-silver/90">
                    {project.summary}
                  </p>

                  <p className="mt-3 font-mono text-[10px] leading-relaxed text-ash">
                    {project.statusNote}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-white/8 pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-titanium">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group/btn inline-flex items-center gap-2.5 border border-white/25 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-platinum transition-all duration-300 hover:border-platinum hover:bg-platinum hover:text-void"
                    >
                      <span>Open Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </Link>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-titanium transition-colors hover:text-platinum"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Secondary Experimental Work Archive */}
        <div className="mt-24 border-t border-white/15 pt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                Secondary Archive
              </p>
              <h3 className="mt-2 font-display text-2xl font-normal tracking-tight text-platinum sm:text-3xl">
                Experimental Queue
              </h3>
            </div>
            <p className="max-w-[42ch] text-[14px] leading-relaxed text-titanium">
              Early named concepts tracked without public documentation or repositories.
              No unverified features or completion claims are listed.
            </p>
          </div>

          <div className="mt-8 divide-y divide-white/8 border-y border-white/8">
            {ARCHIVE_PROJECTS.map((item, i) => (
              <div
                key={item.name}
                className="grid gap-3 py-5 transition-colors hover:bg-white/[0.02] sm:grid-cols-12 sm:items-center sm:px-3"
              >
                <div className="flex items-center gap-4 sm:col-span-4">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-ash">
                    E{String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-lg text-platinum">{item.name}</span>
                </div>
                <p className="text-[14px] text-titanium sm:col-span-5">{item.focus}</p>
                <div className="flex items-center justify-between gap-4 sm:col-span-3 sm:justify-end">
                  <StatusTag status={item.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
