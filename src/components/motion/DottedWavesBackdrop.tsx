"use client";

import { useEffect, useRef } from "react";

interface DottedWavesProps {
  variant?: "monochrome" | "vesper";
  className?: string;
}

/**
 * High-performance interactive 2.5D dotted-wave horizon canvas (zero GC churn,
 * IntersectionObserver-gated rendering, tactile damped spring pointer ripples).
 * Elevated beyond basic wave demos to match either brushed titanium monochrome
 * or the exact 3-stage Vesper palette (#582EFF -> #52FFA5 -> #78B4FF).
 */
export function DottedWavesBackdrop({
  variant = "monochrome",
  className = "",
}: DottedWavesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Precomputed color lookup table (256 entries, zero per-dot allocation)
    const LUT_SIZE = 256;
    const lut = new Array<string>(LUT_SIZE);
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const mix = (c1: number[], c2: number[], t: number): number[] => [
      Math.round(lerp(c1[0], c2[0], t)),
      Math.round(lerp(c1[1], c2[1], t)),
      Math.round(lerp(c1[2], c2[2], t)),
    ];

    for (let i = 0; i < LUT_SIZE; i++) {
      const t = i / (LUT_SIZE - 1);
      let rgb: number[];
      if (variant === "vesper") {
        // Exact extracted Vesper palette: #582EFF -> #276FD1 -> #52FFA5 -> #78B4FF
        const deep = [24, 14, 86];
        const indigo = [88, 46, 255];
        const cerulean = [39, 111, 209];
        const mint = [82, 255, 165];
        const sky = [120, 180, 255];
        if (t < 0.3) rgb = mix(deep, indigo, t / 0.3);
        else if (t < 0.58) rgb = mix(indigo, cerulean, (t - 0.3) / 0.28);
        else if (t < 0.85) rgb = mix(cerulean, mint, (t - 0.58) / 0.27);
        else rgb = mix(mint, sky, (t - 0.85) / 0.15);
      } else {
        // Pure monochrome obsidian -> titanium -> platinum
        const low = [46, 50, 58];
        const mid = [138, 145, 158];
        const high = [235, 240, 246];
        rgb = t < 0.55 ? mix(low, mid, t / 0.55) : mix(mid, high, (t - 0.55) / 0.45);
      }
      lut[i] = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
    }

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let ripple = new Float32Array(0);
    let vel = new Float32Array(0);
    let visible = false;
    let rafId = 0;
    let animTime = 0;
    let lastTs = performance.now();

    const pointer = {
      x: 0,
      y: 0,
      sx: 0,
      sy: 0,
      energy: 0,
      active: false,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.min(82, Math.max(40, Math.round(width / 19)));
      rows = Math.min(34, Math.max(18, Math.round(height / 17)));
      ripple = new Float32Array(cols * rows);
      vel = new Float32Array(cols * rows);
    };

    const draw = (now: number) => {
      if (!visible) return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (!prefersReduced) animTime += dt;

      const pxPrev = pointer.sx;
      const pyPrev = pointer.sy;
      pointer.sx += (pointer.x - pointer.sx) * 0.16;
      pointer.sy += (pointer.y - pointer.sy) * 0.16;
      const pSpeed = Math.hypot(pointer.sx - pxPrev, pointer.sy - pyPrev);
      pointer.energy = pointer.energy * 0.88 + Math.min(1.4, pSpeed * 0.045) * 0.12;

      ctx.clearRect(0, 0, width, height);

      const fov = Math.min(width, height * 2.1) * 0.82;
      const cx = width * 0.5;
      const horizonY = height * 0.24;
      const tiltSin = 0.58;
      const tiltCos = 0.815;
      const spanX = width * 1.42;
      const spanZ = 820;
      const zOffset = 460;
      const rSq = 130 * 130;
      const invCols = 1 / Math.max(cols - 1, 1);
      const invRows = 1 / Math.max(rows - 1, 1);
      const TWO_PI = Math.PI * 2;

      for (let r = 0; r < rows; r++) {
        const vNorm = r * invRows;
        const baseZ = (1 - vNorm) * spanZ - spanZ * 0.34;
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const uNorm = c * invCols;
          const baseX = (uNorm - 0.5) * spanX;

          const wx = uNorm * 5.8 - 2.9;
          const wz = vNorm * 4.4 - 2.2;
          const warp =
            Math.sin(wx * 0.7 + animTime * 0.45) * 0.75 +
            Math.cos(wz * 0.8 - animTime * 0.35) * 0.55;
          const wave =
            Math.sin(wx * 1.2 + wz * 0.5 + animTime * 0.85 + warp) * 24 +
            Math.cos(wx * 0.75 - wz * 1.3 - animTime * 0.65) * 16;

          let d = ripple[idx];
          let v = vel[idx];
          v += -d * 0.14;
          v *= 0.85;
          d += v;
          ripple[idx] = d;
          vel[idx] = v;

          const wy = wave + d;
          const rotY = wy * tiltCos - baseZ * tiltSin;
          const rotZ = wy * tiltSin + baseZ * tiltCos + zOffset;
          if (rotZ <= 36) continue;

          const scale = fov / rotZ;
          const sx = cx + baseX * scale;
          const sy = horizonY + rotY * scale + height * 0.32;
          if (sx < -12 || sx > width + 12 || sy < -12 || sy > height + 12) continue;

          if (pointer.active) {
            const dx = sx - pointer.sx;
            const dy = sy - pointer.sy;
            const dSq = dx * dx + dy * dy;
            if (dSq < rSq) {
              const f = 1 - Math.sqrt(dSq) / 130;
              vel[idx] -= f * f * (10 + pointer.energy * 14) * 0.2;
            }
          }

          const crest = Math.max(0, Math.min(1, wy / 76 + 0.5));
          const diag = Math.max(
            0,
            Math.min(1, (1 - uNorm) * 0.5 + (1 - vNorm) * 0.22 + crest * 0.55)
          );
          const lutIdx = Math.floor(diag * (LUT_SIZE - 1));
          const radius = Math.max(0.7, 0.9 + scale * 1.15 + crest * 0.55);
          // Fade smoothly toward upper edge & corners
          const edgeFade = Math.sin(uNorm * Math.PI);
          const alpha = Math.max(
            0,
            Math.min(1, (0.08 + vNorm * 0.52 + crest * 0.24) * edgeFade)
          );

          ctx.globalAlpha = variant === "vesper" ? alpha * 0.72 : alpha * 0.42;
          ctx.fillStyle = lut[lutIdx];
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, TWO_PI);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        e.clientY >= rect.top - 40 && e.clientY <= rect.bottom + 40;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          lastTs = performance.now();
          rafId = requestAnimationFrame(draw);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.01 }
    );

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
