# Readiness Audit

Living record of the project's progress against the gates in
[`lifecycle.md`](../conventions/lifecycle.md), kept current: when a criterion closes, its row
changes rather than a note being appended. The criteria themselves are defined there; this page
only tracks them. Paths are relative to the project root.

**Opened:** 2026-11-28 (branch `nextjs-rethink` off commit `9640818`)
**Last verified:** `2026-11-28` ([G3 gate report](../reports/2026-11-28-gate-G3.md) at `8d8a62c`)

## What "met" means here

A criterion is **met** when its condition can be shown at HEAD — a file, a passing check, a fresh
report — and the row's evidence column points at it. A criterion is **waived** only by the project
owner, with the reason on the row. Excluded from every verdict: work belonging to a later gate,
however far along it is.

Status — ✅ Met · ⚠️ Waived (reason on row) · ❌ Not met.

## Status

**28 met · 6 waived · 6 not met.** Current phase: **4 — Release** (Gate G3 closed on `8d8a62c`; Phase 4 release criteria open).

| Gate | Met | Waived | Not met |
| --- | ---: | ---: | ---: |
| G0 Bootstrap | 9 | 0 | 0 |
| G1 Foundation | 7 | 3 | 0 |
| G2 Build | 4 | 2 | 0 |
| G3 Harden | 8 | 1 | 0 |
| G4 Release | 0 | 0 | 6 |

### G0 — Bootstrap

| ID | Criterion | Status | Evidence / blocking reason |
| --- | --- | --- | --- |
| G0.1 | Rules installed; placeholders filled; agents configured | ✅ Met | All `<!-- bootstrap: ... -->` markers cleared; `.ai/bin/check` green at HEAD; `.ai/agents` lists `claude`, `antigravity` |
| G0.2 | ADR-0001: stack per app; Stacks table filled; unused profiles removed | ✅ Met | `stack-vue.md` and `.ai/rules/vue.md` deleted; generated copies removed by `.ai/bin/sync-rules`; `AGENTS.md` Stacks table updated to Next.js 16 · React 19 only |
| G0.3 | ADR-0002: shape, modules, modularity level | ✅ Met | [`ADR-0002`](../adr/0002-project-shape-and-modules.md) accepted (Single app, Level 1 modularity) |
| G0.4 | Context page: people, external systems, capabilities | ✅ Met | [`docs/architecture/context.md`](../architecture/context.md) |
| G0.5 | Glossary | ✅ Met | [`docs/reference/glossary.md`](../reference/glossary.md) |
| G0.6 | Project hygiene | ✅ Met | `.gitignore`, `.editorconfig`, `.env.example` created; `git log -- '.env*'` verified zero secrets (`49cca39` only held public `VITE_API_URL`) |
| G0.7 | One-command local boot, documented | ✅ Met | `pnpm dev` documented in `AGENTS.md` |
| G0.8 | CI: lint, format, types, test, build per app, and `.ai/bin/check` | ✅ Met | `.github/workflows/ci.yml` defines `.ai/bin/check`, `lint`, `format:check`, `typecheck`, `test`, `build` (wired to Node scripts in Phase 1) |
| G0.9 | Pull-request templates point at conventions and specs | ✅ Met | `.github/PULL_REQUEST_TEMPLATE/{default,feature,bugfix,hotfix}.md` present |

### G1 — Foundation

