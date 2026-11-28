# Modularity Report (G2 Re-Run): Phase 2 Wiring Respects All Module Seams

| | |
| --- | --- |
| **Taken** | 2026-11-28 |
| **Branch** | `nextjs-rethink` |
| **Commit** | `d6c92a6` — *feat: implement specs 0001-0003 for Phase 2 build* |
| **Scope** | All 5 modules (`src/modules/{inquiry,profile,showcase,timeline,writing}/`), `src/shared/`, `src/app/`, `src/env.ts`, `functions/api/contact.js`, `eslint.config.mjs`, `knip.json`, and `tests/`. Excluded: intra-module layering (`docs/audit/architecture.md`). |
| **Method** | Full sweep of `@/` imports (`rg -n "from '@/" src/ tests/`), ESLint `boundaries/dependencies` check (`pnpm lint`), `pnpm knip` check, and `git log --name-only` across Phase 1 and Phase 2 commits (`d6c368b`, `d189688`, `d6c92a6`). |
| **Verification** | Zero Critical or High findings; verified `src/app/` imports all 5 modules exclusively through `index.ts` barrels and zero cross-module edges exist at `d6c92a6`. |
| **Prompt** | `.ai/prompts/audits/modularity.md` |
| **Supersedes** | [`2026-11-28-modularity.md`](2026-11-28-modularity.md) |
| **Working tree** | Clean at `d6c92a6` |
| **Status** | Inventory only. Nothing moved, nothing edited. |

All Phase 2 UI components (`FocusSelector`, `AboutView`, `ResumeSheet`, `BiodataSheet`, `ProjectCard`, `ShowcaseGallery`, `SkillTimeline`, `ArticleCard`, `ContactForm`) wired cleanly into `src/app/` while preserving **0 cross-module imports**, **0 upward edges from `src/shared/`**, and **100% barrel imports from `src/app/`**. `MD2` (unused Phase 1 module files and contact validation divergence) is now **closed** (`pnpm knip` reports 0 unused files); only `MD1` (`boundaries/entry-point` rule in `eslint.config.mjs`) remains open at Medium for Phase 3.

Severity — default scale in `.ai/prompts/audits/modularity.md` and `docs/conventions/auditing.md`.

## Summary

| # | Finding | Severity | Location |
| --- | --- | --- | --- |
| 1 | `MD1`: ESLint enforces `boundaries/dependencies` but still lacks `boundaries/entry-point` for `index.ts` barrels | Medium | `eslint.config.mjs:28-88` |

## Updated Dependency Matrix (`d6c92a6`)

| From \ To | `app` | `showcase` | `timeline` | `profile` | `writing` | `inquiry` | `shared` | `assets` | `env` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `app` | 1 (`HomeStageChoreography`) | 2 (`page`, `projects`, `resume`) | 1 (`page`) | 4 (`page`, `about`, `resume`, `bio`) | 2 (`page`, `articles`) | 1 (`contact`) | 12 | 0 | 1 |
| `showcase` | 0 | — | 0 | 0 | 0 | 0 | 2 (`urls`, `ui`, `gsap`) | 8 | 0 |
| `timeline` | 0 | 0 | — | 0 | 0 | 0 | 1 (`ui`) | 10 | 0 |
| `profile` | 0 | 0 | 0 | — | 0 | 0 | 2 (`urls`, `ui`, `stage`) | 3 | 0 |
| `writing` | 0 | 0 | 0 | 0 | — | 0 | 2 (`urls`, `ui`) | 2 | 0 |
| `inquiry` | 0 | 0 | 0 | 0 | 0 | — | 2 (`http`, `ui`) | 0 | 0 |
| `shared` | 0 | 0 | 0 | 0 | 0 | 0 | — | 1 (`icons.json`) | 0 |

```mermaid
flowchart TD
    app["src/app/"] --> showcase["src/modules/showcase"]
    app --> timeline["src/modules/timeline"]
    app --> profile["src/modules/profile"]
    app --> writing["src/modules/writing"]
    app --> inquiry["src/modules/inquiry"]
    app --> shared["src/shared/"]
    app --> env["src/env.ts"]
    showcase --> shared
    timeline --> shared
    profile --> shared
    writing --> shared
    inquiry --> shared
```

## Metrics (`d6c92a6`)

| Module | Ca (afferent) | Ce (efferent) | Instability I = Ce / (Ca + Ce) | Tables owned |
| --- | ---: | ---: | ---: | ---: |
| `showcase` | 1 (`app`) | 1 (`shared`) | 0.50 | 0 |
| `timeline` | 1 (`app`) | 1 (`shared`) | 0.50 | 0 |
| `profile` | 1 (`app`) | 1 (`shared`) | 0.50 | 0 |
| `writing` | 1 (`app`) | 1 (`shared`) | 0.50 | 0 |
| `inquiry` | 1 (`app`) | 1 (`shared`) | 0.50 | 0 |
| `shared` | 6 (`app` + 5 modules) | 0 | 0.00 | 0 |

## Co-change

Phase 2 commit `d6c92a6` added UI components across all 5 modules in one spec-build pass; no hidden cross-module coupling was introduced (`ResumeSheet` receives projects from `src/app/resume/page.tsx` rather than importing `@/modules/showcase`).

## 1. MD1: Missing Barrel Entry-Point Enforcement in ESLint Boundaries

- **Location:** `eslint.config.mjs:28-88`
- **Prior:** `docs/reports/2026-11-28-modularity.md` (`MD1`)
- **Evidence:** All Phase 2 `src/app/` imports use module `index.ts` barrels (`@/modules/profile`, `@/modules/showcase`, `@/modules/timeline`, `@/modules/writing`, `@/modules/inquiry`), but `eslint.config.mjs` still configures only `boundaries/dependencies` without `boundaries/entry-point`.
- **Impact:** Deep imports from `src/app/` into `src/modules/<name>/*` would pass `pnpm lint` unless checked manually.
- **Fix:** Configure `boundaries/entry-point` in `eslint.config.mjs` during Phase 3 hardening (`TC2`).

## Not checked

- `server-only` boundary: not applicable under static export (`ADR-0001`).
