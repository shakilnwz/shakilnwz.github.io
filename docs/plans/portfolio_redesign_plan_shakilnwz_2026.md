# Complete Redesign & Rethink Plan: `shakilnwz` (2026)

**Status:** Phase 1 done, Phase 2 next (2026-11-29).

## Execution Checklist

- [x] **Pre-step — SpecForge Alignment:** Add 2026 terms to `docs/reference/glossary.md`, approve `ADR-0003`, draft and approve Specs `0004`–`0006`, mark `0001`–`0003` superseded
- [x] **Phase 1 — Asset Migration, Cleanup & Design System Foundation:**
  - [x] Migrate `logo.svg`, `avatar-formal.webp`, and `icons.json` out of `src/assets/`, update `scripts/build-logo-glb.mjs`, verify `pnpm run build:logo`, and delete legacy `src/assets/` and `src/modules/timeline/`
  - [x] Remove `@fontsource-variable/*` packages and configure `Space_Grotesk` + `Open_Sans` via `next/font/google` in `src/app/layout.tsx`
  - [x] Author preserved obsidian dark tokens (`#000000`, `#09090B`, `#0A0A0D`, `#0E2F73`, `#7287FD`, `#CAD2FF`), `--font-mono` alias, and light A4 `@media print` rules in `src/app/globals.css`
  - [x] Upgrade `EmblemMark` (`src/shared/ui/emblem-mark.tsx`) to exact `45×40` chevron-and-blade vector (`variant="dark"` and `variant="brand"`)
  - [x] Upgrade Zod v4 schemas and typed datasets across `profile`, `showcase` (`freeCodeCamp` removed), and `writing` (3 local notes + LinkedIn article)
- [ ] **Phase 2 — Core Shell, Navigation & Homepage (`/`) Rethink:** Matte `56px` `SiteHeader`, mobile `IndexDrawer`, `SiteFooter`, and 5-band `/` (`0` projects, `EmblemFieldStaticFallback`)
- [ ] **Phase 3 — `/projects`, Supporting Routes & Contained 3D Emblem Stage:** Tiered `/projects`, `/about`, `/articles` + `/articles/[slug]`, `/contact` + `functions/api/contact.js`, isolated light-A4 `/resume` & `/bio`, and lazy `/` `EmblemFieldEngine` + `sn-logo.glb`
- [ ] **Phase 4 — Performance, Accessibility, Print Parity & Release Verification:** Full quality gates (`pnpm knip`, `pnpm test:e2e`, `./.ai/bin/check`), Chromium A4 Print-to-PDF check, Lighthouse, `:focus-visible`, and `prefers-reduced-motion` verification

This specification rebuilds `shakilnwz.github.io` / `shakilnwz.pages.dev` from first principles. Rather than discarding Shakil Nawaz's established visual equity, it replaces frosted dark-glass SaaS conventions (`backdrop-blur-*` cards, shrinking floating-pill navbar, eager full-viewport scroll-morph) with a disciplined matte **Obsidian Architectural Monograph** system that **explicitly preserves** the signature `#000000` / `#09090B` / `#0E2F73` / `#7287FD` / `#CAD2FF` color palette and the custom geometric chevron-and-blade brand Emblem (both 2D SVG and 3D `sn-logo.glb`). It defines the brand strategy, visual design system, information architecture, contained WebGL/motion architecture, Next.js 16 implementation blueprint, and execution guardrails required to implement the rebuild cleanly without aesthetic drift or engineering regressions.

---

## 1. Product & Brand Rethink (First Principles)

### The Core Diagnosis
The current `nextjs-rethink` build retains strong brand color equity (`#000000` canvas, `#0E2F73` Deep Cobalt Navy, `#7287FD` Periwinkle Indigo) and a distinctive geometric **Emblem** (`sn-logo.glb` and SVG mark), while projecting a **2023–2024 freelance/learning identity** wrapped in frosted dark-glass UI chrome (`backdrop-blur-*` panels, shrinking floating pill header). Five structural issues actively weaken seniority and clarity in 2026:

1. **Misaligned Seniority Signal:** Leading with a `SkillTimeline` from 2023 and showcasing tutorial-era work (e.g., `freeCodeCamp` RWD) anchors the visitor's impression below Shakil Nawaz's actual 2026 operating level as a Frontend Developer at Genforge LLC.
2. **Diluted Positioning:** The 3-tab `FocusSelector` (`Frontend` / `Backend` / `WordPress`) hides core capabilities behind clicks and frames the engineer as a fragmented generalist rather than a cohesive systems builder.
3. **Hollow Content Surface:** A 1-card `Writing` section on `/` draws immediate attention to sparsity, while a project grid on `/` reduces the homepage to a link directory.
4. **Frosted-Glass Chrome & Floating Pill Friction:** Translucent blurred panels and a shrinking centered floating pill header trade crisp typographic precision for dated SaaS glassmorphism, while `EmblemMark` currently renders simplified placeholder polygons (`100×100`) instead of the exact `45×40` chevron-and-blade brand geometry.
5. **Global Canvas Contention:** Mounting `StageCanvasThree` across `src/app/layout.tsx` forces the 3D Emblem to emerge from the header across routes and compete behind body copy on every page.

### 2026 Brand Positioning: The Physics-Trained Design Engineer
Shakil Nawaz's genuine differentiator is **analytical rigor applied to tactile interfaces**: a BSc in Physics and QA background (precision, boundary testing, measurement) combined with production React/Next.js/TypeScript architecture, WebGL/motion craft, and years of commercial delivery across Laravel and WordPress.

* **Narrative Voice:** Architectural, calm, concrete, zero hype. Reads like a Swiss studio specification sheet—never a marketing landing page. Avoid phrases like *"passionate developer,"* *"pixel-perfect,"* or *"bringing ideas to life."* Let metrics, constraints, and live interactive execution do the talking.
* **Primary Audience Journeys:**
  * **Engineering Managers & Staff Engineers:** Verify technical taste, DOM/WebGL discipline, TypeScript rigor, and architectural decision-making within 10 seconds on `/`, then inspect `/projects` and `/articles`.
  * **Founders & Product Leads:** Assess end-to-end product ownership (UI craft + performance budgets + shipping reliability) and reach `/contact`.
  * **Recruiters:** Confirm current role (Frontend Developer at Genforge LLC), location (Dhaka, Bangladesh), stack clarity, and download/print a clean A4 `/resume` in two clicks.
  * **Selective Clients:** Evaluate commercial delivery range on `/projects` and submit a scoped brief via `/contact`.

### Component & Route Disposition Audit

