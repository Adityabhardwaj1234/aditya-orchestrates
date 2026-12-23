"use client";

import React, { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { AutonomousAstrolabe } from "./AutonomousAstrolabe";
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
  const [supported, setSupported] = useState<boolean | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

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
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      mqReduce.removeEventListener("change", onReduce);
      mqMobile.removeEventListener("change", onMobile);
      window.removeEventListener("pointermove", onPointerMove);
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

  const fallback = (
    <div className="flex h-full w-full items-center justify-center md:justify-end md:pr-[6vw]">
      <AstrolabeFallback />
    </div>
  );

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 h-full w-full overflow-hidden"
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
              camera={{ position: [0, 0, isMobile ? 7.6 : 6.7], fov: 36 }}
              gl={{
                antialias: true,
                alpha: false,
                powerPreference: "high-performance",
                toneMapping: 4, // ACESFilmicToneMapping
                toneMappingExposure: 1.12,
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
