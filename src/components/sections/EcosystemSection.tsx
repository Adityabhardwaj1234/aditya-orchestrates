"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  ECOSYSTEM_CATEGORIES,
  ECOSYSTEM_NODES,
  type EcosystemCategoryId,
  type EcosystemNode,
} from "@/data/ecosystem";
import { cn } from "@/lib/utils";
import { EASE_ARCH, HairlineRule, MaskedLine, Reveal } from "@/components/motion/Reveal";

export function EcosystemSection() {
  const [selectedId, setSelectedId] = useState<string>("google-adk");
  const [activeCategory, setActiveCategory] = useState<EcosystemCategoryId | "all">("all");

  const nodeMap = useMemo(() => {
    const map = new Map<string, EcosystemNode>();
    ECOSYSTEM_NODES.forEach((n) => map.set(n.id, n));
    return map;
  }, []);

  const selectedNode = nodeMap.get(selectedId) ?? ECOSYSTEM_NODES[0];

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: { from: EcosystemNode; to: EcosystemNode; key: string }[] = [];
    for (const node of ECOSYSTEM_NODES) {
      for (const rel of node.relatedNodes) {
        const target = nodeMap.get(rel);
        if (!target) continue;
        const key = [node.id, target.id].sort().join("--");
        if (seen.has(key)) continue;
        seen.add(key);
        list.push({ from: node, to: target, key });
      }
    }
    return list;
  }, [nodeMap]);

  const relatedSet = useMemo(
    () => new Set([selectedNode.id, ...selectedNode.relatedNodes]),
    [selectedNode]
  );

  const filteredList = useMemo(
    () =>
      activeCategory === "all"
        ? ECOSYSTEM_NODES
        : ECOSYSTEM_NODES.filter((n) => n.category === activeCategory),
    [activeCategory]
  );

  const categoryMeta = ECOSYSTEM_CATEGORIES.find(
    (c) => c.id === selectedNode.category
  );

  return (
    <section
      id="ecosystem"
      className="relative bg-void py-[clamp(5.5rem,11vw,10rem)]"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)]">
        <div className="mb-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-titanium">
          <span>02 / Technical Ecosystem</span>
          <span>No Skill Scores · Honest Usage Modes</span>
        </div>
        <HairlineRule className="mb-14" />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-[clamp(2.2rem,4.8vw,4.2rem)] leading-[1.04] font-normal tracking-[-0.03em] text-platinum">
              <MaskedLine>
                <span>Interconnected</span>
              </MaskedLine>
              <MaskedLine delay={0.1}>
                <span className="font-serif text-[1.1em] italic font-normal text-rim">
                  stack &amp; craft.
                </span>
              </MaskedLine>
            </h2>
          </div>

          <Reveal delay={0.15}>
            <p className="max-w-[44ch] text-[15px] leading-[1.68] text-titanium">
              Select any node to trace how models, orchestration layers, editors, and
              infrastructure connect inside my actual repos and active exploration.
            </p>
          </Reveal>
        </div>

        {/* Category Filter Bar */}
        <div
          className="mt-12 flex flex-wrap gap-2 border-y border-white/10 py-4"
          role="tablist"
          aria-label="Filter ecosystem categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={cn(
              "px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors",
              activeCategory === "all"
                ? "bg-platinum text-void"
                : "text-titanium hover:text-platinum"
            )}
          >
            All Domains
          </button>
          {ECOSYSTEM_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors",
                activeCategory === cat.id
                  ? "bg-platinum text-void"
                  : "text-titanium hover:text-platinum"
              )}
            >
              {cat.shortLabel}
            </button>
          ))}
        </div>

        {/* Interactive Constellation + Inspector Panel */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* SVG Constellation (desktop/tablet) */}
          <div className="relative border border-white/10 bg-obsidian/70 lg:col-span-8">
            <div className="flex items-center justify-between border-b border-white/8 px-5 py-3 font-mono text-[9px] uppercase tracking-[0.2em] text-ash">
              <span>Interactive Node Topology</span>
              <span className="hidden sm:inline">Click or tab to inspect</span>
            </div>

            <div className="hidden overflow-hidden sm:block">
              <svg
                viewBox="0 0 1000 620"
                className="h-auto w-full select-none"
                role="img"
                aria-label="Interactive constellation of AI engineering technologies and relationships"
              >
                {/* Subtle orbital rings anchored at center */}
                {[120, 215, 290, 365].map((r) => (
                  <circle
                    key={r}
                    cx="500"
                    cy="320"
                    r={r}
                    fill="none"
                    stroke="rgba(255,255,255,0.045)"
                    strokeWidth="0.9"
                    strokeDasharray={r === 215 ? "3 7" : undefined}
                  />
                ))}

                {/* Connecting edges */}
                {edges.map(({ from, to, key }) => {
                  const isConnected =
                    from.id === selectedNode.id || to.id === selectedNode.id;
                  const inFilter =
                    activeCategory === "all" ||
                    from.category === activeCategory ||
                    to.category === activeCategory;
                  return (
                    <line
                      key={key}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={
                        isConnected
                          ? "rgba(243,244,246,0.68)"
                          : "rgba(255,255,255,0.12)"
                      }
                      strokeWidth={isConnected ? 1.35 : 0.7}
                      opacity={isConnected ? 1 : inFilter ? 0.45 : 0.12}
                      className="transition-all duration-300"
                    />
                  );
                })}

                {/* Interactive nodes */}
                {ECOSYSTEM_NODES.map((node) => {
                  const isSelected = node.id === selectedNode.id;
                  const isRelated = relatedSet.has(node.id);
                  const matchesCat =
                    activeCategory === "all" || node.category === activeCategory;
                  const dimmed =
                    (!isRelated && !matchesCat) ||
                    (selectedId !== "" && !isRelated && activeCategory === "all");

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(node.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Inspect ${node.label} (${node.usage})`}
                      aria-pressed={isSelected}
                      className="cursor-pointer outline-none"
                      opacity={dimmed ? 0.52 : 1}
                    >
                      <title>{`${node.label} — ${node.usage}`}</title>
                      {/* Generous invisible pointer hit target spanning dot + label */}
                      <circle r="24" fill="transparent" />
                      <rect
                        x="-48"
                        y={node.y > 495 ? -28 : -8}
                        width="96"
                        height="38"
                        fill="transparent"
                      />
                      {isSelected && (
                        <circle
                          r="16"
                          fill="rgba(243,244,246,0.09)"
                          stroke="rgba(243,244,246,0.65)"
                          strokeWidth="1"
                        />
                      )}
                      <circle
                        r={isSelected ? 6 : node.primary ? 5 : 3.8}
                        fill={
                          isSelected
                            ? "#f3f4f6"
                            : node.usage === "Applied in repos"
                              ? "#d4dbe6"
                              : node.usage === "Active workflow"
                                ? "#9ea4b0"
                                : "#0c0c10"
                        }
                        stroke={
                          isSelected || node.usage === "Exploring"
                            ? "rgba(243,244,246,0.78)"
                            : "none"
                        }
                        strokeWidth={node.usage === "Exploring" ? 1.1 : 0}
                      />
                      <text
                        y={node.y > 495 ? -14 : 19}
                        textAnchor="middle"
                        fill={isSelected ? "#f3f4f6" : isRelated ? "#dde1e9" : "#aeb4bf"}
                        fontSize={isSelected ? "11.5" : "10.2"}
                        fontFamily="var(--font-jetbrains-mono), monospace"
                        letterSpacing="0.06em"
                        style={{ pointerEvents: "none" }}
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Compact tactile chip cloud on mobile */}
            <div className="flex flex-wrap gap-2 p-5 sm:hidden">
              {filteredList.map((node) => {
                const isSelected = node.id === selectedNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={cn(
                      "border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
                      isSelected
                        ? "border-platinum bg-platinum text-void"
                        : "border-white/12 text-silver hover:border-white/35"
                    )}
                  >
                    {node.label}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-6 border-t border-white/8 px-5 py-3 font-mono text-[9px] uppercase tracking-[0.18em] text-titanium">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#cfd6e2]" aria-hidden="true" />
                Applied in repos
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#8f949f]" aria-hidden="true" />
                Active workflow
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full border border-white/60 bg-transparent"
                  aria-hidden="true"
                />
                Exploring
              </span>
            </div>
          </div>

          {/* Right Inspector Panel */}
          <div className="flex flex-col justify-between border border-white/10 bg-charcoal/55 p-7 lg:col-span-4 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_ARCH }}
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                  <span>{categoryMeta?.label}</span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-normal tracking-tight text-platinum">
                  {selectedNode.label}
                </h3>

                <span className="mt-4 inline-flex items-center gap-2 border border-white/18 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      selectedNode.usage === "Applied in repos"
                        ? "bg-platinum"
                        : selectedNode.usage === "Active workflow"
                          ? "bg-titanium"
                          : "border border-white/60"
                    )}
                    aria-hidden="true"
                  />
                  {selectedNode.usage}
                </span>

                <p className="mt-6 text-[15px] leading-[1.72] text-silver">
                  {selectedNode.role}
                </p>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                    Connected Technologies
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedNode.relatedNodes.map((relId) => {
                      const rel = nodeMap.get(relId);
                      if (!rel) return null;
                      return (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => setSelectedId(rel.id)}
                          className="border border-white/12 px-2.5 py-1 font-mono text-[10px] text-silver transition-colors hover:border-platinum hover:text-platinum"
                        >
                          {rel.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                    Relevant Work
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    {selectedNode.relatedProjects.map((proj) =>
                      proj.slug ? (
                        <Link
                          key={proj.label}
                          href={`/projects/${proj.slug}`}
                          className="group inline-flex items-center justify-between border-b border-white/8 py-1.5 text-[14px] text-platinum transition-colors hover:border-white/35"
                        >
                          <span>{proj.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-titanium transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-platinum" />
                        </Link>
                      ) : (
                        <span key={proj.label} className="py-1.5 text-[14px] text-silver">
                          {proj.label}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <p className="mt-8 border-t border-white/8 pt-4 font-mono text-[10px] leading-relaxed text-ash">
              Usage modes distinguish verified repository implementation from ongoing
              tooling workflows and active research.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
