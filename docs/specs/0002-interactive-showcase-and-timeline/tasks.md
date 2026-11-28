# 0002: Interactive Showcase and Skill Timeline — tasks

Ordered steps building [`spec.md`](spec.md) per [`design.md`](design.md). Acceptance tests are written and seen failing before implementation.

**Progress:** 6 of 6 done

## Tasks

- [x] **T1 — Acceptance tests for Showcase cards, filtering, Skill Timeline, URL safety, and word budget, failing** · R1, R2, R3, R4, R5, R6
  - **Does:** Write Vitest tests (`[0002.R1]`–`[0002.R6]`) asserting Showcase card structure + `<= 4` tags + new-tab external attributes (`R1`), stack filter pill `aria-pressed` updates + empty fallback (`R2`), Skill Timeline node selection + prev/next stepping + proportional progress (`R3`), `javascript:` URL withholding (`R4`), `<= 28` summary words on every `getProjects()` entry (`R5`), and reduced-motion synchronous transition (`R6`); plus Playwright E2E tests (`@0002.R1`–`@0002.R6`).
  - **Done when:** `pnpm test` runs `[0002.*]` and fails before implementation.
- [x] **T2 — Implement `ProjectCard`, `ShowcaseGallery`, and dataset summary restraint** · R1, R2, R4, R5, R6
  - **Does:** Add `src/modules/showcase/ui/{project-card,showcase-gallery,thumbnails}.tsx` using `next/image` static imports, `sanitizeExternalHref` guard, `aria-pressed` filter pills, GSAP `Flip` (`<= 450ms`, `0ms` reduced motion), empty fallback state, and tighten `src/assets/projects.json` summaries to `<= 28` words; export from `src/modules/showcase/index.ts`.
  - **Done when:** `[0002.R1]`, `[0002.R2]`, `[0002.R4]`, `[0002.R5]`, and `[0002.R6]` tests pass.
- [x] **T3 — Implement `SkillTimeline` in `src/modules/timeline/`** · R3, R6
  - **Does:** Add `src/modules/timeline/ui/{skill-timeline,milestone-icons}.tsx` with chronological 9-node grid, active spotlight panel, previous/next buttons, keyboard arrow stepping, and proportional progress indicator (`Feb 2023` to `Present`); export from `src/modules/timeline/index.ts`.
  - **Done when:** `[0002.R3]` and `[0002.R6]` tests pass.
- [x] **T4 — Wire Showcase and Skill Timeline into `src/app/projects/page.tsx` and `src/app/page.tsx`** · R1, R2, R3
  - **Does:** Connect `ShowcaseGallery` to `src/app/projects/page.tsx` (full filterable gallery) and connect featured Showcase (top 4) + `SkillTimeline` to `src/app/page.tsx`.
  - **Done when:** `pnpm typecheck`, `pnpm lint`, and `pnpm build` succeed cleanly.
- [x] **T5 — Run Playwright E2E suite for `0002` against `./out`** · R1, R2, R3, R6
  - **Does:** Run `pnpm build && pnpm test:e2e --grep @0002` verifying filter clicks, timeline stepping, external card links, and transition timing.
  - **Done when:** All `@0002.*` Playwright tests pass.
- [x] **T6 — Verify** · all
  - **Does:** Run scoped `spec-conformance` audit for `0002`, close any findings, mark `0002` `Implemented`, and verify `./.ai/bin/check`.
  - **Done when:** Every requirement `0002.R1`–`0002.R6` traces to passing tests and `./.ai/bin/check` exits `0`.
