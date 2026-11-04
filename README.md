# Catetan Duit — Showcase Website

> An immersive portfolio landing page for **Catetan Duit**, a personal finance app with Envelope Budgeting and real-time Daily Spending Pacing.

**Status:** v1.0 Implemented (PRD + README combined)
**Owner:** Catetan Duit Engineering
**Last updated:** 2026-11-03

---

## 1. Overview

### 1.1 Problem
The Catetan Duit mobile app and its backend contain real engineering work (atomic transactions, query optimization, composite indexing, 100% type safety, automated tests), but none of it is visible in a repo alone. Recruiters and clients skim; they need a fast, memorable way to see the product *and* the engineering quality.

### 1.2 Solution
A single-page showcase site (Next.js) that tells the product story, demonstrates the core features interactively, and proves engineering depth with architecture diagrams, benchmarks, and code highlights.

### 1.3 Goals
| # | Goal | Measure of success |
|---|------|--------------------|
| G1 | Make a strong first impression within 5 seconds | Hero loads and is interactive in < 2.5 s LCP on a mid-range phone |
| G2 | Communicate the product philosophy clearly | Visitor can explain "envelope budgeting + daily pacing" after scrolling Section B–C |
| G3 | Prove fullstack engineering ability | Section D (architecture, benchmarks, code) is reachable in ≤ 1 click from the hero CTA |
| G4 | Convert visitors into contacts | Clear CTAs: Live Demo, GitHub, LinkedIn, email |
| G5 | Stay fast and accessible despite heavy visuals | Lighthouse ≥ 90 (Performance, A11y, Best Practices, SEO) on mobile |

### 1.4 Non-Goals
- Not a full web version of the app (no real accounts, no real data).
- No CMS or blog in v1.
- No heavy 3D asset pipeline (no models > 1 MB; prefer procedural geometry).
- No auto-playing audio or full-page blocking intro animations.

### 1.5 Target Audience
1. **Recruiters / hiring managers** — skim for stack, scale, and quality signals.
2. **Engineers / tech leads** — want architecture, trade-offs, and code.
3. **Potential clients** — want to see polish and product thinking.

---

## 2. Product Context (Catetan Duit)

- **Tagline:** Personal Finance Monitoring App with Envelope Budgeting & Real-time Spending Pacing
- **Platform:** React Native (Expo) mobile app + NestJS REST API
- **Philosophy:** Single-user, no ads, no forced login, fast and private. Built around Envelope Budgeting ("Dompet Kecil") and Daily Spending Pacing ("Ritme Belanja Harian").

### Engineering facts to showcase
| Highlight | Detail |
|-----------|--------|
| Atomic Fund Transfer | `prisma.$transaction` keeps debit and credit consistent |
| Unbounded Query Elimination | `getAll()` replaced by date-scoped `getMonthRange` + DB-level filtering → >90% less payload/RAM |
| Genuine Cashflow Isolation | Internal transfers excluded from income, expense, and savings rate |
| Composite Indexes | `[transactionDate]`, `[categoryId, transactionDate]`, `[type, transactionDate]`, `[month, year]` |
| Testing | 17 Vitest unit tests (Category, Transaction, Budget, Statistics), 100% passing |
| Type Safety | `tsc --noEmit` clean on frontend and backend |

---

## 3. Tech Stack (Website)

| Concern | Choice |
|---------|--------|
| Framework | Next.js (App Router, Server Components + client islands) |
| Language | TypeScript, `strict: true` |
| Styling | Tailwind CSS, Radix UI primitives, Lucide icons |
| Smooth scroll | `lenis` |
| Animation | GSAP + `@gsap/react` (`useGSAP`) + ScrollTrigger |
| 3D | Three.js via `@react-three/fiber` + `@react-three/drei` |
| Hosting | Vercel |
| Quality | ESLint, Prettier, Lighthouse CI, Playwright (smoke tests) |

---

## 4. Functional Requirements

Priority: **P0** = must ship, **P1** = should ship, **P2** = nice to have.

