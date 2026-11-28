# Complete Redesign & Rethink Plan: `shakilnwz` (2026)

This specification replaces the current dark-glass portfolio (`shakilnwz.github.io` / `shakilnwz.pages.dev`) from first principles. It defines the brand strategy, visual design system, information architecture, interactive WebGL/motion architecture, Next.js 16 implementation blueprint, and strict execution guardrails required for an autonomous high-reasoning coding agent (**Gemini 4 Hydrogen**) to implement the rebuild without aesthetic drift or engineering regressions.

---

## 1. Product & Brand Rethink (First Principles)

### The Core Diagnosis
The current `nextjs-rethink` build projects a **2023–2024 freelance/learning identity** wrapped in a ubiquitous dark-mode SaaS template (`#000000` frosted glass, `#0E2F73`/`#7287FD` glow, shrinking floating pill header). Three structural problems actively weaken credibility in 2026:

1. **Misaligned Seniority Signal:** Leading with a `SkillTimeline` from 2023 ("Currently learning Vue/Laravel") and showcasing tutorial-era work (e.g., freeCodeCamp RWD) anchors the visitor's impression below Shakil Nawaz's actual 2026 operating level as a Frontend Developer at Genforge LLC.
2. **Diluted Positioning:** The 3-tab `FocusSelector` (`Frontend` / `Backend` / `WordPress`) hides core capabilities behind clicks and frames the engineer as a fragmented generalist rather than a cohesive systems builder.
3. **Hollow Content Surface:** A 1-card `Writing` section on `/` draws immediate attention to sparsity, while a 2x2 project grid on `/` reduces the entire homepage to a link directory.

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
| `Selected Projects` on `/` | **RETIRE** | Violates Hard Constraint #2; weakens `/` by turning it into a redundant preview grid. All project work moves exclusively to `/projects`. |
| `FocusSelector` (3-tab switcher) | **RETIRE** | Forces click-friction to read core competencies. Replace with a scannable, exposed **Capabilities & Constraints Ledger** on `/`. |
| `SkillTimeline` (9 milestones from 2023) | **RETIRE** | Chronological "learning" widgets signal junior status and rot quickly. Replace with a concise **Career Trajectory** inside `/about` (Genforge LLC, Independent Delivery, Physics/QA foundations). |
| `src/modules/timeline` | **RETIRE** | Fold career history into `src/modules/profile` to simplify module boundaries and eliminate dead exports. |
| `Writing` (1-card section on `/`) | **REINVENT** | Replace heavy card with a compact typographic **Field Notes Index** (date, title, source/read-time) backed by 3 concise static engineering notes plus the existing external LinkedIn post. |
| Persistent full-screen `StageCanvasThree` + `sn-logo.glb` morph | **RETIRE** | Competes with body copy, loads eagerly on print routes, and adds GLTF/sampler overhead. Replace with a contained procedural WebGL instrument mounted exclusively on `/`. |
| `/projects` (flat external cards + 4 pills) | **REINVENT** | Split into **Tier 1 Flagship Engineering Dossiers** (problem, architecture decision, outcome, expandable technical spec) and **Tier 2 Production Archive** (dense filterable ledger). Retire `freeCodeCamp RWD` from `/projects`. |
| `/about`, `/articles`, `/contact` | **KEEP & ELEVATE** | Maintain clean URLs; sharpen each route's single responsibility. Reframe `/articles` visually as **Engineering Notes** with local static detail routes (`/articles/[slug]`). |
| `/resume`, `/bio` | **KEEP & ISOLATE** | Zero-WebGL, print-native routes rendered inside an authentic A4 paper frame on screen with crisp `@media print` A4 output. |

---

## 2. Two Bold Creative & Visual Directions

Both directions completely discard pure `#000000` black-glass, `#0E2F73`/`#7287FD` blue-indigo accents, translucent frosted cards, and the shrinking floating-pill header.

### Direction A (RECOMMENDED): Architectural Monograph
**Visual Thesis:** Inspired by Swiss technical monographs (Josef Müller-Brockmann), Dieter Rams' hardware spec sheets, and contemporary architectural practices. A sunlit, light-first editorial system built on warm alabaster paper, deep graphite ink, exposed `1px` architectural hairlines, and a disciplined single-ink signal vermilion accent.

