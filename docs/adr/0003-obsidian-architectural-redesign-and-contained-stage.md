# ADR-0003: Obsidian Architectural Redesign, Module Consolidation, and Contained 3D Emblem Stage

- **Status:** Accepted
- **Date:** 2026-11-29
- **Deciders:** Shakil Nawaz (Project Owner)
- **Supersedes:** none
- **Related:** [`ADR-0001`](0001-nextjs-app-router-rethink.md) · [`ADR-0002`](0002-project-shape-and-modules.md) · [`2026 Redesign Plan`](../plans/portfolio_redesign_plan_shakilnwz_2026.md)

## Context

`v2.0.0` delivered the Next.js 16 static-export migration (`ADR-0001`, `ADR-0002`), preserving Shakil Nawaz's `#000000` / `#09090B` / `#0E2F73` / `#7287FD` / `#CAD2FF` color scheme and chevron-and-blade Emblem (`sn-logo.glb` and SVG mark). In post-release review (`docs/plans/portfolio_redesign_plan_shakilnwz_2026.md`), four structural drawbacks remained:

1. Frosted dark-glass styling (`backdrop-blur-*`), shrinking floating-pill navigation, a 2023 `SkillTimeline` widget, a tabbed `FocusSelector`, and a homepage project grid dilute 2026 engineering seniority and visual clarity.
2. Mounting `StageCanvas` in `src/app/layout.tsx` loads `three`, `GLTFLoader`, and `MeshSurfaceSampler` globally behind body copy across routes, while `src/assets/` retains ~10 MB of legacy Vue images and stylesheets (`readiness.md` finding `DC1`).
3. `src/app/layout.tsx` bundles three `@fontsource-variable/*` font packages (`inter`, `jetbrains-mono`, `space-grotesk`) whereas the redesign standardizes strictly on two families (`Space_Grotesk` and `Open_Sans` via `next/font/google`, aliasing `--font-mono` to `--font-space-grotesk`).
4. Upgrading `AGENTS.md` / `ADR-0002` structures—retiring a bounded module (`src/modules/timeline/`), creating `src/shared/brand/`, migrating `src/assets/`, or removing font dependencies—requires explicit owner approval under `.ai/rules/general.md`.

## Options considered

1. **Keep the global `StageCanvas` in `src/app/layout.tsx` and retain all five modules including `src/modules/timeline/`**
   - Pros: minimal structural diff against `v2.0.0`.
   - Cons: keeps global WebGL competing with text across every route, leaves legacy Vue assets (`DC1`) and a third/fourth font dependency in `package.json`, and keeps the redundant `timeline` module boundary.
2. **Adopt matte Obsidian Architectural Monograph chrome, fold `timeline` into `profile`, isolate 3D `sn-logo.glb` strictly to `/`, migrate active `src/assets/` before cleanup, and load `Space_Grotesk` + `Open_Sans` via `next/font/google`**
   - Pros: preserves existing `#000000` / `#09090B` / `#0E2F73` / `#7287FD` / `#CAD2FF` brand equity and both 2D/3D Emblem forms; eliminates `backdrop-blur-*` glassmorphism and `StageSlot` scroll-morph complexity; isolates `three` and `GLTFLoader` chunks strictly to `/` (`0` bytes on `/resume` and `/bio`); removes unused `MeshSurfaceSampler`, `timeline`, and ~10 MB legacy Vue binaries; standardizes strictly on two font families.
   - Cons: amends `ADR-0002` module layout (`5` -> `4` bounded modules), requires migrating actively imported assets (`logo.svg`, `avatar-formal.webp`, `icons.json`, kept project/article images) out of `src/assets/` before deletion, and supersedes Specs `0001`–`0003` with `0004`–`0006`.

## Decision

Adopt **Option 2**, amending `ADR-0002`'s module list and shared layout placement while retaining single-app Level 1 modularity and `output: 'export'` Cloudflare Pages deployment (`ADR-0001`).

Specifically, upon owner acceptance of this ADR:

1. **Module consolidation:** Retire `src/modules/timeline/` and consolidate career trajectory data inside `src/modules/profile/`, leaving four bounded modules under `src/modules/`: `profile`, `showcase`, `writing`, and `inquiry`.
2. **Active asset migration & cleanup (`DC1`):** Move canonical `logo.svg` to `src/shared/brand/logo.svg` (updating `scripts/build-logo-glb.mjs` so `pnpm run build:logo` continues emitting `public/models/sn-logo.glb`), move `avatar-formal.webp` to `public/images/avatar-formal.webp`, move `icons.json` to `src/shared/ui/icons.json`, relocate kept showcase/writing media cleanly, and delete unused legacy Vue binaries and styles under `src/assets/`.
3. **Typography dependencies:** Remove `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`, and `@fontsource-variable/space-grotesk` from `package.json` once `src/app/layout.tsx` loads `Space_Grotesk` and `Open_Sans` via `next/font/google`.
4. **Route-isolated 3D Emblem stage:** Retire global `StageCanvas`, `StageCanvasThree`, `StageSlot`, `stage-store.ts`, `stage-hooks.ts`, and `MeshSurfaceSampler`; keep `public/models/sn-logo.glb`, `scripts/build-logo-glb.mjs`, `three`, and `GLTFLoader`, mounted strictly inside `/` via `next/dynamic(() => import('@/shared/stage/EmblemFieldStage'), { ssr: false })`.
5. **Spec lineage:** Specs `0004`, `0005`, and `0006` will supersede `0001`, `0002`, and `0003` respectively upon owner approval.

## Consequences

- **Positive:** Preserves brand color recognition and geometric Emblem identity across 2D, 3D, and print; removes all `three` runtime code from `/resume`, `/bio`, and non-home routes; eliminates dead Vue binaries (`DC1`) and unused font weights; simplifies layout shell to a predictable `56px` matte `#09090B` header.
- **Negative / trade-offs:** Homepage `/` carries a lazy `sn-logo.glb` + `GLTFLoader` payload on WebGL-capable non-reduced-motion browsers; specs `0001`–`0003` move to `Superseded` once `0004`–`0006` are approved and implemented.
- **Rules:** Enforces existing ESLint `boundaries/dependencies` barrel rules (`index.ts`), `complexity <= 10`, and `.ai/bin/check` traceability across `0004`–`0006`.
- **Follow-ups:** Owner reviews and accepts `ADR-0003` and approves Specs `0004`–`0006` before Phase 1 execution begins.

## Revisit when

- Additional dynamic routes or authenticated client workspaces require moving off static export (`output: 'export'`), or a future architectural audit identifies cross-module state requiring an additional domain module beyond the four declared modules.
