# Next.js Portfolio Rethink — Enforced Migration Plan

Complete architectural, visual, and interactive rethink of `shakilnwz.github.io` from Vue 3 SPA to Next.js App Router (TypeScript strict, Cloudflare Pages deploy), keeping pure `#000000` frosted glass, `#0E2F73` primary + `#7287FD` accent palette, whiter blurred pill surfaces, upgraded persistent 3D WebGL choreography, simple direct interactions, and minimal visible text. Executed under `docs/conventions/lifecycle.md`, `docs/conventions/specs.md`, `docs/conventions/stack-nextjs.md`, and `docs/conventions/stack-react.md`.

**Rests on:** [`ADR-0001`](../adr/0001-nextjs-app-router-rethink.md) · [`Architecture Context`](../architecture/context.md) · [`Readiness Audit`](../audit/readiness.md)

**Scope:** Full migration in branch `nextjs-rethink` (`package.json`, `AGENTS.md`, `next.config.ts`, `src/app/`, `src/modules/`, `src/shared/`, `tests/`, preserving `functions/api/contact.js` and `public/models/sn-logo.glb`) merged to `main` for Cloudflare Pages rollout when verified.

**Decisions taken:**
- Cloudflare Pages target (`output: 'export'` static bundle + `functions/api/contact.js` Resend relay); merge to `main` when final.
- Empirical 3D bundle gate: implement the full planned 3D experience behind `src/shared/stage/`, measure built gzipped JS output for vanilla `three` + custom code vs `@react-three/fiber` (`+ @react-three/drei`), and retain whichever is lighter.
- Simpler, direct interactions: no bloated drawers, nested modals, or command-palette chrome; direct links, clean pill filters, and click/arrow Skill Timeline stepping.
- Pure `#000000` dark theme only (`@media print` A4 light sheet strictly for Résumé and Bio-Data), portraits strictly restricted to About / Résumé / Bio-Data, no `"Developer Portfolio"`, em-dashes, or wide-spaced uppercase tracking.

**Status:** **Done (`v2.0.0` released).** Phases 0–4 complete (Gates `G0`–`G4` closed).

---

## The change

After completion, branch `nextjs-rethink` delivers a clean TypeScript strict **Next.js App Router** application matching `docs/conventions/stack-nextjs.md`:
- `src/app/` routing layer only (`layout.tsx`, `page.tsx`, `loading.tsx`, `not-found.tsx`, `error.tsx`, typed `<Link>` navigation via `typedRoutes: true`).
- Domain modules in `src/modules/` (`showcase`, `timeline`, `profile`, `writing`, `inquiry`) owning Zod schemas (`Schema` suffix), data access, and thin UI components; domain-agnostic design primitives and persistent 3D stage under `src/shared/` (`BaseButton`, `GlassPill`, `GlassPanel`, `IdentityBar`, `StageCanvas`).
- Full SpecForge compliance: `G0` bootstrap completed, `0001`–`0003` Approved before code, failing requirement-tagged tests written first (`it('[NNNN.Rn] ...')` / Playwright `{ tag: '@NNNN.Rn' }`), ESLint (`complexity <= 10`, `typescript-eslint` strict, `react-hooks`, `jsx-a11y`, import boundaries), Prettier (`prettier-plugin-tailwindcss`), `tsc --noEmit`, `knip`, `@next/bundle-analyzer`, and `.ai/bin/check`.

## Design and Interactive Pillars

1. **Minimal Text, Spatial Focus:**
   - **Landing Canvas:** Crisp `SplitText`-style character motion, concise value line (`<= 14` words), 3 clean triggers, and an interactive **Focus Selector** (`Frontend`, `Backend`, `WordPress`) with subtle cursor-tracked illumination and GSAP reticle pulsing the 3D Contour Field behind it.
   - **Persistent Morphing Identity Bar:** Wide transparent top bar (`1360px`) at `scrollY = 0` morphs seamlessly into a sticky centered whiter-blurred pill (`600px`, `rounded-full`) on scroll, while the transparent 2D Emblem morphs smoothly into the extruded 3D GLTF sculpture (`sn-logo.glb`).
   - **Simple Direct Showcase & Timeline:** Project cards stay punchy (`thumbnail`, `title`, `date`, `<= 18` word summary, max `3` stack tags, single direct click to live URL), filtered cleanly by stack pills (`All`, `WordPress`, `Frontend & JS`, `HTML & CSS`). Skill Timeline pairs one active milestone spotlight with clickable 2023-to-present grid nodes and arrow buttons.

