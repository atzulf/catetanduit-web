# Design System Master: Catetan Duit

## 1. Design Dials & Aesthetic Direction
- **Domain:** Personal Finance & Connected Sub-Wallet Tracker (*Buku Kas Dompet Terhubung*)
- **Variance:** `7/10` (Asymmetric 7:5 editorial ledger grids paired with interactive 3D and 2D financial instruments)
- **Motion:** `7/10` (Purposeful GSAP scroll reveals, live counter interpolations, and demand-driven Three.js hardware inspection)
- **Density:** `6/10` (Structured financial ledger density with `1px` borders and `4pt/8dp` spacing rhythm)

## 2. Color Tokens (Dark Obsidian Ledger + Light Paper Mode)

| Role | Dark Mode (`html.dark`) | Light Mode (`html.light`) | CSS Variable | Usage |
|------|-------------------------|---------------------------|--------------|-------|
| Background Primary | `#09090B` | `#FAF8F5` | `--bg-canvas` | Main page canvas |
| Elevated Card / Surface | `#121215` | `#F3EFEA` | `--bg-surface` | Simulator cards & ledger rows |
| Elevated Recessed | `#18181B` | `#EAE4DC` | `--bg-elevated` | Wells, code/formula boxes, inputs |
| Text Primary | `#FAFAFA` | `#09090B` | `--text-primary` | Headings, primary balances (>= 4.5:1) |
| Text Secondary | `#D4D4D8` | `#27272A` | `--text-secondary` | Body prose, explanations (>= 4.5:1) |
| Text Muted | `#A1A1AA` | `#52525B` | `--text-muted` | Captions, metadata labels (>= 4.5:1) |
| Accent Primary | `#38BDF8` | `#0369A1` | `--accent-sky` | Active selection, Pacing Harian, focus ring |
| Semantic Safe / Income | `#10B981` | `#047857` | `--semantic-safe` | Kas Bebas, Pemasukan, status Aman |
| Semantic Warning | `#F59E0B` | `#B45309` | `--semantic-warn` | Status Mendekati Plafon (75%-99%) |
| Semantic Danger / Expense | `#F43F5E` | `#BE123C` | `--semantic-danger` | Pengeluaran, status Melebihi Plafon (>=100%) |
| Border Hairline | `#27272A` | `#D6D0C4` | `--border-hairline` | 1px structural ledger dividers |

## 3. Typography & Scannable Hierarchy
- **Sans Font (`--font-sans`):** `Plus Jakarta Sans` (self-hosted variable font via `next/font/local`, `display: swap`)
- **Mono Font (`--font-mono`):** `JetBrains Mono` (self-hosted variable font with `font-variant-numeric: tabular-nums` for all `Rp` currency figures, percentages, and dates)
- **Rules:**
  - Apply `text-balance` on section headings (`h1`, `h2`, `h3`) to prevent orphan words.
  - Apply `text-pretty` and `max-w-[65ch]` on body paragraphs for optimal reading measure.
  - Maintain minimum `16px` (`text-base`) body copy on mobile and `1.5` to `1.65` line-height.

## 4. Layout, Touch & Accessibility Rules (UI/UX Pro Max Priority 1-5)
- **Viewport & Scroll Clearance:** Use `min-h-dvh` on root containers and `scroll-padding-top: 5rem` on `html` so sticky navigation (`h-16`) never obscures keyboard-focused elements (`focus-not-obscured`).
- **Touch Target Minimum & Spacing:** Every interactive button, tab, hotspot pin, and link must maintain `min-h-11` (`44px`) and at least `8px` (`gap-2`) separation between adjacent tap targets on mobile.
- **Tactile Press Feedback:** Interactive controls use `touch-action: manipulation` and subtle scale feedback (`active:scale-[0.98]`) without shifting surrounding layout bounds.
- **Contextual Live Status Regions:** Dynamic financial simulators announce contextual status updates via `role="status" aria-atomic="true"` without stealing keyboard focus.
- **Modal Accessibility:** Modals support `Escape` key dismissal, backdrop click dismissal, initial focus placement, and inline undo feedback on transaction submission.

## 5. Motion & 3D Guidelines (UI/UX Pro Max Priority 7)
- **GSAP Choreography:** Use `overwrite: "auto"` for interruptible transitions and wrap all scroll/entrance animations inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`.
- **Three.js Hardware Viewport:** Use `THREE.ACESFilmicToneMapping` on the WebGL renderer for realistic metallic titanium reflections while keeping the mobile screen surface at `toneMapped={false}` with `THREE.SRGBColorSpace` for exact screenshot fidelity.

## 6. Canonical Pre-Delivery Checklist
- [x] No emojis used as structural UI icons (Lucide & custom SVG icons with `aria-hidden="true"` when decorative)
- [x] `cursor-pointer` and `touch-action: manipulation` on all clickable elements
- [x] Visible `:focus-visible` ring (`2px` `#38BDF8`) on all interactive controls
- [x] Light and Dark mode text contrast >= 4.5:1 verified across surfaces
- [x] `prefers-reduced-motion` respected in CSS, GSAP, Lenis, and Three.js
- [x] Zero horizontal overflow across 375px, 768px, 1024px, and 1440px viewports
