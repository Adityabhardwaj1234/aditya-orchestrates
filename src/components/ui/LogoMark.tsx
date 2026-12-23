import { cn } from "@/lib/utils";

/**
 * Custom geometric brand mark for ADITYA — ORCHESTRATES.
 * Precision dual-axis orbital rings framing a suspended diamond core.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={cn("h-5 w-5", className)}
      aria-hidden="true"
    >
      <circle
        cx="16"
        cy="16"
        r="12.5"
        stroke="currentColor"
        strokeWidth="1.25"
        opacity="0.38"
      />
      <ellipse
        cx="16"
        cy="16"
        rx="12.5"
        ry="5.2"
        transform="rotate(-32 16 16)"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.92"
      />
      <polygon
        points="16,10.5 21.5,16 16,21.5 10.5,16"
        fill="currentColor"
      />
      <circle cx="25.5" cy="8.5" r="1.4" fill="currentColor" />
    </svg>
  );
}