## Phase 0 — Bootstrap Closure (`G0.1`–`G0.9`) ✅ Done

1. ✅ Owner approved `ADR-0002`; all Next.js deps installed; `@react-three/fiber` / `@react-three/drei` added for benchmark then removed post-benchmark.
2. ✅ All `<!-- bootstrap: ... -->` placeholders filled in `AGENTS.md`; PR templates, `.editorconfig`, `.gitignore`, `readiness.md` all updated.
3. ✅ `.ai/bin/check` exits `0`; `AGENTS.md` enters Phase 1.

**Done when:** Owner signs off on dependencies and `ADR-0002`, `AGENTS.md` enters Phase 1, and `.ai/bin/check` exits `0`.

> **Gate closed.** G0 report: [`docs/reports/2026-11-28-gate-G0.md`](../reports/2026-11-28-gate-G0.md)

## Phase 1 — Foundation & 3D Bundle Benchmark (`G1`) ✅ Done

1. ✅ Configured `next.config.ts` (`output: 'export'`, `images: { unoptimized: true }`, `typedRoutes: true`), `tsconfig.json` (`strict: true`), ESLint (`complexity: 10`, `typescript-eslint`, `react-hooks`, `jsx-a11y`, `eslint-plugin-boundaries` v7), Prettier (`prettier-plugin-tailwindcss`), Vitest, and `.prettierignore`. TypeScript downgraded to `^5.9.3` (required by `typescript-eslint@8.74.0`). `@next/bundle-analyzer` wired.
2. ✅ Surfaces recorded in `docs/architecture/surfaces.md`: Public Static Pages, Printable Credential Sheets (`@media print`), Cloudflare Mail Relay `POST /api/contact`.
3. ✅ Shared frosted primitives implemented in `src/shared/ui/`: `BaseButton`, `EmblemMark`, `GlassPanel`, `GlassPill`, `IdentityBar`, `SectionFrame`, `SiteFooter`, `SiteIcon`, `SocialLink`, `StageSlot`. Root canvas host implemented: `src/shared/stage/stage-canvas.tsx`, `stage-store.ts`. App shell created: `src/app/layout.tsx`, `providers.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, all page stubs (`/`, `/projects`, `/articles`, `/about`, `/contact`, `/resume`, `/bio`). Domain modules scaffolded: `showcase`, `timeline`, `writing`, `profile`, `inquiry` (Zod schemas + data functions). `src/env.ts` Zod-validated env. Arch + unit tests: `tests/arch/conventions.test.ts`, `tests/unit/shared-ui.test.tsx`.
4. ✅ **Benchmark complete — vanilla Three.js locked.** Vanilla Three.js: 10 chunks, 411 KB gz. R3F: 10 chunks, 512 KB gz (~101 KB heavier). `@react-three/fiber` and `@react-three/drei` removed from `package.json`. `stage-canvas-r3f.tsx` deleted.
5. ✅ **G1.9** — `deploy.yml` and `netlify.toml` updated to `pnpm build` / `out`; `public/_redirects` SPA fallback removed.
6. ✅ **G1.10** — Architecture, modularity, dependencies, and operations audits ran at `d6c368b` with 0 Critical and 0 High findings.
7. ✅ **G0.2** — `stack-vue.md` and `.ai/rules/vue.md` (plus generated copies) removed; `AGENTS.md` narrowed to Next.js 16 · React 19.

**Done when:** Lighter 3D implementation is locked by analyzer measurement ✅, `eslint`, `tsc --noEmit`, `prettier --check`, and `.ai/bin/check` pass green ✅, and all `G1` foundation criteria close ✅.

> **Gate closed.** G1 report: [`docs/reports/2026-11-28-gate-G1.md`](../reports/2026-11-28-gate-G1.md)

## Phase 2 — Spec-Driven Capability Build (`G2`) ✅ Done

1. ✅ Owner moved specs `0001`, `0002`, and `0003` to `Approved`.
2. ✅ Wrote `design.md` and ordered `tasks.md` per spec.
3. ✅ Wrote failing acceptance tests first (`[NNNN.Rn]` in Vitest / `@NNNN.Rn` in Playwright), implemented clean module code across `profile`, `showcase`, `timeline`, `writing`, `inquiry`, and `src/app/`, and verified all unit (`25`) and E2E (`7`) tests pass.
4. ✅ Ran scoped `spec-conformance` audit (`docs/audit/spec-conformance.md`), marked `0001`–`0003` `Implemented`, and verified `.ai/bin/check` 100% traceability.
5. ✅ Ran all Gate G2 audits (`bugs`, `consistency`, `frontend`, `test-coverage`, `architecture-conformance`, `modularity`) with 0 Critical/High findings.

**Done when:** `0001`–`0003` reach `Implemented` with full test traceability and green builds (`next build` -> `./out`) ✅.

> **Gate closed.** G2 report: [`docs/reports/2026-11-28-gate-G2.md`](../reports/2026-11-28-gate-G2.md)

## Phase 3 — Harden (`G3`) ✅ Done

1. ✅ Remediated open Medium/Low findings (`MD1`, `K1`, `TC1`, `TC2`, `OP1`, `OP3`, `L1`–`L3`, `S2`, `DEP3`) in commit `8d8a62c`.
2. ✅ Ran all G3 living audits (`security`, `performance`, `simplification`, `dead-code-and-weight`, `naming`, `complexity-and-size`, `documentation-drift`, plus `bugs` and `operations` re-runs) with `0` Critical/High findings; `G3.9` owner-waived and `DC1`/`DC2`/`S1`/`S2`/`M1`/`L1`/`TC3` accepted in backlog.

> **Gate closed.** G3 report: [`docs/reports/2026-11-28-gate-G3.md`](../reports/2026-11-28-gate-G3.md)

## Phase 4 — Release (`G4`) ✅ Done

1. ✅ Executed `phase-gate` (`G4`) across `0001-interactive-stage-and-hero`, `0002-interactive-showcase-and-timeline`, and `0003-profile-contact-and-credentials` (all `Implemented`).
2. ✅ Verified production configuration (`output: 'export'`, Cloudflare Pages `RESEND_API_KEY`/`TO_EMAIL`/`FROM_EMAIL`, `public/_headers`), rollback readiness (`G4.4`), and release notes (`G4.3`).
3. ✅ Merged `nextjs-rethink` -> `main`, tagged `v2.0.0`, updated `AGENTS.md` to **Phase 4 — Released**, and pushed release to origin.

**Done when:** Cloudflare Pages serves the audited release from `main`, the release commit is tagged, and `G4.1`–`G4.6` close ✅.

> **Gate closed.** G4 report: [`docs/reports/2026-11-28-gate-G4.md`](../reports/2026-11-28-gate-G4.md)

## Risk and rollback

- **R3F vs Three.js runtime bundle surprises:** Resolved by empirical bundle benchmark (`three` retained, ~101 KB gz lighter).
- **Next.js static export + `next/image`:** `images: { unoptimized: true }` configured in `next.config.ts` alongside `output: 'export'`.
- **Cloudflare Pages + `/api/contact`:** Root `functions/api/contact.js` handles `POST /api/contact` via Cloudflare runtime `context.env.RESEND_API_KEY`; non-object/null JSON bodies guarded (`400`).
- **Rollback (`G4.4`):** Because there is no database, queue, or schema migration (`ADR-0002`), rollback is instant and stateless:
  1. **Cloudflare Pages dashboard (zero rebuild delay):** Select the prior `main` deployment in Cloudflare Pages **Deployments** and click **Rollback to this deployment** (reverts both static `./out` and `functions/api/contact.js` atomically).
  2. **Git rollback (`main`):** Run `git revert -m 1 <release-merge-commit>` on `main` and push; Cloudflare Pages rebuilds the previous revision cleanly with `0` data migrations to reverse.
  3. **Cache invalidation note:** Static assets under `/_next/static/*` are content-hashed per build and immutable (`public/_headers`), so rolled-back HTML references the prior hashed chunks immediately without stale JS conflicts.

## Out of scope

- Multi-user accounts, authentication, CMS admin panel, or relational DB migrations.
- Multi-theme toggle (pure `#000000` UI only, aside from `@media print` A4 light output).
- Heavy nested drawers, command palettes, or multi-action hover overlays on cards.
