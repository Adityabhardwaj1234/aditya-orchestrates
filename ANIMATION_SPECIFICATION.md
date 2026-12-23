# ANIMATION SPECIFICATION

## Timing & Easing Curves
- **Architectural Ease (`EASE_ARCH`)**: `[0.22, 1, 0.36, 1]` — fast controlled departure, long weighted settle. Zero bounce, zero elastic overshoot.
- **Mechanical Settle (`EASE_SETTLE`)**: `[0.16, 1, 0.3, 1]` — used on hero reveal and panel entrances.
- **Micro Interaction**: `220ms–320ms` transform/opacity only.

## 3D Hero Choreography (`AutonomousAstrolabe`)
- **0.0s → 1.8s (Reveal)**: Key/rim light intensities ramp exponentially from `0` to target while gimbal rings settle from subtle open offset into concentric alignment.
- **Idle**: Golden-ratio-offset counter-rotation across 3 primary machined gimbal axes + inner faceted obsidian octahedron core + 6 orbiting orchestration nodes connected by hair-thin titanium struts.
- **Pointer Parallax**: Smooth damped lerp (`alpha = 0.045`) tilting the outer assembly ±0.22 rad horizontally / ±0.14 rad vertically; inner core tracks with slight counter-parallax for depth.
- **Scroll Exit**: Continuous orientation spin, subtle vertical shift, and graceful opacity dim as scroll progresses `0 → 1` across the hero section.
- **Pause & Reduced Motion**: Rendering pauses automatically via `IntersectionObserver` when scrolled past the hero. `prefers-reduced-motion` switches to static composed SVG/Canvas posture.

## Scroll & Section Motion
- Masked headline line reveals (`translateY(105%) → 0`, `viewport={{ once: true, amount: 0.25 }}`).
- Workflow 8-stage pipeline lights nodes sequentially along a titanium rail linked to scroll progress (`useScroll` + `useTransform` / GSAP ScrollTrigger).
- Ecosystem constellation smoothly dims unrelated nodes/edges on selection (`opacity: 0.14`) and illuminates direct neighbors (`1.0`).
