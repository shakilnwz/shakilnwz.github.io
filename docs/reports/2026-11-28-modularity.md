# Modularity Report: Level 1 Structure Holds; Barrel Entry-Point Rule Missing

| | |
| --- | --- |
| **Taken** | 2026-11-28 |
| **Branch** | `nextjs-rethink` |
| **Commit** | `d6c368b` — *feat: Phase 1 foundation complete — Next.js App Router migration* |
| **Scope** | All 5 modules (`src/modules/{inquiry,profile,showcase,timeline,writing}/`), `src/shared/`, `src/app/`, `src/env.ts`, `functions/api/contact.js`, `eslint.config.mjs`, `knip.json`, and `tests/`. Excluded: internal layering within a module (`docs/audit/architecture.md`). |
| **Method** | Full read of all barrel files (`index.ts`), `schemas.ts`, `data.ts`, `transport.ts`, `src/shared/`, `src/app/`, and `eslint.config.mjs`; `rg -n "from '@/" src/ tests/` sweep for explicit cross-module edges; `git log --since="6 months ago" --name-only` co-change inspection; `pnpm knip` dead/unused check; `pnpm lint` (`boundaries/dependencies`). |
| **Verification** | No Critical or High findings identified. `MD1` (`eslint.config.mjs`) and `MD2` (`knip` unused modules + `functions/api/contact.js` edge) were verified directly against source files and `rg` output at `d6c368b`. |
| **Prompt** | `.ai/prompts/audits/modularity.md` |
| **Supersedes** | none |
| **Working tree** | Clean at `d6c368b` (`pnpm build` artifacts in gitignored `.next/` and `out/`) |
| **Status** | Inventory only. Nothing moved, nothing edited. |

The declared Level 1 code modularity ([`ADR-0002`](../adr/0002-project-shape-and-modules.md)) holds: the module graph is acyclic with zero cross-module imports, `src/shared/` sits cleanly at the bottom with zero upward dependencies, and `eslint-plugin-boundaries` v7 enforces module isolation in CI with zero Critical or High findings. Before Phase 2 wires `src/app/` pages to modules, add `boundaries/entry-point` rules in `eslint.config.mjs` so deep imports into `src/modules/<name>/*` (bypassing `index.ts`) are blocked mechanically.

Severity — default scale in `.ai/prompts/audits/modularity.md` and `docs/conventions/auditing.md`.

## Summary

| # | Finding | Severity | Location |
| --- | --- | --- | --- |
| 1 | `MD1`: ESLint enforces `boundaries/dependencies` but lacks `boundaries/entry-point` to restrict imports to `index.ts` barrels | Medium | `eslint.config.mjs:28-88` |
| 2 | `MD2`: Cross-boundary validation duplication between `inquiry` and `functions/api/contact.js` (and Phase 1 modules unused by `app/`) | Low | `functions/api/contact.js:13-35` |

## Inventory

| Module | Responsibility | Public Surface (`index.ts`) | Tables | Routes |
| --- | --- | --- | --- | --- |
| `showcase` | Shipped project records, schemas, and stack category classifier | `getProjects`, `classifyProjectCategory`, `PROJECT_CATEGORIES`, `Project*` types/schemas | None (`src/assets/projects.json`) | None (Phase 2 `/projects`, `/`) |
| `timeline` | Ordered chronological skill milestones | `getMilestones`, `MILESTONE_KEYS`, `Milestone*` types/schemas | None (`src/assets/journey.json`) | None (Phase 2 `/`) |
| `profile` | Focus tracks, résumé, and biodata datasets and schemas | `getFocusTracks`, `getResumeContent`, `getBiodataContent`, `splitHtmlLineBreaks`, `FocusTrack*`, `Resume*`, `Biodata*` | None (`src/assets/{resumeContent,biodataContent}.json`) | None (Phase 2 `/`, `/about`, `/resume`, `/bio`) |
| `writing` | Technical article metadata and schemas | `getArticles`, `Article`, `ArticleSchema` | None (`src/assets/articles.json`) | None (Phase 2 `/articles`, `/`) |
| `inquiry` | Contact inquiry Zod schemas and `/api/contact` JSON transport | `submitContactInquiry`, `ContactForm*`, `ContactResponse*` | None | Calls `/api/contact` (`functions/api/contact.js`) |
| `shared` (kernel) | Domain-agnostic glass UI primitives, stage WebGL store/renderer, HTTP/URL/GSAP libs | `src/shared/ui/index.ts`, `src/shared/stage/index.ts`, `src/shared/lib/*` | None | Navigation links in `IdentityBar` and `SiteFooter` |

## Dependency Matrix and Graph

All explicit `@/` imports collected via `rg -n "from '@/" src/ tests/`:

| From \ To | `app` | `showcase` | `timeline` | `profile` | `writing` | `inquiry` | `shared` | `assets` | `env` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `app` | 1 (`./providers` relative) | 0 | 0 | 0 | 0 | 0 | 12 | 0 | 1 |
| `showcase` | 0 | — | 0 | 0 | 0 | 0 | 1 (`urls`) | 1 | 0 |
| `timeline` | 0 | 0 | — | 0 | 0 | 0 | 0 | 1 | 0 |
| `profile` | 0 | 0 | 0 | — | 0 | 0 | 1 (`urls`) | 2 | 0 |
| `writing` | 0 | 0 | 0 | 0 | — | 0 | 1 (`urls`) | 1 | 0 |
| `inquiry` | 0 | 0 | 0 | 0 | 0 | — | 1 (`http`) | 0 | 0 |
| `shared` | 0 | 0 | 0 | 0 | 0 | 0 | — | 1 (`icons.json`) | 0 |