* **Why This Wins:** Roughly 90% of frontend portfolios default to dark mode with glowing gradients. **Architectural Monograph** breaks pattern recognition instantly, makes the WebGL canvas feel like an interactive physics drafting instrument on paper, eliminates the jarring screen-to-print contrast jump on `/resume` and `/bio`, and showcases `Space Grotesk` + `Open Sans` at peak legibility.
* **Color System (Exact Tokens — WCAG 2.1 AA Verified):**
  * `--surface-canvas`: `#F5F3EE` (Warm Alabaster Paper — primary page ground)
  * `--surface-elevated`: `#FCFBF8` (Crisp Chalk — active panels, A4 sheet preview, form inputs)
  * `--surface-recessed`: `#EAE6DD` (Stone Wash — table headers, technical badges, subtle bands)
  * `--ink-primary`: `#141413` (Deep Graphite — headings and primary body; **16.4:1** contrast on `#F5F3EE`)
  * `--ink-secondary`: `#474642` (Technical Slate — supporting copy; **8.6:1** contrast on `#F5F3EE`)
  * `--ink-muted`: `#63615B` (Drafting Grey — captions, metadata indices; **5.5:1** contrast on `#F5F3EE`)
  * `--border-structural`: `rgba(20, 20, 19, 0.14)` (Exposed architectural hairlines; zero drop-shadows, zero blur)
  * `--border-strong`: `rgba(20, 20, 19, 0.32)` (Interactive focus/hover borders and active rules)
  * `--accent-signal`: `#B83222` (International Signal Vermilion — active route bars, primary links, WebGL focal ridge; **5.4:1** contrast on `#F5F3EE`, AA-safe for normal text)
  * `--accent-signal-hover`: `#962518` (**7.4:1** contrast on `#F5F3EE`)
  * `--accent-drafting`: `#1E3A5F` (Blueprint Oxide — keyboard `:focus-visible` outlines and secondary shader vectors; **10.3:1** contrast on `#F5F3EE`)
* **Spatial & Grid Architecture:**
  * Max container width `1360px` (`max-w-[85rem]`), strict `8px` spatial unit.
  * Exposed 12-column desktop architectural grid with continuous `1px` structural horizontal and vertical dividers separating distinct bands and cells (asymmetric `7/5`, `4/8`, and `3/9` splits).
  * Sharp geometry: `rounded-none` on structural containers and layout cells; `rounded-[2px]` maximum on buttons, inputs, and inline technical chips. Zero pills (`rounded-full` forbidden except for status dots).
* **Motion Personality:** Calibrated mechanical instrument. Crisp deceleration curve (`cubic-bezier(0.22, 1, 0.36, 1)`), short durations (`180ms–420ms`), zero spring bounce, zero floating idle animations.

### Direction B (Alternative): Darkroom Telemetry
**Visual Thesis:** If dark mode is strongly preferred, abandon glossy glassmorphism in favor of matte laboratory hardware (Teenage Engineering manuals + physics oscilloscope plots).

* **Palette:** Matte Basalt ground (`#121311`), Charcoal Surface (`#1A1B18`), Warm Chalk Ink (`#ECEAE2`), Muted Ash (`#9C9A91`), Exposed `1px` hairlines (`rgba(236, 234, 226, 0.14)`), and Telemetry Sulfur accent (`#D4F24E` on dark surfaces only; inverted `#121311` text on accent fills).
* **Tradeoff vs. Direction A:** Visually sharp, but risks visually blending into the crowded dark developer-portfolio market and creates a harder contrast transition into print-native white A4 sheets on `/resume` and `/bio`.

> **Selected Direction for Execution:** **Direction A — Architectural Monograph.** All subsequent specs, tokens, and guardrails target Direction A.

---

### Complete Typographic System (`Space Grotesk` + `Open Sans` Only)

**Hard Constraint Compliance:** `Inter`, `JetBrains Mono`, and default browser monospace stacks are completely removed. Both families load via `next/font/google` in `src/app/layout.tsx` and are bound in Tailwind v4's `@theme inline` block—including explicitly aliasing `--font-mono` to `var(--font-space-grotesk)` so no utility class can accidentally render a third font.

#### Solving Metadata, Indices & Code-Adjacent Styling Without Monospace
Instead of relying on monospace for technical flavor, use **`Space Grotesk`** configured with `font-variant-numeric: tabular-nums lining-nums` (`tabular-nums`), uppercase transformation, medium weight (`500`), and wide letter-spacing (`0.08em`). Because Space Grotesk has geometric construction and distinctive sharp ink-trap terminals, tracked uppercase tabular Space Grotesk reads like an architectural blueprint stamp. For inline code/routes (e.g., `POST /api/contact`, `output: 'export'`), use `Space Grotesk` `500` at `0.875em` with `0.015em` tracking inside a recessed `#EAE6DD` `1px`-bordered `rounded-[2px]` chip.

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
| **Inline Code / Route Chip** | `Space Grotesk` | `500` | `0.85em` (relative) | `1.3` | `0.015em` | `tabular-nums`, recessed fill + `1px` border | `8.5pt`, `0.5pt` border |

---

## 3. Rethought Information Architecture & Page-by-Page Experience

