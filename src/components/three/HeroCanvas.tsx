"use client";

import React, { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  AutonomousAstrolabe,
  type SpinPhysicsState,
} from "./AutonomousAstrolabe";
import { AstrolabeFallback } from "./AstrolabeFallback";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully downgrade to SVG astrolabe fallback without crashing page.
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function HeroCanvas({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragPrevRef = useRef({ x: 0, y: 0 });
  const spinRef = useRef<SpinPhysicsState>({
    angleX: 0,
    angleY: 0,
    velX: 0,
    velY: 0,
    accel: 0,
    dragging: false,
  });

  const [supported, setSupported] = useState<boolean | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia("(max-width: 767px)");

    setReducedMotion(mqReduce.matches);
    setIsMobile(mqMobile.matches);
    setSupported(hasWebGLSupport());

    const onReduce = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onMobile = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mqReduce.addEventListener("change", onReduce);
    mqMobile.addEventListener("change", onMobile);

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);

      if (spinRef.current.dragging) {
        const dx = e.clientX - dragPrevRef.current.x;
        const dy = e.clientY - dragPrevRef.current.y;
        dragPrevRef.current = { x: e.clientX, y: e.clientY };

        const impulseY = dx * 0.0055;
        const impulseX = dy * 0.0042;
        spinRef.current.angleY += impulseY;
        spinRef.current.angleX = THREE_CLAMP(spinRef.current.angleX + impulseX, -0.75, 0.75);
        // Smooth velocity accumulation for weighty titanium throw
        spinRef.current.velY = spinRef.current.velY * 0.45 + impulseY * 0.55;
        spinRef.current.velX = spinRef.current.velX * 0.45 + impulseX * 0.55;
      }
    };

    const onPointerUp = () => {
      if (spinRef.current.dragging) {
        spinRef.current.dragging = false;
        setIsDragging(false);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });

    return () => {
      mqReduce.removeEventListener("change", onReduce);
      mqMobile.removeEventListener("change", onMobile);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only capture primary button or touch drag
    if (e.pointerType === "mouse" && e.button !== 0) return;
    spinRef.current.dragging = true;
    dragPrevRef.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
  };

  const fallback = (
    <div className="flex h-full w-full items-center justify-center md:justify-end md:pr-[6vw]">
      <AstrolabeFallback />
    </div>
  );

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      className={`absolute inset-0 z-0 h-full w-full overflow-hidden ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
      aria-hidden="true"
    >
      {supported === false || reducedMotion ? (
        fallback
      ) : supported === true ? (
        <WebGLErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              frameloop={isVisible ? "always" : "never"}
              dpr={isMobile ? [1, 1.5] : [1, 2]}
              camera={{ position: [0, 0, isMobile ? 8.2 : 6.7], fov: 36 }}
              gl={{
                antialias: true,
                alpha: false,
                powerPreference: "high-performance",
                toneMapping: 4, // ACESFilmicToneMapping
                toneMappingExposure: 1.15,
              }}
              onCreated={({ gl }) => {
                gl.domElement.addEventListener("webglcontextlost", (e) => {
                  e.preventDefault();
                  setSupported(false);
                });
              }}
              className="h-full w-full"
            >
              <AutonomousAstrolabe
                scrollProgressRef={scrollProgressRef}
                pointerRef={pointerRef}
                spinRef={spinRef}
                isMobile={isMobile}
              />
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}

function THREE_CLAMP(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max);
}
