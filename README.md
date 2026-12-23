# ADITYA — ORCHESTRATES

Personal digital presence of **Aditya Bhardwaj** (`@aditya.bhardwaj17`) — **Engineering Autonomy.**

Built with Next.js 15, TypeScript, Tailwind CSS v4, Three.js / React Three Fiber, Framer Motion, and GSAP ScrollTrigger.

## Updating Portfolio Content

All copy, links, statuses, and optional contact slots are centralized:

- **Brand, Socials, & Optional Email/LinkedIn**: edit [`src/data/site.ts`](src/data/site.ts).
  Set `SITE.optional.email` or `SITE.optional.linkedin` to non-null strings whenever you want those channels rendered in the Contact section.
- **Projects & Archive**: edit [`src/data/projects.ts`](src/data/projects.ts).
  Every flagship entry automatically generates a static case-study page at `/projects/[slug]`. Keep statuses honest (`Implemented`, `Prototype`, `Designed`, `Research`, `Concept`).
- **Technical Constellation**: edit [`src/data/ecosystem.ts`](src/data/ecosystem.ts).
- **Philosophy, Workflow, Journey, Exploring**: edit [`src/data/content.ts`](src/data/content.ts).
- **Visual Assets**: replace images inside `public/images/` while preserving filenames (or update the `image` field in `src/data/projects.ts`).

## Local Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Documentation Suite

- `PRD.md`
- `ARCHITECTURE.md`
- `DESIGN_SYSTEM.md`
- `IMPLEMENTATION_PLAN.md`
- `PROJECT_CONTENT.md`
- `ANIMATION_SPECIFICATION.md`
- `TEST_PLAN.md`
- `ACCEPTANCE_CRITERIA.md`