### Navigation & Site Chrome (Replacing the Shrinking Blurred Pill)
* **Top Architectural Header (`56px` fixed height):** Full-width opaque `#F5F3EE` bar with a `1px solid var(--border-structural)` bottom border. Zero backdrop-blur, zero scroll-shrink pill morph.
  * **Left Slot:** Crisp typographic monogram **`SN`** (`Space Grotesk 700`) linking to `/`, followed by a hairline divider `/` and an uppercase tracked route indicator (`INDEX`, `PROJECTS`, `ABOUT`, `NOTES`, `CONTACT`, `RESUME`, `BIO`).
  * **Right Slot (Desktop `>= 768px`):** Flat horizontal links in `Space Grotesk 500`: `Projects` (with live tabular count `06` or `07` derived from Zod dataset), `About`, `Notes`, `Resume`, followed by a sharp `1px`-bordered primary action button **`Contact`**. Active route receives a bottom `2px` `--accent-signal` indicator aligned flush to the header border.
  * **Mobile (`< 768px`):** Header displays `SN / ROUTE` on the left and a crisp bordered `Menu` toggle (`aria-expanded`, `aria-controls`) on the right. Tapping opens a **full-viewport opaque paper Editorial Index Drawer** listing numbered routes (`01 Index` through `07 Contact`) in large `Space Grotesk` (`28px`), with focus trap, `Escape` dismissal, and Dhaka UTC+6 footer metadata.
* **Route Transitions:** Lightweight CSS opacity/translate micro-transition on `<main>` (under `200ms`, completely disabled under `prefers-reduced-motion`). No scroll hijacking or artificial page loaders.
* **Footer:** Compact 3-column architectural grid band with `1px` top border—Identity & Dhaka UTC+6 note, Direct Route Index (including `/resume` and `/bio`), and External Links (GitHub, LinkedIn, Email). Completely hidden under `@media print`.

---

### Homepage (`/`): Zero Projects Section — The Live Proof & Manifesto
With all projects housed on `/projects`, `/` has a clearer, stronger mandate: **prove engineering craft, design taste, and architectural discipline immediately through the page itself**, then funnel visitors intentionally to `/projects`, `/resume`, or `/contact`.

**Strict Rule:** Zero project cards, zero project thumbnails, zero "Selected Work" lists, and zero project sliders appear anywhere on `/`.

1. **Band 1 — Asymmetric Editorial Hero + Live Physics Instrument (`12-column` split, `border-b`):**
   * **Left (`7 cols`):**
     * Kicker (`Space Grotesk 12px uppercase`): `SHAKIL NAWAZ · FRONTEND & DESIGN ENGINEER · DHAKA`
     * Display Headline (`Space Grotesk 600`): *"Web interfaces engineered with physical precision."* (2–3 crisp lines max, zero gradient text).
     * Lead Paragraph (`Open Sans`): Concise 2-sentence thesis establishing current role (Frontend Developer at Genforge LLC), Physics/QA analytical grounding, and focus on static-first React/Next.js systems, design architecture, and interactive WebGL.
     * Primary Action Row: High-contrast solid graphite button **`Inspect Work Archive →`** (routes to `/projects`, showing tabular item count) + secondary bordered button **`View A4 Resume`** (`/resume`) + subtle inline text link **`Initiate Inquiry`** (`/contact`).
   * **Right (`5 cols`, separated by `1px` vertical architectural rule on desktop):**
     * Contained **Procedural Harmonic Field WebGL Instrument** rendered directly on `#F5F3EE` paper ground (detailed in Section 4).
     * Framed cleanly like a museum specimen with a `32px` bottom control bar inside the cell: 3 discrete tabular mode buttons (`01 WAVE`, `02 CONTOUR`, `03 LATTICE`) + `PAUSE / PLAY` toggle. Visitors immediately touch real engineering craft in second 3.
2. **Band 2 — Practice Telemetry Strip (4-Column Equal Grid, `border-b`):**
   * Four compact architectural cells separated by vertical `1px` rules:
     * `01 / CURRENT` — Frontend Developer, Genforge LLC (May 2026–Present)
     * `02 / BASELINE` — Dhaka, Bangladesh (UTC+6 live client clock leaf)
     * `03 / FOCUS` — Next.js · TypeScript · Design Systems · Three.js
     * `04 / CREDENTIALS` — BSc Physics (2022) · QA & Production Web Delivery
3. **Band 3 — Engineering Capabilities & Performance Standards (Replaces `FocusSelector`, `border-b`):**
   * Section Header (`01 — PRACTICE`): *"How the work is built."*
   * 3-Column open architectural ledger (zero hidden tabs):
     * **01 / Interface & Systems Architecture:** React 19, Next.js App Router, strict TypeScript, Tailwind CSS v4 token systems, semantic WCAG 2.1 AA primitives. *Standard: Zero runtime CSS-in-JS; deterministic static output.*
     * **02 / Interactive Graphics & Motion:** Vanilla Three.js, custom GLSL shaders, GSAP choreography, CSS View Transitions. *Standard: Sub-180 KB JS discipline; full `prefers-reduced-motion` SVG parity.*
     * **03 / Commercial Web & Edge Delivery:** Laravel/PHP, custom WordPress (Breakdance/Elementor/PHP), Cloudflare Pages & Functions. *Standard: Resilient validation (Zod v4), maintainable handoffs, zero CMS bloat.*
