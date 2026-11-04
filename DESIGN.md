# DESIGN.md: Catetan Duit Showcase Direction

## Design Read

Reading this as: **Product showcase and systems engineering dossier** for **recruiters, tech leads, and potential clients**, in a **Precision Financial Ledger (Buku Kas Presisi)** visual language, dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

## Three Dials

- **ENERGY: 2 (Balanced, Authoritative)**: High-contrast typographic hierarchy and live interactive financial instruments without neon trend-stacking or decorative clutter.
- **RHYTHM: 3 (Varied, Asymmetric)**: Each section uses a distinct structural composition suited to its content rather than repeating a centered title + card grid.
- **MOTION: 2 (Purposeful Transitions & Scrubbed Walkthrough)**: Scroll-linked step progression in the features workbench and interactive 3D inspection with an explicit pause control and full `prefers-reduced-motion` support.

## Identity Motif: "Buku Kas Presisi" (Precision Accounting Sheet)

If the logo and product name were swapped out, the page remains recognizable through its accounting-sheet structure:
1. **Exposed 1px Hairline Ledger Grid**: Sections and instruments are framed by crisp 1px structural borders (`var(--border)`) with exposed index coordinates (`01`, `02`, `03`, `04`) and tabular column headers.
2. **Tabular Rupiah Accounting Figures**: All currency, latency, and payload metrics use `font-mono tabular-nums` so digits align vertically across rows like a real financial statement.
3. **Tri-State Envelope Threshold Meter**: Every budget bar displays hard threshold markers at `75%` (WARNING) and `100%` (EXCEEDED).

## Color System (R-29: 2 Core Semantic Colors + 1 Accent + Neutrals)

- **Neutral Surface (Dark Ledger / Light Paper)**:
  - Dark mode: `#09090B` canvas, `#121215` surface, `#27272A` hairline border, `#FAFAFA` primary ink, `#A1A1AA` muted ink.
  - Light mode: `#F8FAFC` canvas, `#FFFFFF` surface, `#CBD5E1` hairline border, `#09090B` primary ink, `#475569` muted ink.
- **Core Color 1 (Solvent / SAFE / Income)**: Emerald `#10B981` (dark) / `#059669` (light).
- **Core Color 2 (Threshold Alert / Expense)**: Crimson `#F43F5E` (exceeded/expense) & Amber `#F59E0B` (75% warning threshold).
- **Deliberate Accent (Interactive Focus & Atomic Transfer)**: Sky `#38BDF8` (dark) / `#0284C7` (light), restricted to the primary CTA, active tab indicator, and internal transfer links.

## One-Line Reasons for Major Decisions (R-31)

- **Why this palette?** Dark carbon and crisp paper neutrals keep dense financial tables legible, while emerald, amber, and crimson map directly to the app's `SAFE`, `WARNING`, and `EXCEEDED` budget states.
- **Why this layout rhythm (RHYTHM 3)?** Each section presents a different kind of evidence: Hero is an asymmetric split with a 3D hardware preview; Philosophy is a two-column contrast ledger; Features is an indexed interactive workbench; Architecture is a technical specification sheet; Screens is a hardware inspection studio.
- **Why this typography?** Self-hosted variable geometric sans-serif (`ledger-sans.woff2`) and tabular monospace (`ledger-mono.woff2`) loaded via `next/font/local` guarantee zero external network requests, zero CLS, and strict vertical digit alignment (`tabular-nums`) across Rupiah amounts, SQL index columns, and millisecond benchmarks.
- **Why custom ledger iconography and selective status icons?** The brand mark uses a custom precision ledger-and-envelope SVG glyph rather than a generic wallet icon, while functional icons indicate concrete system operations (database layers, state status, copy/reset actions).
- **Why this spacing?** Generous vertical section breaks (`py-20` to `py-28`) separate distinct mental models, while tight internal ledger rows (`p-4` to `p-6`) allow side-by-side comparison without scrolling.
- **Why use interactive panels instead of static cards?** Recruiters and engineers verify engineering quality faster by manipulating live envelope balances, daily pacing sliders, and rollback error states than by reading static claims.
- **Why procedural 3D geometry in the hero?** A procedural Three.js phone chassis renders the app's envelope bars at 60 FPS with zero external model download weight and disposes cleanly on unmount.
- **Why include a Light/Dark theme toggle?** Providing both Dark Ledger and Light Paper modes respects user reading preference and satisfies R-21 and R-34 across all components.
