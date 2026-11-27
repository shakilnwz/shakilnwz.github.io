# Readiness Audit

Living record of the project's progress against the gates in
[`lifecycle.md`](../conventions/lifecycle.md), kept current: when a criterion closes, its row
changes rather than a note being appended. The criteria themselves are defined there; this page
only tracks them. Paths are relative to the project root.

**Opened:** 2026-11-28 (branch `nextjs-rethink` off commit `9640818`)
**Last verified:** `2026-11-28` ([G0 gate report](../reports/2026-11-28-gate-G0.md))

## What "met" means here

A criterion is **met** when its condition can be shown at HEAD — a file, a passing check, a fresh
report — and the row's evidence column points at it. A criterion is **waived** only by the project
owner, with the reason on the row. Excluded from every verdict: work belonging to a later gate,
however far along it is.

Status — ✅ Met · ⚠️ Waived (reason on row) · ❌ Not met.

## Status

**8 met · 0 waived · 32 not met.** Current phase: **1 — Foundation** (`G0` closed with Phase 1 transition note on Vue cleanup & npm scripts).

| Gate | Met | Waived | Not met |
| --- | ---: | ---: | ---: |
| G0 Bootstrap | 8 | 0 | 1 |
| G1 Foundation | 0 | 0 | 10 |
| G2 Build | 0 | 0 | 6 |
| G3 Harden | 0 | 0 | 9 |
| G4 Release | 0 | 0 | 6 |

### G0 — Bootstrap

| ID | Criterion | Status | Evidence / blocking reason |
| --- | --- | --- | --- |
| G0.1 | Rules installed; placeholders filled; agents configured | ✅ Met | All `<!-- bootstrap: ... -->` markers cleared; `.ai/bin/check` green at HEAD; `.ai/agents` lists `claude`, `antigravity` |
| G0.2 | ADR-0001: stack per app; Stacks table filled; unused profiles removed | ❌ Not met | `ADR-0001` accepted & `AGENTS.md` filled; `stack-vue.md` / `.ai/rules/vue.md` stay active until legacy `.vue` files are replaced in Phase 1 |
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
| G1.1 | Surfaces declared; `docs/architecture/surfaces.md` filled | ❌ Not met | `surfaces.md` drafted; Next.js route groups & arch tests pending Phase 1 |
| G1.2 | Modules exist; graph enforced by tooling | ❌ Not met | Pending Phase 1 `src/modules/` + ESLint boundary rules |
| G1.3 | Arch tests enforce mechanical conventions | ❌ Not met | Pending Phase 1 |
| G1.4 | Authentication and authorization specified, Implemented, deny by default | ❌ Not met | Pending Phase 1 evaluation (public static app + public inquiry relay) |
| G1.5 | Logging, error tracking, queue tiers, failed-job sink | ❌ Not met | Pending Phase 1 |
| G1.6 | Config stops the start when missing; locks atomic | ❌ Not met | Pending Phase 1 `src/env.ts` Zod validation |
| G1.7 | Test database isolated and guarded | ❌ Not met | No database in architecture (`ADR-0002`); pending Phase 1/G1 owner review or note |
| G1.8 | Frontend shell | ❌ Not met | Pending Phase 1 Next.js shell + 3D bundle comparison |
| G1.9 | Deploy to staging migrates the right database | ❌ Not met | No database (`ADR-0002`); Cloudflare static `./out` verify pending |
| G1.10 | Architecture, modularity, dependencies, operations audits clean of Critical/High | ❌ Not met | Pending Phase 1 |

### G2 — Build

| ID | Criterion | Status | Evidence / blocking reason |
| --- | --- | --- | --- |
| G2.1 | Every in-scope capability's spec Implemented | ❌ Not met | `0001`–`0003` Approved; implementation scheduled Phase 2 |
| G2.2 | Every requirement traced to a passing test | ❌ Not met | Pending Phase 2 |
| G2.3 | Spec conformance: no High divergence or overreach | ❌ Not met | Pending Phase 2 |
| G2.4 | Every plan Done or out of scope | ❌ Not met | [`docs/plans/nextjs-rethink.md`](../plans/nextjs-rethink.md) Unbuilt |
| G2.5 | Workflow document per money or state flow | ❌ Not met | Pending Phase 2 |
| G2.6 | Build-phase audits: no Critical; High planned | ❌ Not met | Pending Phase 2 |

### G3 — Harden

| ID | Criterion | Status | Evidence / blocking reason |
| --- | --- | --- | --- |
| G3.1 | Security: no open Critical/High | ❌ Not met | — |
| G3.2 | Bugs: no open Critical/High | ❌ Not met | — |
| G3.3 | Performance: no High; money paths indexed; spec budgets met | ❌ Not met | — |
| G3.4 | Simplification, dead code, complexity: fixed or backlogged | ❌ Not met | — |
| G3.5 | Naming and consistency: no High; Medium fixed or backlogged | ❌ Not met | — |
| G3.6 | Modularity: no cycle, undeclared seam or level breach | ❌ Not met | — |
| G3.7 | Documentation drift: no open High | ❌ Not met | — |
| G3.8 | Frontend: no open High on a11y, i18n, console | ❌ Not met | — |
| G3.9 | Backups restored once; monitoring; runbook | ❌ Not met | — |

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

None. Remaining `G0.2` cleanup (retiring `stack-vue.md` and `.ai/rules/vue.md`) closes immediately as Phase 1 removes legacy Vue code.

## Backlog

| Item | Area | Note |
| --- | --- | --- |