4. **Band 4 — Engineering Notes Ledger (Replaces 1-Card `Writing` Section, `border-b`):**
   * Section Header (`02 — FIELD NOTES`) + right-aligned link `All Notes →` (`/articles`).
   * A clean 3-row horizontal typographic ledger (`DATE` | `TITLE & TOPIC TAG` | `TYPE / READ TIME` | `→`). Zero cards or images. Highlights 3 concise architectural notes (see `/articles` below).
5. **Band 5 — Intentional Routing Portal (Split 2-Column CTA Band):**
   * Replaces an abrupt footer with a deliberate next-step fork:
     * **Left Half (`6 cols`, `border-r`):** Kicker `ARCHIVE`, Heading **"Explore the full project record."**, 1-line summary of shipped frontend refactors, design systems, and commercial WordPress architecture, button **`Open /projects →`**.
     * **Right Half (`6 cols`):** Kicker `DISPATCH`, Heading **"Have a role, system, or build in mind?"**, 1-line summary of availability and response time, button **`Open /contact →`**.

---

### `/projects` — The Authoritative Work Archive
Because `/projects` carries 100% of the portfolio's shipped-work weight, it must communicate **engineering depth** rather than acting as a bookmark list.

* **Curation Fix (Handling Mixed WordPress vs. Modern Frontend History):**
  * **Remove `freeCodeCamp RWD`** from `/projects` (move any mention of early foundational milestones to `/about` if desired). Shipping tutorial projects next to commercial engineering work drags down perceived seniority.
  * Upgrade the `showcase` Zod schema to separate work into two structural tiers:
    * **Tier 1 — Flagship Dossiers (`tier: 'flagship'`, top 2–3 works):** e.g., *ThemeForest Atroly Architecture Refactor*, *Modern Next.js/Three.js Portfolio System (or flagship Genforge/React build if publicly shareable)*, and strongest custom commercial SaaS/WordPress build.
      * Layout: Full-width asymmetric editorial rows (`4 cols` metadata/stack/links | `8 cols` narrative).
      * Mandatory structured engineering breakdown (concise, scannable): **Context**, **Architecture Decision**, and **Outcome / Constraint Met**.
      * **Inline Expandable Technical Spec (`<details>` / accessible accordion—no bloated modals):** Reveals stack rationale, trade-offs, and key implementation details without navigating away or trapping focus in overlays.
    * **Tier 2 — Production Archive Ledger (`tier: 'archive'`, remaining shipped WordPress/Breakdance/Elementor/client builds):**
      * Filter bar with sharp tabular buttons (`All`, `Frontend & UI`, `WordPress & CMS`, `Refactor & Perf`) displaying exact live counts.
      * Clean architectural index table/rows: `YEAR` | `PROJECT & 1-LINE TECHNICAL TAKEAWAY` | `DISCIPLINE` | `STACK TAGS` | `LIVE LINK ↗`. Every row feels intentional and commercial without artificially inflating minor builds into fake "case studies."

---

### Supporting Routes (`/about`, `/articles`, `/contact`, `/resume`, `/bio`)

* **`/about` (Engineering Profile & Trajectory):**
  * **Hero Statement:** Concise biographical anchor connecting Physics (modeling systems, falsifying assumptions) -> QA (edge-case discipline) -> Independent Commercial Delivery -> Frontend Engineering at Genforge LLC.
  * **Career Trajectory Ledger (Replaces `SkillTimeline`):** Reverse-chronological 3-row architectural timeline (`2026–Present: Frontend Developer, Genforge LLC`; `2023–2026: Independent Web & WordPress Engineer`; `2022: BSc Physics & QA Foundations`). No "Currently learning" badges.
  * **Operating Principles:** 4 concrete engineering heuristics (e.g., *Static until proven dynamic*, *Measure bundle cost before adding abstractions*, *Accessibility is structural, not decorative*).
  * **Credential Links:** Direct links to `/resume` (full A4 CV) and `/bio` (short speaker/profile bio).
* **`/articles` (Reframed Visually as "Field Notes" — Solving the 1-Post Sparsity):**
  * Keep the `/articles` route path for URL stability, titled **`Field Notes`** in the UI.
  * Upgrade `src/modules/writing` to support a **discriminated Zod union**: `kind: 'note'` (static local technical notes rendered at `/articles/[slug]` via `generateStaticParams()`) and `kind: 'external'` (links out with `↗`, e.g., the existing LinkedIn Deno + Vite + Tailwind v4 piece).
  * **Launch Inventory (4 high-signal entries total—zero fluff):**
    1. *External (Existing):* Deno + Vite + Tailwind v4 setup notes (LinkedIn `↗`).
    2. *Local Static Note 1 (300–500 words):* **Dropping React Three Fiber for Vanilla Three.js (-101 KB gz)** — real benchmark lessons from this portfolio's own architecture.
    3. *Local Static Note 2 (300–500 words):* **Typographic Precision Without Monospace** — using tabular `Space Grotesk` + `Open Sans` across screen and A4 print.
    4. *Local Static Note 3 (300–500 words):* **Static Next.js 16 + Cloudflare Pages Functions** — keeping a portfolio zero-database with Resend dispatch.
  * This eliminates the "empty blog" impression immediately and directly proves Principal-level engineering judgment.
