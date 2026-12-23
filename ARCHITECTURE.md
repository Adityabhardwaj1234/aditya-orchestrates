# ARCHITECTURE — ADITYA — ORCHESTRATES

## 1. Stack
- **Framework**: Next.js 15 (App Router, static prerendered routes + `generateStaticParams` for case studies)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 with custom monochrome obsidian/titanium tokens
- **Typography**: `next/font/google` — `Space Grotesk` (display), `Instrument Serif` (editorial italic accent), `Inter` (body/UI), `JetBrains Mono` (indices, status, coordinates)
- **3D Engine**: Three.js + `@react-three/fiber` + `@react-three/drei` (dynamically imported with `ssr: false`, IntersectionObserver render pause, `prefers-reduced-motion` and WebGL fallback)
- **Motion**: Framer Motion (DOM reveals, shared-element transitions, drawer/modal/mobile nav) + GSAP ScrollTrigger (scroll-choreographed pipeline & parallax rail)
- **Icons**: `lucide-react`

## 2. Directory Structure
```text
src/
  app/
    layout.tsx            # Fonts, metadata, OG tags, dark root shell
    globals.css           # Design tokens, subtle grain, selection, focus rings
    page.tsx              # Primary vertical editorial experience
    projects/[slug]/
      page.tsx            # Dedicated statically generated case study pages
    not-found.tsx         # Minimal monochrome 404
  components/
    layout/
      Navbar.tsx          # Minimal fixed header + mobile overlay
      SectionRail.tsx     # Right-edge vertical section progress indicator
      Footer.tsx          # Editorial identity footer
    three/
      AutonomousAstrolabe.tsx  # Signature interlocking titanium/obsidian 3D hero
      HeroCanvas.tsx      # Dynamic client wrapper, error boundary, fallback
      ProceduralTextures.ts    # Offscreen canvas brushed-metal bump/roughness maps
      AstrolabeFallback.tsx    # Precision SVG fallback if WebGL unavailable
    sections/
      HeroSection.tsx
      AboutSection.tsx
      EcosystemSection.tsx
      ProjectsSection.tsx
      PhilosophySection.tsx
      WorkflowSection.tsx
      JourneySection.tsx
      ExploringSection.tsx
      ContactSection.tsx
    motion/
      Reveal.tsx          # Reusable masked line & opacity reveal primitives
      ScrollProgress.tsx  # Circular progress ring (hero bottom-right / fixed)
    ui/
      StatusTag.tsx       # Restrained typographic status marker
  data/
    site.ts               # Brand, links, navigation, optional placeholder slots
    projects.ts           # Single source of truth for 9 flagship + 5 archive projects
    ecosystem.ts          # Tech constellation nodes, edges, workflow roles
    content.ts            # Philosophy, 8-stage workflow, journey, exploring
  lib/
    utils.ts              # cn() helper
public/
  images/                 # 9 bespoke monochrome obsidian 3D editorial renders
```

## 3. Data-Driven Maintainability
- Updating project copy, statuses, GitHub links, confirmed vs. planned checklists, or enabling `email`/`linkedin` only requires editing `src/data/projects.ts` or `src/data/site.ts`.
- All case-study routes are statically generated from `src/data/projects.ts` via `generateStaticParams()`.

## 4. Resilience & Performance
- **Error Boundary** around R3F `<Canvas>` guarantees zero full-page crashes if GPU drivers fail.
- **Visibility Throttling**: `HeroCanvas` sets `frameloop="never"` when scrolled past the viewport (`IntersectionObserver`) to free GPU/CPU immediately.
- **Mobile Optimization**: Reduced `dpr`, simplified particle count, disabled expensive refraction passes on narrow viewports.
- **Image Optimization**: `next/image` with AVIF/WebP formats, explicit `sizes`, eager `priority` only on visible above-the-fold needs.
