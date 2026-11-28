# 0001: Interactive Stage and Landing Experience — tasks

Ordered steps building [`spec.md`](spec.md) per [`design.md`](design.md). Acceptance tests are written and seen failing before implementation.

**Progress:** 6 of 6 done

## Tasks

- [x] **T1 — Acceptance tests for Landing Canvas, Identity Bar, Focus Selector, and constraints, failing** · R1, R2, R3, R4, R5, R6, R7, R9, R10
  - **Does:** Write Vitest unit/component tests (`[0001.R1]`, `[0001.R2]`, `[0001.R4]`, `[0001.R5]`, `[0001.R6]`, `[0001.R10]`) covering `FocusSelector` tab switching + `triggerFieldPulse` + keyboard arrow navigation + reduced motion, `IdentityBar` scroll morph, and `HomePage` opening section word budget (`<= 65`), zero inline emblem/portrait, and zero em-dash/wide-tracking; plus Playwright E2E specs (`@0001.R1`–`@0001.R10`) covering `390px` overflow, WebGL fallback, scroll morph, and zero console errors.
  - **Done when:** `pnpm test` runs the new `[0001.*]` tests and fails because `FocusSelector` and the full `HomePage` hero do not exist yet.
- [x] **T2 — Implement `FocusSelector` in `src/modules/profile/`** · R1, R4, R5, R9, R10
  - **Does:** Build `src/modules/profile/ui/focus-selector.tsx` with accessible `role="tablist"` / `role="tab"` / `role="tabpanel"`, `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation, `aria-selected` + non-color underline indicator, `hidden` inactive panels, and `triggerFieldPulse` call on selection; export from `src/modules/profile/index.ts`.
  - **Done when:** `[0001.R4]` and `[0001.R5]` unit tests pass.
- [x] **T3 — Build Landing Canvas and `HomeStageChoreography` on `src/app/page.tsx`** · R1, R3, R5, R6, R8, R10
  - **Does:** Compose the minimal Landing Canvas `<section data-testid="landing-canvas">` in `src/app/page.tsx` (`<= 65` non-nav words, concise positioning line, stack pills, `Projects`/`Contact` triggers, `<FocusSelector />`, zero inline Emblem or Portrait) and `src/app/_components/home-stage-choreography.tsx` wiring `ScrollTrigger` emblem emergence and stage morph under `prefers-reduced-motion: no-preference`.
  - **Done when:** `[0001.R1]`, `[0001.R6]`, and `[0001.R10]` unit tests pass and `pnpm build` succeeds.
- [x] **T4 — Refine `IdentityBar` scroll morph and verify `R2`/`R3`** · R2, R3, R5, R9
  - **Does:** Verify `IdentityBar` transitions cleanly between wide header (`scrollY <= 36`) and sticky centered blurred pill (`scrollY > 36`) on downward/upward scroll and fades `EmblemMark` via `subscribeLogoEmerge`, ensuring `0` console errors and `aria-current` accessibility.
  - **Done when:** `[0001.R2]` and `[0001.R3]` tests pass.
- [x] **T5 — Run Playwright E2E suite for `0001` against static export `./out`** · R1, R2, R3, R4, R5, R6, R7, R9, R10
  - **Does:** Run `pnpm build && pnpm test:e2e --grep @0001` verifying `390px` viewport overflow (`R7`), WebGL-blocked fallback (`R5`), scroll morph (`R2`/`R3`), keyboard flow (`R9`), and zero console errors.
  - **Done when:** All `@0001.*` Playwright tests pass.
- [x] **T6 — Verify** · all
  - **Does:** Run scoped `spec-conformance` audit for `0001`, resolve any divergence or overreach, mark `0001` `Implemented`, and verify `./.ai/bin/check`.
  - **Done when:** Every requirement `0001.R1`–`0001.R10` traces to passing tests and `./.ai/bin/check` exits `0`.

## Notes

- `0001.R8` (lightest 3D bundle) was empirically measured and locked in Phase 1 (`411 KB` gz vanilla Three.js vs `512 KB` gz R3F).