| Current Element / Route | Decision | Architectural Rationale |
| :--- | :--- | :--- |
| `Selected Projects` on `/` | **RETIRE** | Violates Hard Constraint #1; weakens `/` by turning it into a redundant preview grid. All project work moves exclusively to `/projects`. |
| `FocusSelector` (3-tab switcher) | **RETIRE** | Forces click-friction to read core competencies. Replace with a scannable, exposed **Capabilities & Constraints Ledger** on `/`. |
| `SkillTimeline` (9 milestones from 2023) | **RETIRE** | Chronological "learning" widgets signal junior status and rot quickly. Replace with a concise **Career Trajectory** inside `/about` (Genforge LLC, Independent Delivery, Physics/QA foundations). |
| `src/modules/timeline` | **RETIRE** | Fold career history into `src/modules/profile` to simplify module boundaries and eliminate dead exports. |
| `Writing` (1-card section on `/`) | **REINVENT** | Replace heavy card with a compact typographic **Field Notes Index** (date, title, source/read-time) backed by 3 concise static engineering notes plus the existing external LinkedIn post. |
| **2D Brand Emblem (`EmblemMark`, `src/app/icon.svg`, `logo.svg`)** | **KEEP & UPGRADE** | Replace `src/shared/ui/emblem-mark.tsx`'s simplified `100×100` placeholder polygons with the exact `45×40` two-path geometric chevron-and-blade geometry from `src/assets/icons/logo.svg` / `src/app/icon.svg` (`variant="dark"` using `#CAD2FF` + `#7287FD` from `logo_dark.svg` on dark UI chrome, and `variant="brand"` using `#0E2F73` + `#7287FD` from `logo_light.svg` on favicon, light A4 print sheets, and 3D mesh). Preserve the canonical vector source for `scripts/build-logo-glb.mjs` (`pnpm run build:logo`) before removing legacy `src/assets/`. |
| **Persistent full-screen `StageCanvasThree` + `sn-logo.glb` scroll morph** | **CONTAIN & REFACTOR** | Retire the persistent full-viewport background canvas, `StageSlot`, `subscribeLogoEmerge`, header-emerge morph, and `MeshSurfaceSampler` particle scatter. **Keep `public/models/sn-logo.glb`**, `GLTFLoader`, and `scripts/build-logo-glb.mjs`, and mount the 3D Emblem exclusively inside the contained `/` hero architectural frame over a procedural `#0E2F73`/`#7287FD` Harmonic Contour Field. |
| `/projects` (flat external cards + 4 pills) | **REINVENT** | Split into **Tier 1 Flagship Engineering Dossiers** (problem, architecture decision, outcome, expandable technical spec) and **Tier 2 Production Archive** (dense filterable ledger). Retire `freeCodeCamp` RWD from `/projects`. |
| `/about`, `/articles`, `/contact` | **KEEP & ELEVATE** | Maintain clean URLs; sharpen each route's single responsibility. Reframe `/articles` visually as **Engineering Notes** with local static detail routes (`/articles/[slug]`). |
| `/resume`, `/bio` | **KEEP & ISOLATE** | Zero-WebGL, print-native routes rendered inside an authentic light A4 paper frame (`#FFFFFF` / `#0E2F73` / `#111827`) on screen with crisp `@media print` A4 output. |

---

## 2. Visual Design System: Preserved Dark Brand Palette & Brand Emblem

### Selected Visual Direction: Obsidian Architectural Monograph (Preserved Brand Palette)
**Visual Thesis:** Inspired by Swiss technical monographs, Dieter Rams' matte black hardware instruments, and precision engineering schematics—executed natively in Shakil Nawaz's established pure-obsidian, Deep Cobalt Navy (`#0E2F73`), and Periwinkle Indigo (`#7287FD`) brand system. Frosted glass (`backdrop-blur-*`), neon glow blooms, and shrinking floating-pill navbars are eliminated in favor of matte solid surfaces, exposed `1px` architectural hairlines, crisp tabular typography, and the signature chevron-and-blade Emblem.

* **Why This Wins:** It honors existing brand recognition (the `#0E2F73` / `#7287FD` / `#CAD2FF` obsidian identity and iconic two-part Emblem visitors and recruiters already know) while elevating execution from "2024 frosted glass template" to calibrated engineering craft—and keeping crisp light `#FFFFFF` A4 sheets for `/resume` and `/bio`.

#### Preserved Dark Surface & Brand Color System (Exact Tokens — WCAG 2.1 AA Verified)

* `--surface-canvas`: `#000000` (Pure Obsidian — primary page ground; matches current `--color-base-y`)
* `--surface-elevated`: `#09090B` (Matte Carbon — fixed `56px` header bar, structured panels, form inputs; matches `--color-base-x`)
* `--surface-recessed`: `#0A0A0D` (Deep Instrument Bay — table headers, technical chips, hero 3D specimen bay; matches `--color-surface`)
* `--surface-hover`: `#12131A` (Subtle cobalt-tinted hover surface — fully opaque, zero blur)
* `--ink-primary`: `#FFFFFF` (Pure White — headings & display copy; **21.00:1** contrast on `#000000`)
* `--ink-body`: `#F4F4F5` (Crisp Zinc — primary body copy; matches `--color-brand-x`; **19.11:1** on `#000000`, **18.10:1** on `#09090B`)
* `--ink-secondary`: `#A1A1AA` (Technical Zinc — supporting copy; matches `--color-ink-muted`; **8.19:1** on `#000000`, **7.76:1** on `#09090B`, **7.71:1** on `#0A0A0D`)
* `--ink-muted`: `#8B8B95` (Drafting Slate — metadata indices, captions, timestamps; **6.22:1** on `#000000`, **5.90:1** on `#09090B`)
* `--border-structural`: `rgba(255, 255, 255, 0.10)` (Exposed `1px` architectural hairlines; zero drop-shadows, zero blur)
* `--border-strong`: `rgba(114, 135, 253, 0.42)` (Interactive hover/active structural borders — periwinkle hairline)
* `--brand-primary`: `#0E2F73` (Deep Cobalt Navy — preserved primary brand color; primary solid CTA button fill with `#FFFFFF` ink at **12.55:1**, light/print Emblem chevron, 3D chevron mesh, WebGL contour trough)
* `--brand-primary-hover`: `#163F96` (Cobalt Navy hover state; `#FFFFFF` ink at **9.61:1**)
* `--brand-accent`: `#7287FD` (Periwinkle Indigo — preserved signature accent; active route indicator bar, primary links, keyboard `:focus-visible` outlines, `::selection` highlight with `#000000` ink at **6.60:1**, Emblem blade, WebGL contour crest; **6.60:1** on `#000000`, **6.25:1** on `#09090B`, **6.21:1** on `#0A0A0D`)
* `--brand-accent-hover`: `#94A5FF` (Bright Periwinkle hover; **9.09:1** on `#000000`, **8.61:1** on `#09090B`)
* `--brand-highlight`: `#CAD2FF` (Ice Periwinkle — dark-surface Emblem chevron from `logo_dark.svg` & high-contrast telemetry accents; **14.17:1** on `#000000`, **13.43:1** on `#09090B`)
* `--status-error`: `#F87171` (Accessible validation error ink on dark surfaces; **7.59:1** on `#000000`, **7.19:1** on `#09090B`)

#### Light A4 Print & Credential Sheet Sub-Palette (`/resume`, `/bio`, `@media print`)
Preserves the established light print palette already tuned in `src/app/globals.css`:
* Paper sheet ground: `#FFFFFF` (presented centered on `#09090B` matte surround on screen)
* Recessed bands & chip surface: `#F4F6FC`
* Primary print ink: `#111827` (**17.74:1** contrast on `#FFFFFF`)
* Secondary print ink: `#4B5563` (**7.56:1** contrast on `#FFFFFF`)
* Section headings, structural accents & Emblem chevron: `#0E2F73` (**12.55:1** on `#FFFFFF`, **11.62:1** on `#F4F6FC`)
* Emblem blade & secondary rule highlight: `#7287FD`
* Hairline borders: `#D1D5DB`

