import type { ProjectStatus } from "@/data/projects";
import { cn } from "@/lib/utils";

const STATUS_DOT_CLASS: Record<ProjectStatus, string> = {
  Implemented: "bg-platinum shadow-[0_0_8px_rgba(243,244,246,0.55)]",
  Prototype: "bg-[#cfd6e0]",
  Designed: "bg-titanium",
  Research: "bg-[#717682] ring-1 ring-white/25",
  Concept: "bg-transparent ring-1 ring-white/35",
};

const STATUS_BORDER_CLASS: Record<ProjectStatus, string> = {
  Implemented: "border-white/30 text-platinum",
  Prototype: "border-white/22 text-silver",
  Designed: "border-white/15 text-silver",
  Research: "border-white/12 text-titanium",
  Concept: "border-white/12 text-titanium",
};

export function StatusTag({
  status,
  className,
}: {
  status: ProjectStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] whitespace-nowrap",
        STATUS_BORDER_CLASS[status],
        className
      )}
    >
      <span
        className={cn("inline-block h-1.5 w-1.5 rounded-full", STATUS_DOT_CLASS[status])}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}
