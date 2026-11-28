# Dead Code and Weight Report: Zero Unused TS Files; 10.17 MB Legacy Assets Tracked

| | |
| --- | --- |
| **Taken** | 2026-11-28 |
| **Branch** | `nextjs-rethink` |
| **Commit** | `8d8a62c` — *fix: Phase 3 hardening — headers, guards, arch checks, and README alignment* |
| **Scope** | `src/`, `public/`, `functions/`, `scripts/`, `package.json`, `.github/`. Excluded: `node_modules/`, `.next/`, `out/`, `dist/`. |
| **Method** | Ran `pnpm knip` across TypeScript/TSX entry points (`src/app/**`, `scripts/*.mjs`), measured tracked binary sizes via `git ls-files -z \| xargs -0 du -b`, and cross-grepped every asset filename in `src/assets/` against `src/` and `scripts/`. |
| **Verification** | Every `certain` unused asset and file was re-grepped across `src/` and `scripts/` at `8d8a62c`. |
| **Prompt** | `.ai/prompts/audits/dead-code.md` |
| **Supersedes** | none |
| **Working tree** | Clean at `8d8a62c` |
| **Status** | Inventory only. Nothing deleted. |

All TypeScript modules (`src/app/`, `src/modules/`, `src/shared/`) are actively used (`0` unused source files in `pnpm knip`), and unused `SplitText` was removed from `src/shared/lib/gsap.ts` at `8d8a62c`. However, **10,174 KB (~10.17 MB)** of legacy Vue-era images, icons, and stylesheets remain tracked under `src/assets/` with zero references in Next.js code (`DC1`), alongside `36` unused barrel/module re-exports and `14` unused exported types (`DC2`).

Severity — default scale in `.ai/prompts/dead-code.md` and `docs/conventions/auditing.md`.

## Headline

| App | Certain deletions (LOC) | Certain unused binaries (KB) | Packages freed |
| --- | ---: | ---: | ---: |
| `.` | ~220 LOC (legacy CSS/JS in `src/assets/`) | 10,174 KB (`src/assets/images/`, `icons/`) | 0 runtime (3 `knip`-ignored devDeps) |

## Summary

| # | Finding | Severity | Location |
| --- | --- | --- | --- |
| 1 | `DC1`: 10.17 MB of unreferenced legacy portraits, icons, and Vue stylesheets remain under `src/assets/` | Low | `src/assets/images/` · `src/assets/icons/` · `src/assets/styles/` |
| 2 | `DC2`: 36 unused named exports and 14 unused exported types reported by `pnpm knip` | Low | `src/modules/*/index.ts` · `src/shared/stage/` · `src/shared/ui/index.ts` |

## 1. DC1: Unreferenced Legacy Binary & Style Assets (`10.17 MB`)

- **Certain (0 references in `src/` and `scripts/` at `8d8a62c`):**
  - `src/assets/images/avatar2.png` (`5,142,155` bytes)
  - `src/assets/images/avatar3.png` (`3,610,929` bytes)
  - `src/assets/images/avatar2.webp` (`719,602` bytes)
  - `src/assets/images/avatar3.webp` (`514,286` bytes)
  - `src/assets/images/bgvector.svg` (`132,739` bytes)
  - `src/assets/images/avatar.webp` (`28,136` bytes)
  - `src/assets/images/placeholder.webp`
  - `src/assets/images/ascii_avater.txt`
  - `src/assets/icons/hugeicons.js`, `src/assets/icons/logo_dark.svg`, `src/assets/icons/logo_light.svg`
  - `src/assets/styles/style.css` (plus `theme.css` imported only by unused `style.css`)
- **Impact:** Increases repository clone/archive size (`10.17 MB`); does **not** enter production `./out` because Next.js/Turbopack bundles only imported assets.
- **Fix:** Delete unused legacy binaries and `src/assets/styles/` once owner confirms they are no longer needed for archival reference (backlogged in `docs/audit/readiness.md` until owner approves asset deletion).

## 2. DC2: Unused Barrel Exports and Types (`pnpm knip`)

- **Certain (re-exported on barrels or internal helpers with no external caller outside tests/modules):**
  - `src/shared/stage/geometry.ts`: `lerp`, `smoothstep`, `sampleSurfacePoints` (internal helpers exported needlessly).
  - `src/shared/stage/types.ts`: `ROUTE_STAGE_PRESETS`, `StageCoords` (exported needlessly).
  - `src/modules/*/index.ts`: Zod schema objects (`BiodataContentSchema`, `ResumeContentSchema`, `ProjectSchema`, `MilestoneSchema`, `ArticleSchema`, `ContactFormSchema`) and helper types re-exported as public module contract surfaces.
- **Impact:** Keeps `pnpm knip` exiting `1` on unused exports (`DEP1`).
- **Fix:** Un-export internal helpers (`lerp`, `smoothstep`, `sampleSurfacePoints`, `ROUTE_STAGE_PRESETS`) or mark public module contracts intentionally if desired for Phase 4.

## Not checked

- `tests/` helpers beyond `pnpm knip` project entries.