#### Brand Emblem Specification (2D SVG & 3D Source)
All 2D and 3D instances of the Emblem share one canonical `viewBox="0 0 45 40"` vector construction from `src/app/icon.svg` / `src/assets/icons/logo.svg`:
* **Chevron Path:** `M0 0L16.5483 0L45.0001 18.912L28.2164 39.9999L15.7821 40.0001L31.1011 21.1458L0 0Z`
* **Blade Path:** `M22.9785 0L33.4648 0L10.7895 39.9999L0 39.9999L22.9785 0Z`
* **Variant Matrix (`EmblemMark`):**
  * `variant="dark"` (Header, Footer, Mobile Drawer, dark static SVG fallback): `#CAD2FF` chevron + `#7287FD` blade (matching `logo_dark.svg` for crisp visibility against `#000000` / `#09090B`).
  * `variant="brand"` (Favicon `src/app/icon.svg`, `/resume`, `/bio`, light `@media print`, and 3D `sn-logo.glb` materials): `#0E2F73` chevron + `#7287FD` blade (matching `logo_light.svg`).
* **3D Build Source Guardrail:** Before removing legacy `src/assets/`, update `scripts/build-logo-glb.mjs` to read from `src/shared/brand/logo.svg` (or `src/app/icon.svg`) so `pnpm run build:logo` continues generating `public/models/sn-logo.glb` cleanly.

#### Spatial & Grid Architecture
* Max container width `1360px` (`max-w-[85rem]`), strict `8px` spatial unit.
* Exposed 12-column desktop architectural grid with continuous `1px` structural horizontal and vertical dividers (`var(--border-structural)`) separating distinct bands and cells (asymmetric `7/5`, `4/8`, and `3/9` splits).
* Sharp geometry: `rounded-none` on structural containers and layout cells; `rounded-[2px]` maximum on buttons, inputs, and inline technical chips. Zero pills (`rounded-full` forbidden except for status dots).

#### Motion Personality
Calibrated mechanical instrument. Crisp deceleration curve (`cubic-bezier(0.22, 1, 0.36, 1)`), short durations (`180ms–420ms`), zero spring bounce, zero floating idle animations.

---

### Complete Typographic System (`Space Grotesk` + `Open Sans` Only)

**Hard Constraint Compliance:** `Inter`, `JetBrains Mono`, and default browser monospace stacks are completely removed. Both families load via `next/font/google` in `src/app/layout.tsx` and are bound in Tailwind v4's `@theme inline` block—including explicitly aliasing `--font-mono` to `var(--font-space-grotesk)` so no utility class can accidentally render a third font.

#### Solving Metadata, Indices & Code-Adjacent Styling Without Monospace
Instead of relying on monospace for technical flavor, use **`Space Grotesk`** configured with `font-variant-numeric: tabular-nums lining-nums` (`tabular-nums`), uppercase transformation, medium weight (`500`), and wide letter-spacing (`0.08em`). Because Space Grotesk has geometric construction and distinctive sharp ink-trap terminals, tracked uppercase tabular Space Grotesk reads like an architectural blueprint stamp. For inline code/routes (e.g., `POST /api/contact`, `output: 'export'`), use `Space Grotesk` `500` at `0.875em` with `0.015em` tracking inside a recessed `#0A0A0D` chip with a `1px solid rgba(255, 255, 255, 0.14)` border and `#CAD2FF` / `#F4F4F5` ink (shifting to `#F4F6FC` fill with `#D1D5DB` border and `#0E2F73` ink in print).

