# 0004: Architectural Shell, Navigation, and Contained Hero Stage — tasks

Ordered steps building [`spec.md`](spec.md) per [`design.md`](design.md). Acceptance tests are written and seen failing before implementation.

**Progress:** 1 of 7 done

## Tasks

- [ ] **T1 — Acceptance tests for shell, homepage bands, Emblem Field fallback, and bundle isolation, failing** · R1, R2, R3, R4, R5, R6, R7, R8, R9
  - **Does:** Write Vitest component/unit tests (`[0004.R1]`–`[0004.R5]`, `[0004.R8]`) covering `SiteHeader`, `IndexDrawer` focus trap + `Escape`, `EmblemMark` `45×40` SVG geometry, 5-band `Homepage` with zero project cards or portrait, `EmblemFieldStage` mode/pause switching + static reduced-motion fallback, and font/token assertions; plus Playwright E2E checks (`@0004.R1`–`@0004.R9`) covering `320px`/`390px`/`1920px` overflow, non-pill sticky header on scroll, immediate headline paint, WebGL isolation, and zero console errors.
  - **Done when:** `pnpm test` runs the new `[0004.*]` tests and fails because the redesigned shell and `EmblemFieldStage` do not exist yet.
- [x] **T2 — Migrate canonical SVG/assets, replace font setup, and define obsidian brand tokens** · R5, R7
  - **Does:** Copy canonical `logo.svg` to `src/shared/brand/logo.svg`, update `scripts/build-logo-glb.mjs` to consume it (`pnpm run build:logo` green), replace `@fontsource-variable/*` imports in `src/app/layout.tsx` with `Space_Grotesk` and `Open_Sans` via `next/font/google`, and write `src/app/globals.css` with Tailwind v4 `@theme inline` preserved `#000000`/`#09090B`/`#0E2F73`/`#7287FD`/`#CAD2FF` tokens, `--font-mono` alias, and `@media print` light A4 rules.
  - **Done when:** `pnpm typecheck` passes, zero `Inter` or `JetBrains` references remain in `src/`, and `pnpm run build:logo` regenerates `public/models/sn-logo.glb`.
- [ ] **T3 — Upgrade `EmblemMark` and core architectural UI primitives** · R1, R4, R5
  - **Does:** Update `src/shared/ui/emblem-mark.tsx` to render exact `45×40` chevron-and-blade paths (`variant="dark"` and `variant="brand"`), and build matte structural primitives (`Container`, `HairlineRule`, `BaseButton`, `IndexTag`) in `src/shared/ui/` with `rounded-none`/`rounded-[2px]` geometry and zero `backdrop-blur-*` utilities.
  - **Done when:** `[0004.R5]` unit tests for `EmblemMark` and primitive tokens pass.
- [ ] **T4 — Implement `SiteHeader`, mobile `IndexDrawer`, and `SiteFooter`** · R1, R5, R6, R8, R9
  - **Does:** Build fixed `56px` `#09090B` `SiteHeader` (with `EmblemMark`, route indicator, live project count, cobalt `Contact` button, `#7287FD` active bar), full-viewport `#000000` `IndexDrawer` with focus trap and `Escape` restore, and 3-column `print:hidden` `SiteFooter`; wire into `src/app/layout.tsx` with zero WebGL imports.
  - **Done when:** `[0004.R1]` and `[0004.R8]` header/drawer tests pass.
- [ ] **T5 — Implement five-band `Homepage` with `EmblemFieldStaticFallback`** · R2, R4, R5, R6, R7
  - **Does:** Build `src/app/page.tsx` with the 5 architectural bands (Hero with immediately visible `<h1>`, 4-cell Practice Telemetry Strip with Dhaka UTC+6 leaf, 3-column Capabilities Ledger, 3-row Field Notes ledger, 2-column Routing Portal), strictly excluding project cards/thumbnails and `Portrait`, and mount `EmblemFieldStaticFallback` as dynamic loading boundary.
  - **Done when:** `[0004.R2]` and `[0004.R4]` homepage tests pass.
- [ ] **T6 — Implement contained modular `EmblemFieldEngine` and `EmblemFieldStage`** · R3, R4, R8, R9
  - **Does:** Build `stage.config.ts`, `contour.shaders.ts`, `EmblemFieldEngine.ts` (using `THREE.Timer`, `GLTFLoader` for `/models/sn-logo.glb`, `fwidth` `#0E2F73`/`#7287FD`/`#CAD2FF` contour shaders, full GLTF + renderer `.dispose()`), and `EmblemFieldStage.tsx` (`< 100` lines, `IntersectionObserver`, `visibilitychange`, `prefers-reduced-motion`, `01 EMBLEM` / `02 WIREFRAME` / `03 FIELD`, `PAUSE / PLAY`), lazy-loaded solely on `src/app/page.tsx`.
  - **Done when:** `[0004.R3]`, `[0004.R4]`, and `[0004.R9]` tests pass and `EmblemFieldEngine` disposes all GPU resources on unmount.
- [ ] **T7 — Verify** · all
  - **Does:** Run `pnpm test`, `pnpm test:e2e --grep @0004`, `pnpm build`, bundle chunk inspection confirming zero `three` imports outside `/`, scoped `spec-conformance` audit, update `0004` to `Implemented`, and mark `0001` `Superseded by 0004`.
  - **Done when:** All `[0004.*]` and `@0004.*` tests pass and `./.ai/bin/check` exits `0`.

## Notes

- Supersedes `0001-interactive-stage-and-hero` once approved and implemented.
- Phase 1 (`2026-11-29`) completed `T2` and upgraded `src/shared/ui/emblem-mark.tsx` (`T3` partial); remaining `T3` structural primitives (`Container`, `HairlineRule`, `BaseButton`, `IndexTag`) finish in Phase 2.