| ID | Criterion | Status | Evidence / blocking reason |
| --- | --- | --- | --- |
| G1.1 | Surfaces declared; `docs/architecture/surfaces.md` filled | ✅ Met | `surfaces.md` updated: Public Static Pages, Printable Credential Sheets, Cloudflare Mail Relay `POST /api/contact`; `src/app/` routing declared |
| G1.2 | Modules exist; graph enforced by tooling | ✅ Met | `src/modules/{showcase,timeline,writing,profile,inquiry}/` created with Zod schemas + data functions; `eslint-plugin-boundaries` v7 `boundaries/dependencies` rule active in CI |
| G1.3 | Arch tests enforce mechanical conventions | ✅ Met | `tests/arch/conventions.test.ts` passes (no `.vue` files, no em-dashes/prohibited phrases, URL sanitization); ESLint `complexity ≤ 10`, `react-hooks`, `boundaries/files` enforced in CI |
| G1.4 | Authentication and authorization specified, Implemented, deny by default | ⚠️ Waived | Public static portfolio + public inquiry relay — no authenticated surfaces exist. Waived by owner per ADR-0001/ADR-0002 |
| G1.5 | Logging, error tracking, queue tiers, failed-job sink | ⚠️ Waived | Static site with no server-side workers or queues — not applicable. Waived by owner per ADR-0002 |
| G1.6 | Config stops the start when missing; locks atomic | ✅ Met | `src/env.ts` Zod validation throws `Error` on missing/invalid env at module load time; build fails loudly |
| G1.7 | Test database isolated and guarded | ⚠️ Waived | No database in architecture per ADR-0002; all portfolio content is static typed data |
| G1.8 | Frontend shell | ✅ Met | `IdentityBar`, `SiteFooter`, `StageCanvas`, `BaseButton`, `GlassPanel`, `GlassPill`, `SectionFrame`, `EmblemMark`; root `layout.tsx`; `typedRoutes: true`; all page stubs render |
| G1.9 | Deploy to staging migrates the right database | ✅ Met | `netlify.toml` updated: `pnpm build` / `out`; `deploy.yml` updated; `public/_redirects` SPA fallback removed. Cloudflare Pages auto-deploys from `main` |
| G1.10 | Architecture, modularity, dependencies, operations audits clean of Critical/High | ✅ Met | All 4 audits run at `d6c368b` with 0 Critical and 0 High: [`architecture.md`](architecture.md), [`2026-11-28-modularity.md`](../reports/2026-11-28-modularity.md), [`2026-11-28-dependencies.md`](../reports/2026-11-28-dependencies.md), [`2026-11-28-operations.md`](../reports/2026-11-28-operations.md) |

### G2 — Build

| ID | Criterion | Status | Evidence / blocking reason |
| --- | --- | --- | --- |
| G2.1 | Every in-scope capability's spec Implemented | ✅ Met | Specs `0001`, `0002`, and `0003` marked `Implemented` |
| G2.2 | Every requirement traced to a passing test | ✅ Met | All 23 requirements (`0001.R1`–`R10`, `0002.R1`–`R6`, `0003.R1`–`R7`) pass in Vitest (`25`) and Playwright (`7`), verified by `./.ai/bin/check` |
| G2.3 | Spec conformance: no High divergence or overreach | ✅ Met | [`docs/audit/spec-conformance.md`](spec-conformance.md) clean (0 open findings) |
| G2.4 | Every plan Done or out of scope | ⚠️ Waived | [`docs/plans/nextjs-rethink.md`](../plans/nextjs-rethink.md) spans Phases 0–4: Phases 1–2 done; Phases 3–4 run in Phase 3–4 (accepted for G2 by owner) |
| G2.5 | Workflow document per money or state flow | ⚠️ Waived | Static portfolio has no money movement or multi-step entity lifecycle state machines (`ADR-0001`, `ADR-0002`); waived by owner |
| G2.6 | Build-phase audits: no Critical; High planned | ✅ Met | Fresh at `d6c92a6` with 0 Critical and 0 High: [`bugs.md`](bugs.md), [`2026-11-28-consistency.md`](../reports/2026-11-28-consistency.md), [`2026-11-28-frontend.md`](../reports/2026-11-28-frontend.md), [`2026-11-28-test-coverage.md`](../reports/2026-11-28-test-coverage.md), [`architecture.md`](architecture.md), [`2026-11-28-modularity-g2.md`](../reports/2026-11-28-modularity-g2.md) (`database-schema` N/A per `ADR-0002`) |

### G3 — Harden

