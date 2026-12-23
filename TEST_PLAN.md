# TEST PLAN

## Automated Checks
1. `npm run typecheck` — zero TypeScript errors in strict mode.
2. `npm run lint` — zero ESLint errors (warnings resolved where practical).
3. `npm run build` — clean production build with all static routes prerendered (`/`, `/projects/*`, `/_not-found`).

## Visual & Functional QA (Local & Production)
- Verify hero pure-black void, 3D centerpiece rendering, smooth reveal, readable headline, and scroll cue.
- Verify Navbar transitions on scroll, anchor links scroll smoothly, and mobile menu opens/closes cleanly.
- Verify Ecosystem constellation node selection, neighbor highlighting, and inspector drawer updates.
- Verify Project status filters, editorial showcase plates (no broken images), and navigation into `/projects/[slug]` + back navigation.
- Verify Workflow pipeline stages animate on scroll.
- Verify Contact links point accurately to `https://instagram.com/aditya.bhardwaj17` and `https://github.com/Adityabhardwaj1234`.
- Check responsive behavior at desktop (`1440x900`) and mobile (`390x844`) for zero horizontal overflow.
- Confirm zero uncaught console errors or failed network requests on both local preview and live Vercel production URL.