* **`/contact` (Structured Dispatch Desk):**
  * `5/7` architectural split:
    * **Left (`5 cols`):** Direct email with 1-click **Copy Email** button (using `aria-live="polite"` confirmation), GitHub & LinkedIn links, Dhaka local time (`UTC+6`), and clear response expectation.
    * **Right (`7 cols`):** Accessible, Zod v4-validated form posting JSON to `POST /api/contact` (`functions/api/contact.js`):
      * `Name` (required), `Email` (required), `Topic` (accessible radio group: `Engineering Role`, `Project Build`, `Technical Advisory`, `General`), `Message` (required, character guidance), plus a hidden CSS-offscreen honeypot field (`website`) for spam suppression.
      * Clear inline error bindings (`aria-invalid`, `aria-describedby`), disabled submitting state, and persistent success/error status panels.
* **`/resume` & `/bio` (Print-First Isolated Routes):**
  * **Zero WebGL & Zero GSAP:** Neither route imports Three.js or animation runtimes.
  * **Screen Presentation:** Centered crisp `#FCFBF8` A4 paper sheet (`max-w-[210mm]`, `1px solid var(--border-structural)`) resting on `#EAE6DD` stone wash background, paired with a compact non-printable top utility bar (`Print / Save A4 PDF` invoking `window.print()`, plus `Copy Plain Bio` on `/bio` and `← Return to Site`).
  * **Print Presentation (`@media print`):**
    * `@page { size: A4 portrait; margin: 14mm 16mm; }`
    * Site header, footer, and print toolbar carry `print:hidden`.
    * Force pure `#FFFFFF` background and `#111111` ink (`print-color-adjust: exact`), `break-inside: avoid` on experience/project blocks, and clean visible URLs where relevant.
    * `/bio` is strictly tuned to fit a **single A4 sheet** (short bio, long bio, career snapshot, links). `/resume` is structured for crisp **1-to-2 page A4** pagination without orphan headings (`break-after: avoid` on `h2`/`h3`).

---

## 4. Rethought Interactive / 3D / Motion System

### Strategic Verdict on `sn-logo.glb`
**Retire `sn-logo.glb`, `GLTFLoader`, and `MeshSurfaceSampler` from the active render path.**

* *Why:* Morphing a header emblem into a full-viewport background canvas is visually dated, adds GLTF parsing + binary asset latency on first paint, and fights typographic clarity.
* *Replacement:* **A Contained Procedural GLSL "Harmonic Drafting Field" (`HarmonicEngine`)** mounted *only* inside the `/` hero right-hand architectural frame.

### Procedural Centerpiece Specification (`HarmonicEngine`)
Ties directly into Shakil's Physics background and the Architectural Monograph aesthetic:

* **Visual Form:** A mathematically generated high-density plane (`96 × 96` vertices on desktop, `56 × 56` on mobile/low-power) displaced in a vertex shader by superposed 2D standing-wave interference equations, rendered in the fragment shader as crisp **topographic contour lines** using screen-space derivatives (`fwidth`)—Deep Graphite (`#141413`) architectural iso-lines over transparent warm paper (`#F5F3EE`), with Signal Vermilion (`#B83222`) highlighting the highest amplitude crest ridge.
* **Three Interactive Presets (Wired to Crisp Tabular Buttons on the Frame Footer):**
  1. `01 WAVE` — Dual-source wave interference contours (default).
  2. `02 CONTOUR` — Steep elevation topographic relief map.
  3. `03 LATTICE` — Crisp orthogonal phase-shifted drafting grid.