| ID | Criterion | Status | Evidence / blocking reason |
| --- | --- | --- | --- |
| G3.1 | Security: no open Critical/High | ✅ Met | [`docs/audit/security.md`](security.md) at `8d8a62c`: 0 Critical, 0 High (`M1`, `L1` backlogged) |
| G3.2 | Bugs: no open Critical/High | ✅ Met | [`docs/audit/bugs.md`](bugs.md) at `8d8a62c`: 0 open (`L1`–`L3` fixed and tested) |
| G3.3 | Performance: no High; money paths indexed; spec budgets met | ✅ Met | [`2026-11-28-performance.md`](../reports/2026-11-28-performance.md) at `8d8a62c`: 0 High; static export `3.5 MB`, Three.js code-split |
| G3.4 | Simplification, dead code, complexity: fixed or backlogged | ✅ Met | [`2026-11-28-simplification.md`](../reports/2026-11-28-simplification.md), [`2026-11-28-dead-code-and-weight.md`](../reports/2026-11-28-dead-code-and-weight.md), [`2026-11-28-complexity-and-size.md`](../reports/2026-11-28-complexity-and-size.md): 0 CC > 10; open Low items backlogged below |
| G3.5 | Naming and consistency: no High; Medium fixed or backlogged | ✅ Met | [`2026-11-28-naming.md`](../reports/2026-11-28-naming.md) & [`2026-11-28-consistency.md`](../reports/2026-11-28-consistency.md): 0 High; `K1` fixed (`roving-index.ts`) |
| G3.6 | Modularity: no cycle, undeclared seam or level breach | ✅ Met | [`2026-11-28-modularity-g2.md`](../reports/2026-11-28-modularity-g2.md) + `eslint.config.mjs` `internalPath: 'index.ts'` at `8d8a62c` |
| G3.7 | Documentation drift: no open High | ✅ Met | [`2026-11-28-documentation-drift.md`](../reports/2026-11-28-documentation-drift.md) at `8d8a62c`: 0 High (`README.md` aligned) |
| G3.8 | Frontend: no open High on a11y, i18n, console | ✅ Met | [`2026-11-28-frontend.md`](../reports/2026-11-28-frontend.md) + Playwright `7/7` clean at `8d8a62c` |
| G3.9 | Backups restored once; monitoring; runbook | ⚠️ Waived | [`2026-11-28-operations-g3.md`](../reports/2026-11-28-operations-g3.md) at `8d8a62c`: 0 High; static Git-backed site has no database, queue, or scheduler (`ADR-0002`); deploy rollback covered by `G4.4`. Waived by owner |

### G4 — Release

| ID | Criterion | Status | Evidence / blocking reason |
| --- | --- | --- | --- |
| G4.1 | Phase-gate audit at the release commit; audits fresh | ❌ Not met | — |
| G4.2 | Zero open Critical/High; rest fixed or accepted | ❌ Not met | — |
| G4.3 | Every released spec Implemented; release notes list them | ❌ Not met | — |
| G4.4 | Rollback planned and tested | ❌ Not met | — |
| G4.5 | Production configuration verified | ❌ Not met | — |
| G4.6 | Tagged; phase line reads Released; docs match release | ❌ Not met | — |

## Blocked criteria

None. Gates `G0`–`G3` are closed; **Phase 4 — Release** is now active.

## Backlog

| Item | Area | Note |
| --- | --- | --- |
| `DC1` (`10.17 MB` unused `src/assets/` binaries) | Dead code & weight | Retained on `nextjs-rethink` until owner confirms deleting legacy Vue image/style backups |
| `DC2` (`knip` unused internal/schema exports) | Dead code & weight | Low noise; does not enter `out/` |
| `S1` / `S2` (`stage-hooks.ts`, `StageCanvasThree` effect split) | Simplification / Complexity | Low maintainability refactor; deferred to post-release maintenance unless touched |
| `TC3` (`@axe-core/playwright` contrast automation) | Test coverage | Keyboard/ARIA/console verified in Playwright; axe-core package not added |
