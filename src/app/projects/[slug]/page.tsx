import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock, ShieldAlert } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StatusTag } from "@/components/ui/StatusTag";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — ${project.status}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} · ADITYA — ORCHESTRATES`,
      description: project.summary,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-void pt-[72px]">
        {/* Hero Header */}
        <article className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] pt-12 pb-24">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-titanium transition-colors hover:text-platinum"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Selected Work</span>
          </Link>

          <div className="mt-10 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                  {project.index} / {project.category}
                </span>
                <StatusTag status={project.status} />
              </div>
              <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,5.2rem)] leading-[0.98] font-normal tracking-[-0.035em] text-platinum">
                {project.title}
              </h1>
              <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.7] text-silver">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-col gap-4 border-t border-white/10 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ash">
                  Verification Status
                </span>
                <p className="mt-1.5 text-[13px] leading-relaxed text-silver">
                  {project.statusNote}
                </p>
              </div>
              {project.verifiedDate && (
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ash">
                    Last Checked / Language
                  </span>
                  <p className="mt-1 font-mono text-[12px] text-platinum">
                    {project.verifiedDate}
                    {project.primaryLanguage ? ` · ${project.primaryLanguage}` : ""}
                  </p>
                </div>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2 inline-flex w-fit items-center gap-2 border border-white/25 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-platinum transition-colors hover:border-platinum hover:bg-platinum hover:text-void"
                >
                  <span>Inspect Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Full-bleed monochrome editorial render */}
          <div className="relative mt-14 aspect-[16/9] w-full overflow-hidden border border-white/10 bg-obsidian">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover"
            />
          </div>

          {/* Optional concept disclaimer (e.g., Automotive concept) */}
          {project.disclaimer && (
            <div className="mt-8 flex items-start gap-3 border border-white/15 bg-charcoal/70 px-6 py-4">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-silver" />
              <p className="text-[13px] leading-relaxed text-silver">{project.disclaimer}</p>
            </div>
          )}

          {/* Overview & Core Ideas */}
          <div className="mt-20 grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                Overview
              </p>
              <p className="mt-4 text-[17px] leading-[1.82] text-silver">
                {project.overview}
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                Core Ideas
              </p>
              <ul className="mt-4 divide-y divide-white/8 border-y border-white/8">
                {project.coreIdeas.map((idea) => (
                  <li key={idea} className="py-3.5 text-[14px] leading-relaxed text-silver">
                    {idea}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Confirmed vs. Planned verification breakdown (when repository exists) */}
          {(project.confirmed?.length || project.planned?.length) && (
            <div className="mt-20 grid gap-px bg-white/10 lg:grid-cols-2">
              {project.confirmed && (
                <div className="bg-obsidian p-8 lg:p-10">
                  <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-platinum">
                    <Check className="h-3.5 w-3.5" />
                    <span>Confirmed in Repository</span>
                  </div>
                  <ul className="mt-6 space-y-3.5 text-[14px] leading-relaxed text-silver">
                    {project.confirmed.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-platinum" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.planned ? (
                <div className="bg-void p-8 lg:p-10">
                  <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-titanium">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Planned Next Phases</span>
                  </div>
                  <ul className="mt-6 space-y-3.5 text-[14px] leading-relaxed text-titanium">
                    {project.planned.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full border border-white/45" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="flex flex-col justify-center bg-void p-8 lg:p-10">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                    Repository Evidence
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-titanium">
                    All capabilities listed alongside this entry were confirmed directly in
                    the repository documentation and source tree at{" "}
                    <span className="text-silver">{project.repoLabel}</span>.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* System Architecture Layers */}
          <div className="mt-20">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
              System Architecture
            </p>
            <div className="mt-6 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {project.architecture.map((layer, idx) => (
                <div key={layer.title} className="bg-obsidian p-7">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ash">
                    L{idx + 1}
                  </span>
                  <h2 className="mt-5 font-display text-lg font-medium tracking-tight text-platinum">
                    {layer.title}
                  </h2>
                  <p className="mt-3 text-[14px] leading-[1.68] text-titanium">
                    {layer.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Linked Technologies */}
          <div className="mt-16 border-t border-white/10 pt-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
              Technologies &amp; Concepts
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/12 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-silver"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="mt-24 border-t border-white/15 pt-12">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
              Next Case Study
            </p>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group mt-4 flex items-end justify-between gap-6"
            >
              <div>
                <h2 className="font-display text-[clamp(2rem,4.5vw,3.8rem)] leading-tight font-normal tracking-[-0.03em] text-platinum transition-colors group-hover:text-rim">
                  {nextProject.title}
                </h2>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-titanium">
                  {nextProject.category} · {nextProject.status}
                </p>
              </div>
              <ArrowRight className="h-8 w-8 shrink-0 text-titanium transition-all duration-300 group-hover:translate-x-2 group-hover:text-platinum" />
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