| Role | Font Family | Weight | Desktop / Fluid Size | Line Height | Tracking | Numeric / Case Rules | Print (`@media print`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | `Space Grotesk` | `600` | `clamp(2.5rem, 5vw, 4.75rem)` | `1.02` | `-0.035em` | `lining-nums` | N/A (screen only) |
| **Page Title (`h1`)** | `Space Grotesk` | `600` | `clamp(2rem, 3.6vw, 3.25rem)` | `1.08` | `-0.03em` | `lining-nums` | `20pt` (`Space Grotesk 700`) |
| **Section Heading (`h2`)** | `Space Grotesk` | `600` | `clamp(1.375rem, 2vw, 1.875rem)` | `1.18` | `-0.02em` | `lining-nums` | `11.5pt` uppercase `0.06em` |
| **Entry Heading (`h3`)** | `Space Grotesk` | `500` | `1.125rem` (`18px`) | `1.3` | `-0.015em` | `lining-nums` | `10.5pt` (`Space Grotesk 600`) |
| **Body Lead** | `Open Sans` | `400` | `clamp(1.0625rem, 1.25vw, 1.25rem)` | `1.6` | `-0.005em` | Default | `10pt` |
| **Body Standard** | `Open Sans` | `400` | `1rem` (`16px`) | `1.68` | `0em` | Default | `9.25pt` (`line-height: 1.45`) |
| **Body Compact / Lists** | `Open Sans` | `400` | `0.9375rem` (`15px`) | `1.6` | `0em` | Default | `8.75pt` (`line-height: 1.4`) |
| **UI Label / Nav / CTA** | `Space Grotesk` | `500` | `0.875rem` (`14px`) | `1.2` | `0.02em` | `tabular-nums` | `8.5pt` |
| **Technical Index / Kicker** | `Space Grotesk` | `500` | `0.75rem` (`12px`) | `1.2` | `0.09em` | `uppercase tabular-nums` | `7.5pt` uppercase `0.08em` |
| **Inline Code / Route Chip** | `Space Grotesk` | `500` | `0.85em` (relative) | `1.3` | `0.015em` | `tabular-nums`, `#0A0A0D` fill + `1px` border | `8.5pt`, `#F4F6FC` fill, `0.5pt` border |

---

## 3. Rethought Information Architecture & Page-by-Page Experience

### Navigation & Site Chrome (Replacing the Shrinking Blurred Pill)
* **Top Architectural Header (`56px` fixed height):** Full-width opaque `#09090B` bar with a `1px solid var(--border-structural)` bottom border. Zero backdrop-blur, zero scroll-shrink pill morph, zero `StageSlot` emblem fade.
  * **Left Slot:** Crisp **`EmblemMark`** (`variant="dark"`, exact `45×40` aspect ratio scaled to `24×21`) paired with **`Shakil Nawaz`** (`Space Grotesk 600`) linking to `/`, followed by a hairline divider `/` and an uppercase tracked route indicator in `#CAD2FF` / `#8B8B95` (`INDEX`, `PROJECTS`, `ABOUT`, `NOTES`, `CONTACT`, `RESUME`, `BIO`).
  * **Right Slot (Desktop `>= 768px`):** Flat horizontal links in `Space Grotesk 500`: `Projects` (with live tabular count `06` derived from Zod dataset), `About`, `Notes`, `Resume`, followed by a sharp `1px`-bordered primary cobalt action button **`Contact`** (`bg-[#0E2F73] border-[#7287FD]/50 text-white hover:bg-[#163F96]`). Active route receives a bottom `2px` `#7287FD` (`--brand-accent`) indicator aligned flush to the header border.
  * **Mobile (`< 768px`):** Header displays `EmblemMark` + `/ ROUTE` on the left and a crisp bordered `Menu` toggle (`aria-expanded`, `aria-controls`) on the right. Tapping opens a **full-viewport opaque `#000000` Architectural Index Drawer** listing numbered routes (`01 Index` through `07 Contact`) in large `Space Grotesk` (`28px`) with `#7287FD` active indicators, focus trap, `Escape` dismissal, and Dhaka UTC+6 footer metadata.
* **Route Transitions:** Lightweight CSS opacity/translate micro-transition on `<main>` (under `200ms`, completely disabled under `prefers-reduced-motion`). No scroll hijacking or artificial page loaders.
* **Footer:** Compact 3-column architectural grid band on `#000000` with `1px` top border—displaying `EmblemMark` (`variant="dark"`) + Identity & Dhaka UTC+6 note, Direct Route Index (including `/resume` and `/bio`), and External Links (GitHub, LinkedIn, Email). Completely hidden under `@media print`.

---

### Homepage (`/`): Zero Projects Section — The Live Proof & Manifesto
With all projects housed on `/projects`, `/` has a clearer, stronger mandate: **prove engineering craft, design taste, and architectural discipline immediately through the page itself**, then funnel visitors intentionally to `/projects`, `/resume`, or `/contact`.

**Strict Rule:** Zero project cards, zero project thumbnails, zero "Selected Work" lists, and zero project sliders appear anywhere on `/`.

1. **Band 1 — Asymmetric Editorial Hero + Contained 3D Emblem & Contour Instrument (`12-column` split, `border-b`):**
   * **Left (`7 cols`):**
     * Kicker (`Space Grotesk 12px uppercase`, `#7287FD`): `SHAKIL NAWAZ · FRONTEND & DESIGN ENGINEER · DHAKA`
     * Display Headline (`Space Grotesk 600`, `#FFFFFF`): *"Web interfaces engineered with physical precision."* (2–3 crisp lines max, zero gradient text).
     * Lead Paragraph (`Open Sans`, `#F4F4F5` / `#A1A1AA`): Concise 2-sentence thesis establishing current role (Frontend Developer at Genforge LLC), Physics/QA analytical grounding, and focus on static-first React/Next.js systems, design architecture, and interactive WebGL.
     * Primary Action Row: High-contrast solid Deep Cobalt Navy button **`Inspect Work Archive →`** (`bg-[#0E2F73] border border-[#7287FD]/60 text-white hover:bg-[#163F96]`, routing to `/projects` and showing tabular item count) + secondary `1px`-bordered matte carbon button **`View A4 Resume`** (`/resume`) + inline `#7287FD` text link **`Initiate Inquiry`** (`/contact`).
   * **Right (`5 cols`, `bg-[#0A0A0D]`, separated by `1px` vertical architectural rule on desktop):**
     * Contained **3D Brand Emblem + Procedural `#0E2F73`/`#7287FD` Harmonic Contour Field** specimen bay (`EmblemFieldStage`, detailed in Section 4).
     * Framed cleanly like a calibrated laboratory instrument with a `32px` bottom control bar inside the cell: 3 discrete tabular mode buttons (`01 EMBLEM`, `02 WIREFRAME`, `03 FIELD`) + `PAUSE / PLAY` toggle. Visitors see the signature 3D chevron-and-blade Emblem and touch live physics WebGL engineering in second 3 without cluttering body copy.
2. **Band 2 — Practice Telemetry Strip (4-Column Equal Grid, `border-b`):**
   * Four compact architectural cells separated by vertical `1px` rules (`#8B8B95` index kickers, `#FFFFFF` / `#F4F4F5` values, `#CAD2FF` live clock highlight):
     * `01 / CURRENT` — Frontend Developer, Genforge LLC (May 2026–Present)
     * `02 / BASELINE` — Dhaka, Bangladesh (UTC+6 live client clock leaf)
     * `03 / FOCUS` — Next.js · TypeScript · Design Systems · Three.js
     * `04 / CREDENTIALS` — BSc Physics (2022) · QA & Production Web Delivery
3. **Band 3 — Engineering Capabilities & Performance Standards (Replaces `FocusSelector`, `border-b`):**
   * Section Header (`01 — PRACTICE`): *"How the work is built."*
   * 3-Column open architectural ledger (zero hidden tabs):
     * **01 / Interface & Systems Architecture:** React 19, Next.js App Router, strict TypeScript, Tailwind CSS v4 token systems, semantic WCAG 2.1 AA primitives. *Standard: Zero runtime CSS-in-JS; deterministic static output.*
     * **02 / Interactive Graphics & Motion:** Vanilla Three.js, GLTF 3D Emblem (`sn-logo.glb`), custom GLSL shaders, GSAP choreography, CSS View Transitions. *Standard: Lazy route-isolated WebGL; full `prefers-reduced-motion` SVG parity.*
     * **03 / Commercial Web & Edge Delivery:** Laravel/PHP, custom WordPress (Breakdance/Elementor/PHP), Cloudflare Pages & Functions. *Standard: Resilient validation (Zod v4), maintainable handoffs, zero CMS bloat.*
4. **Band 4 — Engineering Notes Ledger (Replaces 1-Card `Writing` Section, `border-b`):**
   * Section Header (`02 — FIELD NOTES`) + right-aligned `#7287FD` link `All Notes →` (`/articles`).
   * A clean 3-row horizontal typographic ledger (`DATE` | `TITLE & TOPIC TAG` | `TYPE / READ TIME` | `→`) with `#12131A` matte row hover and `#7287FD` active arrow. Zero cards or images. Highlights 3 concise architectural notes (see `/articles` below).
5. **Band 5 — Intentional Routing Portal (Split 2-Column CTA Band):**
   * Replaces an abrupt footer with a deliberate next-step fork:
     * **Left Half (`6 cols`, `border-r`):** Kicker `ARCHIVE`, Heading **"Explore the full project record."**, 1-line summary of shipped frontend refactors, design systems, and commercial WordPress architecture, button **`Open /projects →`**.
     * **Right Half (`6 cols`):** Kicker `DISPATCH`, Heading **"Have a role, system, or build in mind?"**, 1-line summary of availability and response time, cobalt CTA button **`Open /contact →`**.

---

### `/projects` — The Authoritative Work Archive
Because `/projects` carries 100% of the portfolio's shipped-work weight, it must communicate **engineering depth** rather than acting as a bookmark list.

* **Curation Fix (Handling Mixed WordPress vs. Modern Frontend History):**
  * **Remove `freeCodeCamp` RWD** from `/projects` (move any mention of early foundational milestones to `/about` if desired). Shipping tutorial projects next to commercial engineering work drags down perceived seniority.
  * Upgrade the `showcase` Zod schema to separate work into two structural tiers:
    * **Tier 1 — Flagship Dossiers (`tier: 'flagship'`, top 2–3 works):** e.g., *ThemeForest Atroly Architecture Refactor*, *Modern Next.js/Three.js Portfolio System*, and strongest custom commercial SaaS/WordPress build.
      * Layout: Full-width asymmetric editorial rows (`4 cols` metadata/stack/links on `#09090B` | `8 cols` narrative on `#000000`, `1px` dividers).
      * Mandatory structured engineering breakdown (concise, scannable): **Context**, **Architecture Decision**, and **Outcome / Constraint Met**.
      * **Inline Expandable Technical Spec (`<details>` / accessible accordion—no bloated modals):** Reveals stack rationale, trade-offs, and key implementation details without navigating away or trapping focus in overlays.
    * **Tier 2 — Production Archive Ledger (`tier: 'archive'`, remaining shipped WordPress/Breakdance/Elementor/client builds):**
      * Filter bar with sharp tabular buttons (`All`, `Frontend & UI`, `WordPress & CMS`, `Refactor & Perf`) displaying exact live counts (`bg-[#0E2F73]` / `border-[#7287FD]` when active).
      * Clean architectural index rows: `YEAR` | `PROJECT & 1-LINE TECHNICAL TAKEAWAY` | `DISCIPLINE` | `STACK TAGS` | `LIVE LINK ↗`. Every row feels intentional and commercial without artificially inflating minor builds into fake "case studies."

---

### Supporting Routes (`/about`, `/articles`, `/contact`, `/resume`, `/bio`)

* **`/about` (Engineering Profile & Trajectory):**
  * **Hero Statement:** Concise biographical anchor connecting Physics (modeling systems, falsifying assumptions) -> QA (edge-case discipline) -> Independent Commercial Delivery -> Frontend Engineering at Genforge LLC.
  * **Career Trajectory Ledger (Replaces `SkillTimeline`):** Reverse-chronological 3-row architectural timeline (`2026–Present: Frontend Developer, Genforge LLC`; `2023–2026: Independent Web & WordPress Engineer`; `2017–2022: Senior QA Inspector & BSc Physics`). No "Currently learning" badges.
  * **Operating Principles:** 4 concrete engineering heuristics (e.g., *Static until proven dynamic*, *Measure bundle cost before adding abstractions*, *Accessibility is structural, not decorative*).
  * **Credential Links:** Direct links to `/resume` (full A4 CV) and `/bio` (short speaker/profile bio).
* **`/articles` (Reframed Visually as "Field Notes" — Solving the 1-Post Sparsity):**
  * Keep the `/articles` route path for URL stability, titled **`Field Notes`** in the UI.
  * Upgrade `src/modules/writing` to support a **discriminated Zod union**: `kind: 'note'` (static local technical notes rendered at `/articles/[slug]` via `generateStaticParams()`) and `kind: 'external'` (links out with `↗`, e.g., the existing LinkedIn Deno + Vite + Tailwind v4 piece).
  * **Launch Inventory (4 high-signal entries total—zero fluff):**
    1. *External (Existing):* Deno + Vite + Tailwind v4 setup notes (LinkedIn `↗`).
    2. *Local Static Note 1 (300–500 words):* **Containment Over Global WebGL: Isolating `sn-logo.glb` + GLSL Contours to `/`**.
    3. *Local Static Note 2 (300–500 words):* **Typographic Precision Without Monospace** — using tabular `Space Grotesk` + `Open Sans` across dark obsidian UI and light A4 print.
    4. *Local Static Note 3 (300–500 words):* **Static Next.js 16 + Cloudflare Pages Functions** — keeping a portfolio zero-database with Resend dispatch.
  * This eliminates the "empty blog" impression immediately and directly proves senior engineering judgment.
* **`/contact` (Structured Dispatch Desk):**
  * `5/7` architectural split:
    * **Left (`5 cols`, `#09090B` matte cell):** Direct email with 1-click **Copy Email** button (using `aria-live="polite"` confirmation), GitHub & LinkedIn links, Dhaka local time (`UTC+6`), and clear response expectation.
    * **Right (`7 cols`, `#000000`):** Accessible, Zod v4-validated form posting JSON to `POST /api/contact` (`functions/api/contact.js`):
      * `Name` (required), `Email` (required), `Topic` (accessible radio group: `Engineering Role`, `Project Build`, `Technical Advisory`, `General`), `Message` (required, character guidance), plus a hidden CSS-offscreen honeypot field (`website`) for spam suppression.
      * Sharp `1px`-bordered matte `#09090B` inputs with `#7287FD` `:focus-visible` outlines, `#F87171` inline error bindings (`aria-invalid`, `aria-describedby`), disabled submitting state, cobalt submit CTA (`#0E2F73`), and persistent success/error status panels.
* **`/resume` & `/bio` (Print-First Isolated Routes):**
  * **Zero WebGL & Zero GSAP:** Neither route imports `three`, `GLTFLoader`, or animation runtimes.
  * **Screen Presentation:** Centered crisp `#FFFFFF` A4 paper sheet (`max-w-[210mm]`, `1px solid rgba(255, 255, 255, 0.14)`) resting on `#09090B` matte obsidian surround, displaying the canonical light-variant **`EmblemMark` (`variant="brand"`, `#0E2F73` + `#7287FD`)** in the document header alongside a compact non-printable top utility bar (`Print / Save A4 PDF` invoking `window.print()`, plus `Copy Plain Bio` on `/bio` and `← Return to Site`).
  * **Print Presentation (`@media print`):**
    * `@page { size: A4 portrait; margin: 14mm 16mm; }`
    * Site header, footer, and print toolbar carry `print:hidden`.
    * Force pure `#FFFFFF` background, `#111827` primary ink, `#4B5563` secondary ink, `#0E2F73` cobalt section headings/Emblem chevron, `#7287FD` Emblem blade, `#F4F6FC` recessed bands (`print-color-adjust: exact`), `break-inside: avoid` on experience/project blocks, and clean visible URLs where relevant.
    * `/bio` is strictly tuned to fit a **single A4 sheet** (short bio, long bio, career snapshot, links). `/resume` is structured for crisp **1-to-2 page A4** pagination without orphan headings (`break-after: avoid` on `h2`/`h3`).

---

## 4. Rethought Interactive / 3D / Motion System (`EmblemFieldEngine`)

### Strategic Verdict on `sn-logo.glb`
**KEEP `public/models/sn-logo.glb`, `GLTFLoader`, and `scripts/build-logo-glb.mjs`. Retire persistent full-viewport `StageCanvasThree`, `StageSlot`, `subscribeLogoEmerge`, header-emerge morph, and `MeshSurfaceSampler` particle scatter.**

* *Why:* Morphing the header emblem across a full-viewport background canvas behind every page creates layout complexity and visual contention over body copy. Containing the exact extruded 3D chevron-and-blade Emblem (`sn-logo.glb`) inside the `/` hero's dedicated `#0A0A0D` architectural instrument frame—paired with a procedural `#0E2F73`/`#7287FD` Harmonic Contour Field—preserves the signature 3D identity while achieving strict route isolation, faster non-home routes, and clear visual hierarchy.

### Contained Hero Centerpiece Specification (`EmblemFieldEngine`)
Mounted *exclusively* inside the `/` hero right-hand architectural frame (`bg-[#0A0A0D]`), lazy-loaded via `next/dynamic(() => import('@/shared/stage/EmblemFieldStage'), { ssr: false })`:

* **Layered Scene Composition:**
  1. **Procedural `#0E2F73`/`#7287FD` Harmonic Contour Field (Backdrop Plane):** High-density plane (`96 × 96` vertices on desktop, `56 × 56` on mobile/low-power) displaced in a vertex shader by superposed 2D standing-wave interference equations, rendered in the fragment shader as crisp **topographic contour lines** using screen-space derivatives (`fwidth`)—transitioning from Deep Cobalt Navy (`#0E2F73`) across matte obsidian (`#0A0A0D`) to Periwinkle Indigo (`#7287FD`) and Ice Periwinkle (`#CAD2FF`) along peak interference crests.
  2. **Extruded 3D Brand Emblem (`public/models/sn-logo.glb`, Centerpiece):** Loaded lazily via `GLTFLoader` (`logo_chevron` in `#0E2F73` cobalt metalness + `logo_blade` in `#7287FD` periwinkle), lit by a crisp studio key + cool `#CAD2FF` rim rig tuned for `#0A0A0D` obsidian contrast so beveled edges read sharply with zero bloom or neon haze.
* **Three Interactive Modes (Wired to Crisp Tabular Buttons on the Frame Footer):**
  1. `01 EMBLEM` — Calibrated solid 3D `sn-logo.glb` Emblem poised above the reactive `#0E2F73` / `#7287FD` wave interference contour field (default).
  2. `02 WIREFRAME` — Architectural drafting wireframe/edge mode on `sn-logo.glb` (`#CAD2FF` / `#7287FD`) paired with steep topographic elevation contours.
  3. `03 FIELD` — Pure procedural orthogonal phase-shifted drafting lattice & wave field (3D Emblem smoothly recedes to inspect the raw physics contour field).
* **Interactivity & Performance Budgets:**
  * **Desktop:** Pointer coordinates inside the frame gently steer Emblem attitude and perturb the secondary wave source via damped linear interpolation (`lerp` factor `0.06`). Clicking creates a decaying radial phase pulse across the contour field.
  * **Mobile / Touch:** Slow autonomous phase drift plus tap-to-pulse; `touch-action: pan-y` ensures vertical scrolling is never intercepted.
  * **Pause, Timing & Lifecycle Discipline:** Use `THREE.Timer` (not deprecated `THREE.Clock`). `IntersectionObserver` pauses the `requestAnimationFrame` loop whenever the hero frame leaves the viewport (`threshold: 0.05`); `visibilitychange` pauses when the browser tab is hidden. `dpr` capped strictly at `Math.min(window.devicePixelRatio, 2)`.
  * **Bundle & Load Discipline:** Loaded exclusively on `/` via `next/dynamic(() => import('@/shared/stage/EmblemFieldStage'), { ssr: false })`. Zero `three` or `GLTFLoader` code is included in `layout.tsx`, `SiteHeader`, `SiteFooter`, or any other route.
  * **`prefers-reduced-motion: reduce` Parity:** Before even importing or initializing `EmblemFieldEngine`, check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` (and WebGL context availability). When reduced motion is active—or during SSR/hydration before mount—render a crisp, deterministic **inline SVG Emblem + topographic interference blueprint** (`EmblemFieldStaticFallback.tsx`) featuring the exact `45×40` chevron-and-blade geometry (`#CAD2FF` + `#7287FD`) centered over `#0E2F73` / `#7287FD` contour lines on `#0A0A0D` with identical container dimensions (`min-h-[340px] lg:min-h-[520px]`), guaranteeing **0.00 CLS** and identical art direction.

### Modular WebGL Refactor (Eliminating the 300-Line `useEffect`)
Replace the current monolithic `StageCanvasThree` and global `stage-store.ts` / `stage-hooks.ts` with five strict files inside `src/shared/stage/`:

1. `src/shared/stage/stage.config.ts` — Palette uniform vectors (`#0A0A0D`, `#0E2F73`, `#7287FD`, `#CAD2FF`), mode presets (`emblem` | `wireframe` | `field`), quality tiers, and `GLTF_ASSET_URL = '/models/sn-logo.glb'`.
2. `src/shared/stage/contour.shaders.ts` — Pure GLSL vertex + fragment shader strings with `fwidth`-based anti-aliased `#0E2F73` / `#7287FD` / `#CAD2FF` contour lines.
3. `src/shared/stage/EmblemFieldEngine.ts` — Framework-agnostic TypeScript class (`mount()`, `loadEmblem()`, `setMode()`, `setPointer()`, `triggerPulse()`, `resize()`, `setPaused()`, `dispose()`). `dispose()` traverses the loaded GLTF scene to dispose all child `BufferGeometry` and `Material` instances, disposes the contour plane and `WebGLRenderer`, cancels `requestAnimationFrame`, disposes `THREE.Timer`, and removes all listeners.
4. `src/shared/stage/EmblemFieldStage.tsx` — Thin `'use client'` wrapper (under 100 lines) managing `ref`, `ResizeObserver`, `IntersectionObserver`, `prefers-reduced-motion`, accessible mode switcher controls, and `EmblemFieldStaticFallback`.
5. `src/shared/stage/EmblemFieldStaticFallback.tsx` — Deterministic inline SVG fallback rendering the exact `45×40` Emblem over `#0E2F73` / `#7287FD` topographic contours on `#0A0A0D`.

### Motion Choreography (GSAP + CSS)
* Drop `ScrollTrigger` and `Flip` unless strictly required for a single micro-interaction. Prefer native CSS transitions (`180ms–320ms`) and lightweight GSAP core (`gsap.context()` inside `gsap.matchMedia()`) strictly for initial above-the-fold typography entrance stagger on `/` (ensuring the `h1` is **never** `opacity: 0` in SSR HTML—LCP text must paint immediately at `opacity: 1`, animating subtle `y` settle only if desired, or keeping `h1` completely static for instant LCP).

---

## 5. Technical Architecture & Phased Implementation Roadmap

### Target Module & Directory Architecture
Preserves the existing Level 1 bounded-module discipline (`src/app/`, `src/modules/`, `src/shared/`) with ESLint barrel enforcement intact:

```text
public/
  models/sn-logo.glb              # Preserved extruded 3D chevron-and-blade Emblem (built via pnpm run build:logo)
  images/avatar-formal.webp       # Migrated portrait photograph for /about, /resume, /bio
scripts/
  build-logo-glb.mjs              # Updated to read canonical SVG (src/shared/brand/logo.svg or src/app/icon.svg)
functions/
  api/contact.js                  # Cloudflare Pages Function (POST /api/contact via Resend)
src/
  app/
    icon.svg                      # Preserved 45x40 #0E2F73 + #7287FD SVG Emblem favicon
    layout.tsx                    # Space Grotesk + Open Sans only, SiteHeader, SiteFooter, zero WebGL
    globals.css                   # Tailwind v4 @import "tailwindcss", @theme inline dark tokens, @media print A4 tokens
    page.tsx                      # Homepage (/) — ZERO Projects section, dynamic EmblemFieldStage
    projects/page.tsx             # Tier 1 Flagship Dossiers + Tier 2 Filterable Production Archive
    about/page.tsx                # Engineering narrative, Career Trajectory, Principles
    articles/
      page.tsx                    # Field Notes index (local notes + external links)
      [slug]/page.tsx             # Static detail route (generateStaticParams) for local notes
    contact/page.tsx              # Structured Dispatch Desk + Zod v4 form -> POST /api/contact
    resume/page.tsx               # Isolated print-first light A4 Resume (zero WebGL/GSAP, EmblemMark variant="brand")
    bio/page.tsx                  # Isolated print-first light A4 Bio (zero WebGL/GSAP, EmblemMark variant="brand")
    loading.tsx | error.tsx | not-found.tsx
  modules/
    profile/                      # Identity, Genforge role, career trajectory, capabilities, resume & bio data + Zod schemas
    showcase/                     # Flagship dossiers + archive ledger + filter UI + Zod schemas
    writing/                      # Discriminated union (local note | external link) + Zod schemas + detail renderer
    inquiry/                      # Contact form Zod v4 schema, honeypot, Resend client submitter, form UI
  shared/
    brand/logo.svg                # Canonical 45x40 chevron-and-blade SVG source for build-logo-glb.mjs
    ui/                           # Architectural primitives (EmblemMark, SiteHeader, SiteFooter, Container, HairlineRule, Button, PrintSheet, CopyButton)
    stage/                        # stage.config.ts, contour.shaders.ts, EmblemFieldEngine, EmblemFieldStage, EmblemFieldStaticFallback
    lib/                          # cn, useReducedMotion, dhakaClock, print helpers
```

### SpecForge Alignment Note
Because the repository is currently at **Phase 4 — Released** (`AGENTS.md`) with Approved specifications in `docs/specs/0001-*`, `0002-*`, and `0003-*` plus canonical UI terms in `docs/reference/glossary.md`, implementation must amend or supersede the affected specs and update `docs/reference/glossary.md` before changing application behaviour, keeping `./.ai/bin/check` green throughout.

### Static Export & Cloudflare Pages Compatibility Checklist
* `next.config.ts` retains `output: 'export'`, `images: { unoptimized: true }`, and `typedRoutes: true`.
* Every dynamic route (`/articles/[slug]`) implements `generateStaticParams()` and `dynamicParams = false`.
* Zero Next.js Route Handlers (`src/app/api/*`), zero `cookies()`, zero `headers()`, zero Server Actions (`'use server'`). Contact submission hits relative `/api/contact` handled by `functions/api/contact.js` on Cloudflare Pages.
* Preserve and align `functions/api/contact.js` with `src/modules/inquiry`'s updated Zod payload (`name`, `email`, `topic`, `message`, `website` honeypot), keeping Resend dispatch, method guards (`405` on non-POST), and clear JSON error responses.

### Mandatory Cleanup Inventory
1. **Migrate active assets out of `src/assets/` BEFORE deletion:**
   * Copy `src/assets/icons/logo.svg` to `src/shared/brand/logo.svg` and update `scripts/build-logo-glb.mjs` to read from `src/shared/brand/logo.svg` (or `src/app/icon.svg`).
   * Migrate actively used media/data (`avatar-formal.webp` into `public/images/avatar-formal.webp`, `icons.json` into `src/shared/ui/icons.json`, and any retained project thumbnails/article assets) into `public/images/` or `src/modules/` before removing unused legacy Vue assets in `src/assets/` (~10 MB reclaimed).
2. **Clean up unused fonts & global WebGL files (keeping the Emblem intact):**
   * Remove `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono` (and `@fontsource-variable/space-grotesk` once `next/font/google` loads `Space_Grotesk` + `Open_Sans`).
   * Remove unused `MeshSurfaceSampler` usage, global `StageCanvas` / `stage-canvas-three.tsx`, `StageSlot`, `stage-store.ts`, `stage-hooks.ts`, and `shaders/particle.ts`.
   * **DO NOT** delete `public/models/sn-logo.glb`, `scripts/build-logo-glb.mjs`, `GLTFLoader`, or `src/app/icon.svg`.
3. Delete `src/modules/timeline/` and migrate relevant structured career history into `src/modules/profile/`.
4. Audit all `index.ts` module barrels with `pnpm knip` until `knip` reports **zero unused files, exports, or dependencies**.

---

### 4-Phase Execution Roadmap

#### Phase 1 — Asset Migration, Cleanup & Design System Foundation
* **Deliverables:**
  * Migrate `logo.svg`, `avatar-formal.webp`, `icons.json`, and kept thumbnails out of `src/assets/`, update `scripts/build-logo-glb.mjs`, and verify `pnpm run build:logo` emits valid `public/models/sn-logo.glb` before deleting legacy `src/assets/` (~10 MB) and `src/modules/timeline/`.
  * Replace fonts in `src/app/layout.tsx` with `Space_Grotesk` (`400, 500, 600, 700`) and `Open_Sans` (`400, 500, 600, 700`) via `next/font/google`.
  * Author `src/app/globals.css` using Tailwind CSS v4 `@theme inline` with all preserved obsidian + `#0E2F73` / `#7287FD` / `#CAD2FF` dark tokens, overriding `--font-mono: var(--font-space-grotesk)`, plus base `@media print` light A4 rules (`#FFFFFF` / `#111827` / `#0E2F73`).
  * Upgrade `src/shared/ui/emblem-mark.tsx` (`EmblemMark`) to the exact `45×40` geometric chevron-and-blade paths supporting `variant="dark"` (`#CAD2FF` + `#7287FD`) and `variant="brand"` (`#0E2F73` + `#7287FD`).
  * Update Zod v4 schemas and static datasets across `profile` (2026 Genforge LLC role, Physics/QA trajectory, capabilities ledger, updated resume/bio), `showcase` (Flagship vs. Archive tiers, concrete architecture notes, `freeCodeCamp` removed), and `writing` (3 concise local engineering notes + existing LinkedIn article).
* **Acceptance Criteria:** `pnpm typecheck` passes; zero occurrences of `Inter` or `JetBrains` in repo; `pnpm run build:logo` succeeds cleanly; all datasets parse cleanly through Zod v4 schemas at build time.
* **Tradeoff:** Authoring 3 concise static notes in TS/JSON instead of introducing an MDX pipeline keeps dependencies minimal, guarantees Zod validation, and avoids build-plugin complexity under Next.js 16 static export.

#### Phase 2 — Core Shell, Navigation & Homepage (`/`) Rethink
* **Deliverables:**
  * Build shared architectural UI primitives (`src/shared/ui/`): matte `#09090B` `56px` `SiteHeader` displaying `EmblemMark` (`variant="dark"`) + route path indicator + mobile full-viewport `#000000` accessible index drawer, `SiteFooter`, hairline grid primitives, cobalt/matte buttons, and technical index tags.
  * Implement `/` (`src/app/page.tsx`) with all 5 architectural bands (**strictly zero Projects section**), mounting `EmblemFieldStaticFallback` in the hero right frame initially to lock layout geometry (`min-h-[340px] lg:min-h-[520px]`).
* **Acceptance Criteria:** Zero project cards or project previews on `/`; zero `backdrop-blur-*` surfaces; full keyboard navigation across header and mobile drawer (`Escape` closes, focus returns to trigger); zero horizontal overflow from `320px` to `1920px`; `pnpm build` exports `./out` cleanly.
* **Tradeoff:** Fixed `56px` opaque matte header sacrifices the novelty of a floating blurred pill in exchange for predictable scroll geometry, zero glassmorphism clutter, and crisp architectural framing.

#### Phase 3 — `/projects`, Supporting Routes & Contained 3D Emblem Stage
* **Deliverables:**
  * Implement `/projects` with Tier 1 Flagship Dossiers (including accessible expandable Technical Specification panels) and Tier 2 Filterable Production Archive.
  * Implement `/about`, `/articles` + `/articles/[slug]` (`generateStaticParams`), `/contact` (Zod v4 form + honeypot wired to `functions/api/contact.js`), and isolated light-A4 print-first `/resume` & `/bio` featuring `EmblemMark` (`variant="brand"`).
  * Build modular `src/shared/stage/` (`stage.config.ts`, `contour.shaders.ts`, `EmblemFieldEngine.ts`, `EmblemFieldStage.tsx`, `EmblemFieldStaticFallback.tsx`) and lazy-mount it exclusively on `/` loading `public/models/sn-logo.glb` over the `#0E2F73`/`#7287FD` contour field with 3 interactive modes (`01 EMBLEM`, `02 WIREFRAME`, `03 FIELD`), `IntersectionObserver` pause, and `prefers-reduced-motion` SVG bypass.
* **Acceptance Criteria:** WebGL and `GLTFLoader` initialize only on `/`; `/resume` and `/bio` build chunks contain zero `three` references; `/articles/[slug]` static HTML files generate in `./out`; `POST /api/contact` schema matches `functions/api/contact.js` field-for-field.
* **Tradeoff:** Keeping `sn-logo.glb` + `GLTFLoader` inside `/` adds a lazy ~3D model fetch exclusively on the homepage rather than relying purely on procedural geometry, in exchange for preserving the site's recognizable 3D geometric chevron-and-blade centerpiece.

#### Phase 4 — Performance, Accessibility, Print Parity & Release Verification
* **Deliverables:**
  * Run full quality gates: `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm knip`, `pnpm build`, `pnpm run build:logo`, and `./.ai/bin/check`.
  * Verify A4 print output for `/resume` and `/bio` in Chromium Print-to-PDF (margins, page breaks, `#0E2F73` / `#111827` light print polarity, zero clipped content, zero header/footer bleed).
  * Audit Lighthouse (LCP, INP, CLS, Accessibility, Best Practices), keyboard tab order, `:focus-visible` contrast (`#7287FD`), and `prefers-reduced-motion` emulation across all routes.
* **Acceptance Criteria:**
  * `pnpm knip`, `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `./.ai/bin/check`, and `pnpm build` all exit `0`.
  * Lighthouse Accessibility >= `98`, Performance >= `95` on desktop, CLS `<= 0.02`.
  * Total fonts loaded in Network panel = strictly `Space Grotesk` and `Open Sans` (2 families max).

---

## 6. Execution Guardrails Contract

High-reasoning models tend to over-engineer architectures, introduce frosted-glass effects, drift off the established color palette, or silently break static export constraints while trying to be "helpful." Treat the following rules as **non-negotiable invariants** during execution:

### Hard Prohibitions (Never Do These)
1. **NO Projects Section on `/`:** Never add a "Selected Projects," "Featured Work," "Recent Builds," or mini project preview carousel/grid on `src/app/page.tsx`. Only navigation links, an archive count, and explicit routing CTAs to `/projects` are allowed.
2. **NO Third Font Family:** Never import `Inter`, `JetBrains_Mono`, `Geist`, `Fira_Code`, or use default system `monospace` fallbacks. Override `--font-mono: var(--font-space-grotesk)` in `@theme inline`.
3. **NO Frosted-Glass or Off-Brand Color Regression:** **PRESERVE** the `#000000` / `#09090B` / `#0A0A0D` matte obsidian surfaces and `#0E2F73` / `#7287FD` / `#CAD2FF` brand tokens (plus `#FFFFFF` / `#F4F6FC` / `#111827` / `#0E2F73` on light A4 print sheets). **FORBID** `backdrop-blur-*` frosted glass cards, glowing radial bloom panels, gradient text fills, drop-shadow cards (`shadow-lg`, `shadow-xl`), floating centered pill navbars, and replacing the brand palette with off-brand colors.
4. **NO Static-Export Breakers:** Never create `src/app/api/*` routes, `'use server'` actions, dynamic SSR cookies/headers, or un-enumerated dynamic routes. All server email dispatch stays exclusively in `functions/api/contact.js`.
5. **NO Global WebGL Leaks:** Never import `three`, `GLTFLoader`, or `EmblemFieldStage` inside `src/app/layout.tsx`, `SiteHeader`, `SiteFooter`, `/projects`, `/about`, `/articles`, `/contact`, `/resume`, or `/bio`. WebGL is isolated strictly to `/` via `next/dynamic(..., { ssr: false })`.
6. **NO Extra Animation or UI Libraries:** Do not install `framer-motion`, `motion`, `@react-three/fiber`, `@react-three/drei`, `radix-ui`, or `shadcn` packages. Use native HTML semantics (`<details>`, native `<button>`, `<fieldset>`), Tailwind CSS v4, vanilla `three`, and existing `gsap` only where justified.
7. **NO Hiding LCP Content Behind JS:** The `/` `<h1>` headline must render immediately visible (`opacity: 1`) in static HTML. Never hide above-the-fold text at `opacity: 0` waiting for client hydration or GSAP mount.
8. **NO Fake Metrics or Fabricated Employers:** Do not invent unverified client names, fake revenue numbers, or fictional jobs. Keep all factual claims anchored to Shakil's verified inventory (`Genforge LLC` May 2026–Present, independent WordPress/PHP/JS 2023–2026, `KM International GmbH` QA Inspector 2017–2022, BSc Physics 2022, shipped projects, and verifiable build measurements).

### Architectural & Quality Invariants (Always Enforce)
1. **Brand Color & Emblem Fidelity:** Never replace `EmblemMark` with plain text initials; preserve the exact `45×40` chevron-and-blade paths across `EmblemMark`, `src/app/icon.svg`, and `src/shared/brand/logo.svg`, and keep `public/models/sn-logo.glb` + `pnpm run build:logo` operational.
2. **Respect `typedRoutes: true`:** Every `<Link href="...">` must use statically valid typed routes; external links use standard `<a href="..." target="_blank" rel="noopener noreferrer">`.
3. **Respect Level 1 Module Boundaries:** Routes in `src/app/` and modules in `src/modules/` may only import another module through its public `index.ts` barrel—never deep internal paths.
4. **Strict WebGL Disposal:** `EmblemFieldEngine.dispose()` must traverse any loaded `sn-logo.glb` scene to call `.dispose()` on every child `BufferGeometry` and `Material`, dispose the contour plane geometry/material and `WebGLRenderer`, dispose `THREE.Timer`, cancel any pending `requestAnimationFrame`, and detach all listeners on React unmount.
5. **Print Layout Hygiene on `/resume` and `/bio`:** Never place `overflow-hidden`, `h-screen`, or fixed-height flex containers around printable content in `@media print`. Always validate that `print:hidden` strips site chrome and utility buttons cleanly and restores light `#FFFFFF` / `#111827` / `#0E2F73` print polarity.
6. **Zod v4 API Accuracy:** Use valid Zod v4 syntax consistent with the installed Zod v4 minor version in `package.json`—inspect `package.json` and existing `schemas.ts` before editing schemas rather than guessing.

### Mandatory Verification Gate Before Declaring Completion
Execute and confirm all 6 checks pass in sequence before finalizing the implementation:

1. **Static Export Build:** `pnpm build` succeeds with zero TypeScript/Next.js warnings and emits clean HTML into `./out` (including `./out/articles/<slug>.html`, `./out/resume.html`, `./out/bio.html`).
2. **Quality, Type, Format & SpecForge Gates:** `pnpm lint && pnpm format:check && pnpm typecheck && pnpm test && ./.ai/bin/check` exit `0`.
3. **Dead Code & 3D Asset Pipeline Audit:** `pnpm knip` exits `0` (zero unused exports, files, or dependencies) and `pnpm run build:logo` regenerates `public/models/sn-logo.glb` cleanly.
4. **Font Audit:** Grep across `src/` confirms zero references to `Inter`, `JetBrains`, or `monospace` (except the intentional `--font-mono` alias to `Space Grotesk`).
5. **Bundle Isolation Audit:** Inspect `.next` / build chunk references for `/resume` and `/bio` to verify zero `three` / `GLTFLoader` bundle imports on print routes.
6. **Homepage & Brand Parity Audit:** Inspect `src/app/page.tsx` and its imported components to verify zero project cards, thumbnails, or project lists appear on `/`, zero `backdrop-blur-*` frosted surfaces exist, the preserved `#000000` / `#09090B` / `#0E2F73` / `#7287FD` / `#CAD2FF` tokens are intact, and the exact `45×40` `EmblemMark` renders in site chrome and print headers.
