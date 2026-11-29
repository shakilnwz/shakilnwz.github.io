# 0004: Architectural Shell, Navigation, and Contained Hero Stage — design

How [`spec.md`](spec.md) is built. Never adds behaviour beyond the spec. Every section names the requirement IDs it serves.

- **Status:** Approved
- **Stack profile(s):** [`stack-nextjs.md`](../../conventions/stack-nextjs.md) · [`stack-react.md`](../../conventions/stack-react.md)
- **ADRs:** [`ADR-0001`](../../adr/0001-nextjs-app-router-rethink.md) · [`ADR-0002`](../../adr/0002-project-shape-and-modules.md) · [`ADR-0003`](../../adr/0003-obsidian-architectural-redesign-and-contained-stage.md)

## Constitution check

| Convention | Section | How this design meets it |
| --- | --- | --- |
| `architecture.md` | Layers · Modules · Surfaces | `src/app/layout.tsx` renders only `SiteHeader`, `<main>`, and `SiteFooter` with zero WebGL imports (`R9`); `src/app/page.tsx` composes server reads from `src/modules/profile/`, `src/modules/showcase/` (project count only), and `src/modules/writing/` (`R2`). |
| `frontend.md` | Ownership · Naming · Behaviour | Kebab-case files (`site-header.tsx`, `site-footer.tsx`, `emblem-mark.tsx`), PascalCase component exports with `<Name>Props` types, full keyboard navigation, `Escape`-dismissed focus-trapped mobile drawer (`R1`, `R8`). |
| `stack-nextjs.md` | Server/client boundary · Fonts | `next/font/google` loads `Space_Grotesk` and `Open_Sans` in `src/app/layout.tsx`; `EmblemFieldStage` loads exclusively on `src/app/page.tsx` via `next/dynamic(..., { ssr: false })` (`R3`, `R5`, `R9`). |
| `stack-react.md` | Components and hooks | `EmblemFieldStage` synchronizes solely with external `ResizeObserver`, `IntersectionObserver`, `matchMedia`, and `EmblemFieldEngine` lifecycle with deterministic `.dispose()` (`R3`, `R4`). |

## Placement

```mermaid
flowchart LR
    Layout["src/app/layout.tsx"] --> Header["src/shared/ui/site-header.tsx"]
    Layout --> Footer["src/shared/ui/site-footer.tsx"]
    Header --> Emblem["src/shared/ui/emblem-mark.tsx"]
    Footer --> Emblem
    Home["src/app/page.tsx"] --> Profile["src/modules/profile (index.ts)"]
    Home --> Writing["src/modules/writing (index.ts)"]
    Home --> Showcase["src/modules/showcase (index.ts)"]
    Home --> DynamicStage["src/shared/stage/EmblemFieldStage.tsx (dynamic ssr:false)"]
    DynamicStage --> Engine["src/shared/stage/EmblemFieldEngine.ts"]
    DynamicStage --> Fallback["src/shared/stage/EmblemFieldStaticFallback.tsx"]
    Engine --> Config["src/shared/stage/stage.config.ts"]
    Engine --> Shaders["src/shared/stage/contour.shaders.ts"]
    Engine --> GLB["public/models/sn-logo.glb"]
```