* **Interactivity & Performance Budgets:**
  * **Desktop:** Pointer coordinates inside the frame gently perturb the secondary wave source via damped linear interpolation (`lerp` factor `0.06`). Clicking creates a decaying radial phase pulse.
  * **Mobile / Touch:** Slow autonomous phase drift plus tap-to-pulse; `touch-action: pan-y` ensures vertical scrolling is never intercepted.
  * **Pause & Lifecycle Discipline:** `IntersectionObserver` pauses the `requestAnimationFrame` loop whenever the hero frame leaves the viewport (`threshold: 0.05`); `visibilitychange` pauses when the browser tab is hidden. `dpr` capped strictly at `Math.min(window.devicePixelRatio, 2)`.
  * **Bundle & Load Discipline:** Loaded exclusively on `/` via `next/dynamic(() => import('@/shared/stage/HarmonicStage'), { ssr: false })`. Because it uses only core `three` (`WebGLRenderer`, `Scene`, `PerspectiveCamera`, `PlaneGeometry`, `ShaderMaterial`, `Mesh`) with zero external loaders or `.glb` models, tree-shaken WebGL cost drops further and zero 3D network requests occur.
  * **`prefers-reduced-motion: reduce` Parity:** Before even importing or initializing `HarmonicEngine`, check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` (and WebGL context availability). When reduced motion is active—or during SSR/hydration before mount—render a crisp, deterministic **inline SVG topographic interference blueprint** (`HarmonicStaticFallback.tsx`) sharing the exact container dimensions (`min-h-[340px] lg:min-h-[520px]`), guaranteeing **0.00 CLS** and identical art direction.

### Modular WebGL Refactor (Eliminating the 300-Line `useEffect`)
Split the current monolithic `StageCanvasThree` into four strict files inside `src/shared/stage/`:

1. `src/shared/stage/harmonic.config.ts` — Palette uniform vectors (`#141413`, `#B83222`, `#1E3A5F`), preset parameters (`wave` | `contour` | `lattice`), quality tiers.
2. `src/shared/stage/harmonic.shaders.ts` — Pure GLSL vertex + fragment shader strings with `fwidth`-based anti-aliased contour lines.
3. `src/shared/stage/HarmonicEngine.ts` — Framework-agnostic TypeScript class (`mount()`, `setPreset()`, `setPointer()`, `triggerPulse()`, `resize()`, `setPaused()`, `dispose()`). `dispose()` explicitly disposes geometry, material, renderer, and removes all listeners.
4. `src/shared/stage/HarmonicStage.tsx` — Thin `'use client'` wrapper (under 90 lines) managing `ref`, `ResizeObserver`, `IntersectionObserver`, `prefers-reduced-motion`, accessible mode switcher controls, and `HarmonicStaticFallback`.

### Motion Choreography (GSAP + CSS)
* Drop `ScrollTrigger` and `Flip` unless strictly required for a single micro-interaction. Prefer native CSS transitions (`180ms–320ms`) and lightweight GSAP core (`gsap.context()` inside `gsap.matchMedia()`) strictly for initial above-the-fold typography entrance stagger on `/` (ensuring the `h1` is **never** `opacity: 0` in SSR HTML—LCP text must paint immediately at `opacity: 1`, animating subtle `y` settle only if desired, or keeping `h1` completely static for instant LCP).

---

## 5. Technical Architecture & Phased Implementation Roadmap

### Target Module & Directory Architecture
Preserves the existing Level 1 bounded-module discipline (`src/app/`, `src/modules/`, `src/shared/`) with ESLint barrel enforcement intact:

```text
functions/
  api/contact.js                  # Cloudflare Pages Function (POST /api/contact via Resend)
src/
  app/
    layout.tsx                    # Space Grotesk + Open Sans only, Header, Footer, zero WebGL
    globals.css                   # Tailwind v4 @import "tailwindcss", @theme inline tokens, @media print
    page.tsx                      # Homepage (/) — ZERO Projects section, dynamic HarmonicStage
    projects/page.tsx             # Tier 1 Flagship Dossiers + Tier 2 Filterable Production Archive
    about/page.tsx                # Engineering narrative, Career Trajectory, Principles
    articles/
      page.tsx                    # Field Notes index (local notes + external links)
      [slug]/page.tsx             # Static detail route (generateStaticParams) for local notes
    contact/page.tsx              # Structured Dispatch Desk + Zod v4 form -> POST /api/contact
    resume/page.tsx               # Isolated print-first A4 Resume (zero WebGL/GSAP)
    bio/page.tsx                  # Isolated print-first A4 Bio (zero WebGL/GSAP)
    loading.tsx | error.tsx | not-found.tsx
  modules/
    profile/                      # Identity, Genforge role, career trajectory, capabilities, resume & bio data + Zod schemas
    showcase/                     # Flagship dossiers + archive ledger + filter UI + Zod schemas
    writing/                      # Discriminated union (local note | external link) + Zod schemas + detail renderer
    inquiry/                      # Contact form Zod v4 schema, honeypot, Resend client submitter, form UI
  shared/
    ui/                           # Architectural primitives (SiteHeader, SiteFooter, Container, HairlineRule, Button, PrintSheet, CopyButton)
    stage/                        # HarmonicEngine, shaders, config, HarmonicStage, HarmonicStaticFallback
    lib/                          # cn, useReducedMotion, dhakaClock, print helpers
```

### Static Export & Cloudflare Pages Compatibility Checklist
* `next.config.ts` retains `output: 'export'`, `images: { unoptimized: true }`, and `typedRoutes: true`.
* Every dynamic route (`/articles/[slug]`) implements `generateStaticParams()` and `dynamicParams = false`.
* Zero Next.js Route Handlers (`src/app/api/*`), zero `cookies()`, zero `headers()`, zero Server Actions (`'use server'`). Contact submission hits relative `/api/contact` handled by `functions/api/contact.js` on Cloudflare Pages.
* Preserve and align `functions/api/contact.js` with `src/modules/inquiry`'s updated Zod payload (`name`, `email`, `topic`, `message`, `website` honeypot), keeping Resend dispatch, CORS/method guards (`405` on non-POST), and clear JSON error responses.