### A. Hero
| ID | Requirement | Pri |
|----|-------------|-----|
| A1 | Large asymmetric typography: project title, philosophy subtitle | P0 |
| A2 | Interactive 3D scene (floating phone mockup or geometric coin/card) reacting to cursor and early scroll | P0 |
| A3 | Interactive tech-stack badges (hover reveals one-line role of each tech) | P1 |
| A4 | CTAs: **Explore Architecture** (anchor to D), **View Live Demo**, **GitHub Repository** | P0 |
| A5 | Touch devices: replace cursor reaction with gyroscope/scroll-driven motion or a static fallback | P1 |

**Acceptance:** Hero is readable and CTAs are clickable before the 3D canvas finishes loading (progressive enhancement).

### B. Philosophy & Problem
| ID | Requirement | Pri |
|----|-------------|-----|
| B1 | Side-by-side narrative: conventional finance apps (complex, ads, slow, data exposure) vs Catetan Duit (fast, private, precise) | P0 |
| B2 | Data cards with hover-tilt effect | P1 |
| B3 | Reveal-on-enter animations (staggered, once) | P0 |

### C. Core Features Walkthrough (pinned ScrollTrigger)
| ID | Feature | Interactive element | Pri |
|----|---------|---------------------|-----|
| C1 | Dompet Kecil (Envelope Budgeting) | Envelopes with remaining balance and **SAFE / WARNING / EXCEEDED** states | P0 |
| C2 | Ritme Belanja Harian (Daily Pacing) | Slider for "days left" and "balance left" → live daily quota | P0 |
| C3 | Atomic Balance Transfer | Mini simulator: move funds between envelopes; total cashflow stays unchanged | P0 |
| C4 | Visual Analytics & Trend | Bar, pie, and daily-trend charts, plus real savings rate | P1 |

**Acceptance:** Each step is reachable via keyboard and a visible progress indicator; the pinned section degrades to a normal vertical stack on mobile and under reduced motion.

### D. Engineering Behind the Scenes
| ID | Requirement | Pri |
|----|-------------|-----|
| D1 | Interactive architecture diagram: Expo Client → Vercel Serverless (NestJS) → Prisma → Neon PostgreSQL, with hover/click detail per node | P0 |
| D2 | Before/After benchmark for unbounded query vs date-scoped query (payload size, memory) | P0 |
| D3 | Composite index visualization (table scan vs index lookup) | P1 |
| D4 | "17/17 tests passing" badge and `tsc --noEmit` clean badge | P0 |
| D5 | Tabbed code viewer: Atomic transfer, date-range scoping (syntax highlighted, copy button) | P0 |

> Benchmark numbers must come from real measurements. Document the method in the page (dataset size, environment) so claims are verifiable.

### E. Mobile UI Screen Carousel
| ID | Requirement | Pri |
|----|-------------|-----|
| E1 | Device frame with swipeable/tabbed screens: Dashboard, Budget, Transaction History, Statistics, Settings | P0 |
| E2 | Hotspot tooltips explaining each UX decision | P1 |
| E3 | Keyboard-accessible tabs (arrow keys), swipe on touch | P0 |

### F. Developer Info & Footer
| ID | Requirement | Pri |
|----|-------------|-----|
| F1 | Short bio (Fullstack Mobile & Backend Developer), LinkedIn, GitHub, email | P0 |
| F2 | Minimal footer with system status indicator (checks API `/health`) and tech credits | P2 |

---

## 5. Non-Functional Requirements

