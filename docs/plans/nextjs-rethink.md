# Next.js Portfolio Rethink — Enforced Migration Plan

Complete architectural, visual, and interactive rethink of `shakilnwz.github.io` from Vue 3 SPA to Next.js App Router (TypeScript strict, Cloudflare Pages deploy), keeping pure `#000000` frosted glass, `#0E2F73` primary + `#7287FD` accent palette, whiter blurred pill surfaces, upgraded persistent 3D WebGL choreography, simple direct interactions, and minimal visible text. Executed under `docs/conventions/lifecycle.md`, `docs/conventions/specs.md`, `docs/conventions/stack-nextjs.md`, and `docs/conventions/stack-react.md`.

**Rests on:** [`ADR-0001`](../adr/0001-nextjs-app-router-rethink.md) · [`Architecture Context`](../architecture/context.md) · [`Readiness Audit`](../audit/readiness.md)

**Scope:** Full migration in branch `nextjs-rethink` (`package.json`, `AGENTS.md`, `next.config.ts`, `src/app/`, `src/modules/`, `src/shared/`, `tests/`, preserving `functions/api/contact.js` and `public/models/sn-logo.glb`) merged to `main` for Cloudflare Pages rollout when verified.

**Decisions taken:**
- Cloudflare Pages target (`output: 'export'` static bundle + `functions/api/contact.js` Resend relay); merge to `main` when final.
- Empirical 3D bundle gate: implement the full planned 3D experience behind `src/shared/stage/`, measure built gzipped JS output for vanilla `three` + custom code vs `@react-three/fiber` (`+ @react-three/drei`), and retain whichever is lighter.
- Simpler, direct interactions: no bloated drawers, nested modals, or command-palette chrome; direct links, clean pill filters, and click/arrow Skill Timeline stepping.
- Pure `#000000` dark theme only (`@media print` A4 light sheet strictly for Résumé and Bio-Data), portraits strictly restricted to About / Résumé / Bio-Data, no `"Developer Portfolio"`, em-dashes, or wide-spaced uppercase tracking.

**Status:** Unbuilt. Specs `0001`–`0003` are `Clarified` and ready for owner approval alongside `ADR-0002` and dependency sign-off.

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

## Phase 0 — Bootstrap Closure (`G0.1`–`G0.9`)

1. Owner approves `ADR-0002` (module/directory structure under `src/app/`, `src/modules/`, `src/shared/`), Next.js dependency installation (`next`, `react`, `react-dom`, `typescript`, `zod`, `@next/bundle-analyzer`, `@tailwindcss/postcss`, `vitest`, `@testing-library/react`, `@testing-library/user-event`, `@playwright/test`, `eslint`, `prettier`, `prettier-plugin-tailwindcss`, `knip`, plus `three` / `@react-three/fiber` / `gsap` for benchmark), and retirement of Vue-only artifacts on branch `nextjs-rethink`.
2. Fill every `<!-- bootstrap: ... -->` placeholder in `AGENTS.md` (`Stacks`, `App conventions`, `Architecture Overview`, `Common Commands`, `Local Endpoints`), align PR templates (`G0.9`), verify `.editorconfig` / `.gitignore` (`G0.6`), and update `docs/audit/readiness.md` (`G0.1`–`G0.9`).
3. Confirm `.ai/bin/check` passes cleanly with zero remaining `<!-- bootstrap: ... -->` placeholders when advancing `AGENTS.md` to Phase 1.

**Done when:** Owner signs off on dependencies and `ADR-0002`, `AGENTS.md` enters Phase 1, and `.ai/bin/check` exits `0`.

## Phase 1 — Foundation & 3D Bundle Benchmark (`G1`)

1. Configure `next.config.ts` (`output: 'export'`, `images: { unoptimized: true }`, `typedRoutes: true`), `tsconfig.json` (`strict: true`), ESLint boundaries (`complexity: 10`), Prettier, Vitest, Playwright, and `@next/bundle-analyzer`.
2. Record surfaces in `docs/architecture/surfaces.md` (Public Static Pages, Printable Credential Sheets, Cloudflare Mail Relay `POST /api/contact`).
3. Implement shared frosted pure-black primitives (`src/shared/ui/`), persistent morphing `IdentityBar`, and root `<Canvas>` host (`src/shared/stage/`).
4. Benchmark full planned 3D features (contour horizon + header morph + `sn-logo.glb` shader refraction + wireframe + surface particles + subtle hover parallax) with **vanilla `three` + GSAP** vs **`@react-three/fiber` + `@react-three/drei`** using `@next/bundle-analyzer`. Remove the heavier adapter cleanly.

**Done when:** Lighter 3D implementation is locked by analyzer measurement, `eslint`, `tsc --noEmit`, `prettier --check`, `knip`, and `.ai/bin/check` pass green, and `G1` foundation criteria close.

## Phase 2 — Spec-Driven Capability Build (`G2`)

1. Owner moves Clarified specs `0001`, `0002`, and `0003` to `Approved`.
2. Write `design.md` (where multi-module/contract applies) and ordered `tasks.md` per spec.
3. For every requirement `NNNN.Rn`: write failing test first (`[NNNN.Rn]` in Vitest / `@NNNN.Rn` in Playwright), implement clean module code, and verify tests pass.
4. Run `spec-conformance` audit per spec, close findings, mark specs `Implemented`, verify `.ai/bin/check` 100% traceability.

**Done when:** `0001`–`0003` reach `Implemented` with full test traceability and green builds (`next build` -> `./out`).

## Phase 3 & 4 — Harden, Merge to `main`, & Deploy (`G3`–`G4`)

1. Run G3 living audits (`security`, `bugs`, `performance`, `simplification`, `dead-code`, `naming`, `documentation-drift`, `frontend`), testing `functions/api/contact.js` integration locally via Wrangler/mock, print A4 sheets, `390px` mobile fit, and `WCAG 2.1 AA` keyboard flow.
2. Execute `phase-gate` (`G4`), retire obsolete Vue artifacts cleanly from `AGENTS.md`/`docs/` if finalized, merge `nextjs-rethink` -> `main`, and verify live Cloudflare Pages deployment.

**Done when:** Cloudflare Pages serves the audited release from `main` with `0` open Critical/High findings and `G4.1`–`G4.6` closed.

## Risk and rollback

- **R3F vs Three.js runtime bundle surprises:** Dual benchmarking behind `src/shared/stage/` guarantees data-driven selection before capability feature freeze.
- **Next.js static export + `next/image`:** Configure `images: { unoptimized: true }` for `output: 'export'` while retaining crisp `.webp` assets.
- **Cloudflare Pages + `/api/contact`:** Preserving root `functions/api/contact.js` alongside static `./out` deploy avoids rewriting working Resend mail logic; verify locally with Cloudflare Pages emulation before merge.
- **Rollback:** All work remains in `nextjs-rethink` until final verified merge to `main`.

## Out of scope

- Multi-user accounts, authentication, CMS admin panel, or relational DB migrations.
- Multi-theme toggle (pure `#000000` UI only, aside from `@media print` A4 light output).
- Heavy nested drawers, command palettes, or multi-action hover overlays on cards.
