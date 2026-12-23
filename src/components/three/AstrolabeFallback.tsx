export function AstrolabeFallback({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 600 600"
        className="h-[min(86vw,680px)] w-[min(86vw,680px)] opacity-85"
        fill="none"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(219,227,238,0.18)" />
            <stop offset="55%" stopColor="rgba(255,255,255,0.03)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
          <linearGradient id="metalArc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(243,244,246,0.72)" />
            <stop offset="45%" stopColor="rgba(143,148,159,0.22)" />
            <stop offset="100%" stopColor="rgba(243,244,246,0.52)" />
          </linearGradient>
        </defs>
        <circle cx="300" cy="300" r="245" fill="url(#coreGlow)" />
        <ellipse
          cx="300"
          cy="300"
          rx="235"
          ry="108"
          transform="rotate(-28 300 300)"
          stroke="url(#metalArc)"
          strokeWidth="12"
          opacity="0.72"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="208"
          ry="92"
          transform="rotate(34 300 300)"
          stroke="rgba(202,205,212,0.42)"
          strokeWidth="5"
        />
        <circle
          cx="300"
          cy="300"
          r="138"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.2"
          strokeDasharray="6 10"
        />
        <polygon
          points="300,210 374,264 346,356 254,356 226,264"
          stroke="rgba(243,244,246,0.65)"
          strokeWidth="1.2"
          fill="rgba(14,16,20,0.88)"
        />
        <polygon
          points="300,235 352,300 300,365 248,300"
          stroke="rgba(243,244,246,0.42)"
          strokeWidth="1"
          fill="rgba(28,31,38,0.55)"
        />
        <circle cx="300" cy="300" r="4" fill="#f3f4f6" />
        <circle cx="144" cy="215" r="3" fill="#cfd6e2" />
        <circle cx="456" cy="385" r="3" fill="#cfd6e2" />
      </svg>
    </div>
  );
}