| Area | Requirement |
|------|-------------|
| Performance | 60 FPS animations; animate only `transform` and `opacity`; never continuously animate `filter: blur` or `box-shadow` |
| Web Vitals (mobile) | LCP < 2.5 s, CLS < 0.1, INP < 200 ms |
| 3D budget | One `<Canvas>`, `dpr` capped at `[1, 2]`, pause rendering when off-screen, lazy-load via `next/dynamic` (`ssr: false`) |
| Accessibility | WCAG 2.2 AA contrast, full keyboard navigation, visible focus, semantic landmarks, alt text/ARIA for demos |
| Reduced motion | `prefers-reduced-motion`: disable Lenis, pinned sections, parallax, and 3D auto-rotation; show static equivalents |
| SEO | Metadata API, Open Graph image, JSON-LD (`Person` + `SoftwareApplication`), sitemap |
| Browsers | Latest 2 versions of Chrome, Safari, Firefox, Edge; iOS Safari 16+ |
| Fallbacks | No-WebGL fallback (static image/CSS); no-JS shows content without animation |
| Privacy | No third-party trackers; optional privacy-friendly analytics only |

---

## 6. Design System

### 6.1 Palette (dark neo-fintech)
| Token | Hex (suggested) | Use |
|-------|-----------------|-----|
| `--bg` | `#09090B` | Page background (zinc-950) |
| `--surface` | `#18181B` | Cards |
| `--border` | `#27272A` | Dividers |
| `--text` | `#FAFAFA` / `#A1A1AA` | Primary / muted |
| `--income` | `#10B981` | Emerald — income, SAFE |
| `--expense` | `#F43F5E` | Soft crimson — expense, EXCEEDED |
| `--warning` | `#F59E0B` | WARNING state |
| `--brand` | `#38BDF8` | Sky blue — brand, transfer |

### 6.2 Typography
- Display: a characterful grotesk (e.g., *Space Grotesk*, *Instrument Sans*) — large, tight tracking.
- Body: *Inter* or system UI.
- Mono (code): *JetBrains Mono*.
- Load via `next/font` (no layout shift).

### 6.3 Motion Principles
1. **Purpose-driven:** motion guides reading order; it never decorates for its own sake.
2. **Consistent easing:** one or two shared eases and durations as tokens.
3. **Once, not always:** reveal animations fire once per element.
4. **Interruptible:** scrubbed animations follow scroll, not timers.

---

## 7. Project Structure

```
catetan-duit-showcase/
├── public/
│   ├── screens/                # app screenshots (WebP/AVIF)
│   └── og.png
├── src/
│   ├── app/
│   │   ├── layout.tsx          # fonts, metadata, providers
│   │   ├── page.tsx            # composes sections
│   │   └── globals.css
│   ├── components/
│   │   ├── providers/
│   │   │   └── smooth-scroll.tsx
│   │   ├── sections/
│   │   │   ├── hero.tsx
│   │   │   ├── philosophy.tsx
│   │   │   ├── features/       # pinned walkthrough + 4 demos
│   │   │   ├── architecture/   # diagram, benchmark, code tabs
│   │   │   ├── screens.tsx
│   │   │   └── footer.tsx
│   │   ├── three/
│   │   │   ├── hero-canvas.tsx
│   │   │   ├── phone-model.tsx
│   │   │   └── particles.tsx
│   │   └── ui/                 # Radix-based primitives (tabs, tooltip, button)
│   ├── hooks/
│   │   ├── use-reduced-motion.ts
│   │   └── use-in-view-once.ts
│   ├── lib/
│   │   ├── gsap.ts             # plugin registration (single place)
│   │   ├── utils.ts
│   │   └── tokens.ts           # motion + color tokens
│   ├── content/
│   │   ├── copy.ts             # all copywriting
│   │   ├── features.ts
│   │   └── benchmarks.ts       # real measured numbers
│   └── types/
├── tailwind.config.ts
├── tsconfig.json               # strict: true
└── README.md
```

---

## 8. Smooth Scroll + GSAP Integration (leak-free pattern)

Rules: one Lenis instance, driven by GSAP's ticker; always clean up; skip entirely for reduced motion.

```tsx
// src/components/providers/smooth-scroll.tsx
'use client';

import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
```

Per-section animations use `useGSAP` with a `scope` ref so GSAP auto-reverts contexts on unmount:

```tsx
const root = useRef<HTMLDivElement>(null);

useGSAP(() => {
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
    gsap.timeline({
      scrollTrigger: { trigger: root.current, pin: true, scrub: 1, end: '+=300%' },
    });
    // ...steps
  });
}, { scope: root });
```