- **Brand Emblem (`src/shared/ui/emblem-mark.tsx` & `src/shared/brand/logo.svg`):** Upgrades `EmblemMark` from simplified `100×100` placeholder polygons to the canonical `viewBox="0 0 45 40"` chevron (`M0 0L16.5483 0L45.0001 18.912L28.2164 39.9999L15.7821 40.0001L31.1011 21.1458L0 0Z`) and blade (`M22.9785 0L33.4648 0L10.7895 39.9999L0 39.9999L22.9785 0Z`) paths matching `src/app/icon.svg`. Exposes `variant="dark"` (`#CAD2FF` + `#7287FD`) and `variant="brand"` (`#0E2F73` + `#7287FD`). `scripts/build-logo-glb.mjs` reads `src/shared/brand/logo.svg` to emit `public/models/sn-logo.glb` (`R1`, `R4`, `R5`).
- **Fonts & Preserved Tokens (`src/app/layout.tsx` & `src/app/globals.css`):** Replaces `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`, and `@fontsource-variable/space-grotesk` with `Space_Grotesk` and `Open_Sans` via `next/font/google`, binding `--font-mono: var(--font-space-grotesk)` in `@theme inline`. Exact dark surface and brand tokens: `--surface-canvas: #000000`, `--surface-elevated: #09090B`, `--surface-recessed: #0A0A0D`, `--surface-hover: #12131A`, `--ink-primary: #FFFFFF`, `--ink-body: #F4F4F5`, `--ink-secondary: #A1A1AA`, `--ink-muted: #8B8B95`, `--border-structural: rgba(255, 255, 255, 0.10)`, `--border-strong: rgba(114, 135, 253, 0.42)`, `--brand-primary: #0E2F73`, `--brand-primary-hover: #163F96`, `--brand-accent: #7287FD`, `--brand-accent-hover: #94A5FF`, `--brand-highlight: #CAD2FF`, `--status-error: #F87171` (`R5`, `R8`).
- **Architectural Shell (`SiteHeader`, `IndexDrawer`, `SiteFooter`):** Fixed `56px` opaque `#09090B` `SiteHeader` displaying `EmblemMark` (`variant="dark"`), `Shakil Nawaz`, hairline `/` + active route indicator, flat links (`Projects` with live count, `About`, `Notes`, `Resume`, cobalt `Contact` button), and `2px` bottom `#7287FD` active bar. Below `768px`, `Menu` opens an opaque `#000000` full-viewport `IndexDrawer` with focus trap and `Escape` restore (`R1`, `R6`, `R8`).
- **Homepage (`src/app/page.tsx`):** Renders five hairline-delimited bands (`max-w-[85rem]` / `1360px`, `8px` spacing grid, `rounded-none` / `rounded-[2px]` max): (1) 7/5 Hero with immediate `opacity: 1` `<h1>` + `EmblemFieldStage`, (2) 4-column Practice Telemetry Strip with live Dhaka `UTC+6` clock component, (3) 3-column Capabilities Ledger, (4) 3-row Field Notes index ledger, (5) 2-column Routing Portal (`R2`, `R7`).
- **Contained 3D Emblem Field (`src/shared/stage/`):**
  - `EmblemFieldStaticFallback.tsx`: SSR and reduced-motion inline SVG (`min-h-[340px] lg:min-h-[520px]`) displaying the exact `45×40` Emblem over `#0E2F73`/`#7287FD` contour lines on `#0A0A0D` (`0.00` CLS) (`R4`, `R7`).
  - `EmblemFieldEngine.ts`: Vanilla `three` + `GLTFLoader` scene using `THREE.Timer`, loading `/models/sn-logo.glb` over a `96×96` (desktop) / `56×56` (mobile) GLSL standing-wave contour plane (`contour.shaders.ts`, `fwidth` anti-aliased `#0E2F73`/`#7287FD`/`#CAD2FF` lines). Supports `emblem`, `wireframe`, and `field` modes, pointer lerp (`0.06`), click pulse, `IntersectionObserver` (`0.05`) + `visibilitychange` pause, `dpr <= 2`, and complete GLTF + renderer disposal (`R3`, `R9`).

## Entry points and surfaces

| Entry point | Surface | Input → Command | Action or Query | Response | Requirements |
| --- | --- | --- | --- | --- | --- |
| `GET /` (`src/app/page.tsx`) | Public Static Pages | None | `getProfileSummary()`, `getShowcaseCount()`, `getFeaturedFieldNotes()` | Five-band static HTML + lazy `EmblemFieldStage` leaf | R1–R9 |

## Failure modes

- **WebGL creation failure or GLB load error:** `EmblemFieldStage` catches WebGL or `GLTFLoader` errors without throwing and leaves `EmblemFieldStaticFallback` rendered with zero console errors (`R4`, `R8`).
- **Prefers reduced motion:** Checked prior to dynamic engine initialization; mounts only `EmblemFieldStaticFallback` and skips CSS/GSAP motion choreography (`R4`, `R7`).

## Risks and alternatives

- **Lazy GLB network fetch on `/`:** Keeping `sn-logo.glb` (~165 KB) preserves the extruded 3D identity rather than dropping to procedural-only waves; lazy loading via `next/dynamic` keeps first paint non-blocking (`EmblemFieldStaticFallback` occupies exact bounds) and keeps `three` / `GLTFLoader` absent from every non-home route (`R7`, `R9`).