### Mandatory Cleanup Inventory
1. Delete legacy Vue assets in `src/assets/` (~10.17 MB reclaimed).
2. Uninstall or remove references to `Inter`, `JetBrains Mono`, unused `three/examples/jsm/loaders/GLTFLoader`, `MeshSurfaceSampler`, and `public/models/sn-logo.glb` (remove unused model file).
3. Delete `src/modules/timeline/` and migrate relevant structured career history into `src/modules/profile/`.
4. Audit all `index.ts` module barrels with `knip` until `knip` reports **zero unused files, exports, or dependencies**.

---

### 4-Phase Execution Roadmap

#### Phase 1 — Content Refresh, Cleanup & Design System Foundation
* **Deliverables:**
  * Delete `src/assets/` (~10.17 MB), `src/modules/timeline/`, and unused 3D assets.
  * Replace fonts in `src/app/layout.tsx` with `Space_Grotesk` (`400, 500, 600, 700`) and `Open_Sans` (`400, 500, 600, 700`).
  * Author `src/app/globals.css` using Tailwind CSS v4 `@theme inline` with all Direction A tokens, overriding `--font-mono: var(--font-space-grotesk)`, plus base `@media print` A4 rules.
  * Update Zod v4 schemas and static datasets across `profile` (2026 Genforge LLC role, Physics/QA trajectory, capabilities ledger, updated resume/bio), `showcase` (Flagship vs. Archive tiers, concrete architecture notes, freeCodeCamp removed), and `writing` (3 concise local engineering notes + existing LinkedIn article).
* **Acceptance Criteria:** `tsc --noEmit` passes; zero occurrences of `Inter` or `JetBrains` in repo; all datasets parse cleanly through Zod v4 schemas at build time.
* **Tradeoff:** Authoring 3 concise static notes in TS/JSON instead of introducing an MDX pipeline keeps dependencies minimal, guarantees Zod validation, and avoids build-plugin complexity under Next.js 16 static export.

#### Phase 2 — Core Shell, Navigation & Homepage (`/`) Rethink
* **Deliverables:**
  * Build shared architectural UI primitives (`src/shared/ui/`): full-width `56px` `SiteHeader` with route path indicator + mobile full-screen accessible index drawer, `SiteFooter`, hairline grid primitives, buttons, and technical index tags.
  * Implement `/` (`src/app/page.tsx`) with all 5 architectural bands (**strictly zero Projects section**), mounting `HarmonicStaticFallback` in the hero right frame initially to lock layout geometry.
* **Acceptance Criteria:** Zero project cards or project previews on `/`; full keyboard navigation across header and mobile drawer (`Escape` closes, focus returns to trigger); zero horizontal overflow from `320px` to `1920px`; `next build` exports `./out` cleanly.
* **Tradeoff:** Fixed `56px` opaque drafting header sacrifices the novelty of a floating blurred pill in exchange for superior readability, predictable scroll geometry, and architectural consistency.

#### Phase 3 — `/projects`, Supporting Routes & Procedural WebGL Instrument
* **Deliverables:**
  * Implement `/projects` with Tier 1 Flagship Dossiers (including accessible expandable Technical Specification panels) and Tier 2 Filterable Production Archive.
  * Implement `/about`, `/articles` + `/articles/[slug]` (`generateStaticParams`), `/contact` (Zod v4 form + honeypot wired to `functions/api/contact.js`), and isolated print-first `/resume` & `/bio`.
  * Build modular `src/shared/stage/` (`HarmonicEngine.ts`, GLSL shaders, `HarmonicStage.tsx`) and lazy-mount it exclusively on `/` with 3 interactive presets, `IntersectionObserver` pause, and `prefers-reduced-motion` SVG bypass.
* **Acceptance Criteria:** WebGL initializes only on `/`; `/resume` and `/bio` build chunks contain zero `three` references; `/articles/[slug]` static HTML files generate in `./out`; `POST /api/contact` schema matches `functions/api/contact.js` field-for-field.
* **Tradeoff:** Replacing `sn-logo.glb` with procedural GLSL drops the custom 3D logo silhouette in favor of faster first paint, zero external model fetches, and a stronger visual tie to Shakil's Physics + Design Engineering identity.

#### Phase 4 — Performance, Accessibility, Print Parity & Release Verification
* **Deliverables:**
  * Run full `knip`, ESLint (verifying Level 1 module barrel rules), and strict TypeScript checks.
  * Verify A4 print output for `/resume` and `/bio` in Chromium Print-to-PDF (margins, page breaks, zero clipped content, zero header/footer bleed).
  * Audit Lighthouse (LCP, INP, CLS, Accessibility, Best Practices), keyboard tab order, `:focus-visible` contrast (`#1E3A5F`), and `prefers-reduced-motion` emulation across all routes.
* **Acceptance Criteria:**
  * `knip` exits `0`; `eslint` exits `0`; `tsc --noEmit` exits `0`; `next build` outputs valid static `./out`.
  * Lighthouse Accessibility >= `98`, Performance >= `95` on desktop, CLS `<= 0.02`.
  * Total fonts loaded in Network panel = strictly `Space Grotesk` and `Open Sans` (2 families max).