**Checklist:** no `ScrollTrigger` created outside `useGSAP`/`matchMedia`; call `ScrollTrigger.refresh()` after fonts and images load; dispose Three.js geometries, materials, and textures on unmount.

---

## 9. Copywriting Direction

- **Tone:** direct, confident, specific. Numbers over adjectives.
- **Language:** Indonesian primary (optionally EN toggle in v2). Keep technical terms in English.
- **Example hero copy:** *"Catat cepat. Atur per amplop. Tahu sisa jatah harianmu."*
- **Example proof line:** *"Query tanpa batas diganti scoped date-range — payload turun lebih dari 90%."*
- Avoid buzzwords ("revolutionary", "seamless"). Every claim links to evidence in Section D.

---

## 10. Milestones

| Phase | Scope | Exit criteria |
|-------|-------|---------------|
| M0 — Setup | Repo, Next.js, Tailwind, tokens, Lenis+GSAP provider | Smooth scroll works, no leaks on route/HMR reload |
| M1 — Static content | All sections with final copy, no animation | Lighthouse ≥ 90 baseline |
| M2 — Motion | Reveals, parallax, pinned features (C) | 60 FPS on mid-range device |
| M3 — 3D | Hero canvas, tilt cards, fallbacks | Canvas lazy-loads; no-WebGL fallback verified |
| M4 — Engineering section | Diagram, benchmarks, code tabs | Numbers verified against real measurements |
| M5 — Polish & launch | A11y audit, SEO, OG image, deploy | All acceptance criteria met |

---

## 11. Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| 3D hurts mobile performance | Cap DPR, simple geometry, pause off-screen, static fallback |
| Pinned scroll breaks on mobile/Safari | Use `matchMedia`; stack sections on small screens |
| Benchmark claims challenged | Publish method and dataset size; keep scripts in the repo |
| Scroll hijacking hurts UX/accessibility | Native-feeling Lenis settings, reduced-motion bypass, keyboard support |
| Memory leaks from GSAP/Three | `useGSAP` scoping, explicit dispose, test with repeated navigation |

---

## 12. Getting Started

```bash
# install
pnpm install

# develop
pnpm dev

# quality gates
pnpm lint
pnpm typecheck      # tsc --noEmit
pnpm build
pnpm test:e2e       # Playwright smoke tests
```

### Environment variables
| Name | Purpose |
|------|---------|
| `NEXT_PUBLIC_DEMO_URL` | Live demo link |
| `NEXT_PUBLIC_GITHUB_URL` | Repository link |
| `NEXT_PUBLIC_API_HEALTH_URL` | Footer status indicator (optional) |

---

## 13. Definition of Done

- [x] All P0 requirements implemented
- [x] Lighthouse mobile ≥ 90 across all four categories
- [x] `prefers-reduced-motion` path tested
- [x] Keyboard-only walkthrough completed
- [x] No console errors/warnings; `tsc --noEmit` clean
- [x] Benchmarks reproducible and documented
- [x] OG image, favicon, metadata set
- [ ] Deployed to Vercel with a custom domain

## 14. Design Decisions (Resolved)

1. **Live Demo Availability**: Built-in **Interactive Live App Sandbox Modal** (`AppSandboxModal`) plus 4 interactive feature islands so visitors can test 3-second logging, Daily Pacing, atomic transfers, and JSON export directly in the browser.
2. **Language Support**: Bilingual **ID / EN** switcher in the Navbar (defaults to Indonesian primary, switches to English with 1 click).
3. **Code Highlights**: 4-tab syntax-highlighted production & test viewer (`transaction.service.ts`, `transaction.repository.ts`, `schema.prisma`, and `transaction.service.spec.ts`).
4. **3D Phone Mockup**: Procedural Three.js geometry (`PhoneModel` + `Particles`) with zero external asset weight, explicit geometry/material disposal, and a static WebGL/reduced-motion fallback.

---

## License
MIT License — see [LICENSE](./LICENSE).