```mermaid
flowchart TD
    app["src/app/"] --> shared["src/shared/"]
    app --> env["src/env.ts"]
    showcase["src/modules/showcase"] --> shared
    profile["src/modules/profile"] --> shared
    writing["src/modules/writing"] --> shared
    inquiry["src/modules/inquiry"] --> shared
    showcase --> assets["src/assets/"]
    timeline["src/modules/timeline"] --> assets
    profile --> assets
    writing --> assets
    shared --> assets
```

### Invisible edges

- **HTTP contract (`/api/contact`):** `src/modules/inquiry/transport.ts:10` posts to the literal route `'/api/contact'` served by `functions/api/contact.js`, and `functions/api/contact.js:16-35` duplicates the `{ name, email, message }` validation rules declared in `src/modules/inquiry/schemas.ts:3-15` (with slightly looser thresholds: `name` non-empty vs `min(2)`, `message` non-empty vs `min(10)`).
- **Route string presets (`shared/stage` -> `app` routes):** `src/shared/stage/types.ts:63-190` keys `ROUTE_STAGE_PRESETS` by `app/` route strings (`/`, `/projects`, `/about`, `/articles`, `/contact`, `/resume`, `/bio`); `src/shared/ui/identity-bar.tsx:17-22` and `src/shared/ui/site-footer.tsx:27,43,49` reference those routes via Next.js `Route` typed links.
- **DOM IDs (`app/layout.tsx` / `app/providers.tsx` / `app/globals.css`):** `#smooth-wrapper` and `#smooth-content` couple layout markup, GSAP `ScrollSmoother`, and `@media print` reset CSS (all within `src/app/`).

## Metrics

| Module | Ca (afferent) | Ce (efferent) | Instability I = Ce / (Ca + Ce) | Tables owned |
| --- | ---: | ---: | ---: | ---: |
| `showcase` | 0 | 1 (`shared`) | 1.00 | 0 |
| `timeline` | 0 | 0 | 0.00 | 0 |
| `profile` | 0 | 1 (`shared`) | 1.00 | 0 |
| `writing` | 0 | 1 (`shared`) | 1.00 | 0 |
| `inquiry` | 0 | 1 (`shared`) | 1.00 | 0 |
| `shared` | 5 (`app` + 4 modules) | 0 | 0.00 | 0 |

Note: Counting `@/assets/` would add 1 efferent data edge to `showcase`, `timeline`, `profile`, `writing`, and `shared`; `I = 0.00` for `shared` reflects zero dependencies on any feature module or `src/app/`. No stable-dependencies breaches exist.

## Co-change

Over the last 6 months (`git log --since="6 months ago" --name-only`), only one commit (`d6c368b`) touches `src/modules/` — the initial Phase 1 migration commit that created all five modules and `src/shared/` together. No post-creation co-change signal exists yet.

## 1. MD1: Missing Barrel Entry-Point Enforcement in ESLint Boundaries

- **Location:** `eslint.config.mjs:28-88`
- **Evidence:** `eslint.config.mjs:46-87` configures `boundaries/dependencies` so `module` cannot import another `module`, `shared` cannot import `module` or `app`, and `app` can import `['app', 'module', 'shared', 'asset']`. However, `boundaries/entry-point` is not configured, and `boundaries/elements` (`eslint.config.mjs:29-38`) does not distinguish `index.ts` barrels from internal files (`data.ts`, `schemas.ts`, `transport.ts`, `stage-store.ts`). Currently `src/app/` imports no `@/modules/*` files yet, and tests only import `@/shared/ui` (`tests/unit/shared-ui.test.tsx:3`) and `@/shared/lib/urls` (`tests/arch/conventions.test.ts:4`).
- **Impact:** Once Phase 2 pages (`src/app/`) begin importing modules, a direct deep import such as `@/modules/showcase/data` or `@/shared/stage/stage-store` would bypass `index.ts` public surfaces without failing `pnpm lint`, violating [`ADR-0002`](../adr/0002-project-shape-and-modules.md) and [`stack-nextjs.md`](../conventions/stack-nextjs.md) (`lines 78-80`).
- **Fix:** Add `boundaries/entry-point` policy in `eslint.config.mjs` requiring `app` (and any future allowed cross-module consumers) to import `module` and `shared/ui` / `shared/stage` solely through `index.ts`.

## 2. MD2: Unused Phase 1 Module Surfaces and Unshared Inquiry Validation

- **Location:** `src/modules/inquiry/schemas.ts:3-15` and `functions/api/contact.js:13-35`
- **Evidence:** `pnpm knip` reports all 15 files across `src/modules/{inquiry,profile,showcase,timeline,writing}/` and `src/shared/lib/http.ts` as unused because Phase 1 `src/app/**/page.tsx` files are route shells (`next build` succeeds without importing modules). Separately, `functions/api/contact.js:16-35` checks only non-empty strings for `name` and `message`, whereas `ContactFormSchema` (`src/modules/inquiry/schemas.ts:3-15`) requires `name.min(2).max(120)` and `message.min(10).max(2000)`.
- **Impact:** Expected temporary state before Phase 2 capability implementation; however, direct `POST /api/contact` callers outside the UI can submit 1-character names or messages that the client schema forbids.
- **Fix:** Wire the five module surfaces in Phase 2 (`0001`–`0003`) and align `functions/api/contact.js` field length bounds with `ContactFormSchema` during `0003-profile-contact-and-credentials`.

## Not checked

- Module test isolation without peer modules (`Autonomy` check #9): no module-level Vitest suites exist yet under `tests/` in Phase 1 (scheduled for Phase 2 alongside capability specs `0001`–`0003`).
- `server-only` boundary enforcement: not applicable in Phase 1 because [`ADR-0001`](../adr/0001-nextjs-app-router-rethink.md) uses `output: 'export'` with no `src/modules/*/server/` directories.