---

## 6. Execution Guardrails Contract (For Gemini 4 Hydrogen — High Reasoning Effort)

High-reasoning models tend to over-engineer architectures, drift back toward dark-glass UI conventions, or silently break static export constraints while trying to be "helpful." Treat the following rules as **non-negotiable invariants** during execution:

### Hard Prohibitions (Never Do These)
1. **NO Projects Section on `/`:** Never add a "Selected Projects," "Featured Work," "Recent Builds," or mini project preview carousel/grid on `src/app/page.tsx`. Only navigation links, an archive count, and explicit routing CTAs to `/projects` are allowed.
2. **NO Third Font Family:** Never import `Inter`, `JetBrains_Mono`, `Geist`, `Fira_Code`, or use default system `monospace` fallbacks. Override `--font-mono: var(--font-space-grotesk)` in `@theme inline`.
3. **NO Dark-Glass Regression:** Never use `#000000` canvas backgrounds, `backdrop-blur-*` frosted glass cards, neon glows, gradient text fills, drop-shadow cards (`shadow-lg`, `shadow-xl`), or floating centered pill navbars.
4. **NO Static-Export Breakers:** Never create `src/app/api/*` routes, `'use server'` actions, dynamic SSR cookies/headers, or un-enumerated dynamic routes. All server email dispatch stays exclusively in `functions/api/contact.js`.
5. **NO Global WebGL Leaks:** Never import `three` or `HarmonicStage` inside `src/app/layout.tsx`, `SiteHeader`, `SiteFooter`, `/projects`, `/about`, `/articles`, `/contact`, `/resume`, or `/bio`. WebGL is isolated strictly to `/` via `next/dynamic(..., { ssr: false })`.
6. **NO Extra Animation or UI Libraries:** Do not install `framer-motion`, `motion`, `@react-three/fiber`, `@react-three/drei`, `radix-ui`, or `shadcn` packages. Use native HTML semantics (`<details>`, `<dialog>`/focus trap, native `<button>`, `<fieldset>`), Tailwind CSS v4, vanilla `three`, and existing `gsap` only where justified.
7. **NO Hiding LCP Content Behind JS:** The `/` `<h1>` headline must render immediately visible (`opacity: 1`) in static HTML. Never hide above-the-fold text at `opacity: 0` waiting for client hydration or GSAP mount.
8. **NO Fake Metrics or Fabricated Employers:** Do not invent unverified client names, fake revenue numbers, or fictional jobs. Keep all factual claims anchored to Shakil's verified inventory (Genforge LLC May 2026–Present, independent WordPress/PHP/JS 2023–2026, BSc Physics 2022, shipped projects, and verifiable technical benchmarks from this codebase such as the ~101 KB gz R3F vs. vanilla Three.js delta).

### Architectural & Quality Invariants (Always Enforce)
1. **Respect `typedRoutes: true`:** Every `<Link href="...">` must use statically valid typed routes; external links use standard `<a href="..." target="_blank" rel="noopener noreferrer">`.
2. **Respect Level 1 Module Boundaries:** Routes in `src/app/` and modules in `src/modules/` may only import another module through its public `index.ts` barrel—never deep internal paths.
3. **Strict WebGL Disposal:** `HarmonicEngine.dispose()` must call `.dispose()` on every `BufferGeometry`, `ShaderMaterial`, and `WebGLRenderer`, cancel any pending `requestAnimationFrame`, and detach `window`/`pointer`/`visibilitychange` listeners on React unmount.
4. **Print Layout Hygiene on `/resume` and `/bio`:** Never place `overflow-hidden`, `h-screen`, or fixed-height flex containers around printable content in `@media print`. Always validate that `print:hidden` strips site chrome and utility buttons cleanly.
5. **Zod v4 API Accuracy:** Use valid Zod v4 syntax (e.g., `z.email()` / `z.string().min(...)` consistent with the installed Zod v4 minor version in `package.json`—inspect `package.json` before editing schemas rather than guessing).

### Mandatory Verification Gate Before Declaring Completion
Execute and confirm all 6 checks pass in sequence before finalizing the implementation:

1. **Static Export Build:** `npm run build` succeeds with zero TypeScript/Next.js warnings and emits clean HTML into `./out` (including `./out/articles/<slug>.html`, `./out/resume.html`, `./out/bio.html`).
2. **Type & Lint Integrity:** `npx tsc --noEmit` and `npm run lint` exit `0`.
3. **Dead Code Audit:** `npx knip` exits `0` (zero unused exports, files, or dependencies).
4. **Font Audit:** Grep across `src/` confirms zero references to `Inter`, `JetBrains`, or `monospace` (except the intentional `--font-mono` alias to `Space Grotesk`).
5. **Bundle Isolation Audit:** Inspect `.next` / build chunk references for `/resume` and `/bio` to verify zero `three` bundle imports on print routes.
6. **Homepage Constraint Audit:** Inspect `src/app/page.tsx` and its imported components to verify zero project cards, thumbnails, or project lists appear on `/`.