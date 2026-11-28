# Dependencies Report: Zero Vulnerabilities; Three Unused/CI Supply-Chain Notes

| | |
| --- | --- |
| **Taken** | 2026-11-28 |
| **Branch** | `nextjs-rethink` |
| **Commit** | `d6c368b` — *feat: Phase 1 foundation complete — Next.js App Router migration* (last lockfile & manifest change) |
| **Scope** | `package.json`, `pnpm-lock.yaml`, `node_modules/*/package.json` licenses, `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`, `netlify.toml`, `eslint.config.mjs`, `postcss.config.mjs`, `playwright.config.ts`. Excluded: transitive dependency source code; full license text audit beyond declared `package.json` `license` fields. |
| **Method** | Executed `pnpm audit`, `pnpm outdated`, `pnpm knip`, `node -v`, `pnpm -v`, and Node `package.json` license inspection; read `.github/workflows/*.yml`, `package.json`, `knip.json`, and `eslint.config.mjs`; grep sweep for devDependency references. |
| **Verification** | No Critical or High findings identified. Verified `pnpm audit` (0 advisories), `typescript@5.9.3` intentional pin (`docs/plans/nextjs-rethink.md:45`), and all `knip` devDependency hits directly against `package.json`, `postcss.config.mjs`, and `src/app/globals.css`. |
| **Prompt** | `.ai/prompts/audits/dependencies.md` |
| **Supersedes** | none |
| **Working tree** | Clean at `d6c368b` |
| **Status** | Inventory only. Nothing installed, upgraded, or removed. |

The dependency tree has **0 known security advisories** (`pnpm audit`), all runtime packages are current supported releases with compatible licenses (`MIT` and GSAP's standard no-charge license), and the lockfile (`pnpm-lock.yaml`) is committed and in sync at `d6c368b`. No Critical or High findings exist; three Low items cover `knip` dead-code/unused-devDependency noise in Phase 1, `typescript@5.9.3` held below `7.0.2` for ESLint peer compatibility, and `playwright.config.ts` hardcoding `/usr/bin/chromium`.

Severity — default scale in `.ai/prompts/audits/dependencies.md` and `docs/conventions/auditing.md`.

## Summary

| # | Finding | Severity | Location |
| --- | --- | --- | --- |
| 1 | `DEP1`: `pnpm knip` exits 1 (16 Phase 1 stub files, 23 exports, 4 types, 3 devDependencies flagged) | Low | `package.json:38,51,53` · `knip.json:1-13` |
| 2 | `DEP2`: `typescript` pinned at `5.9.3` (behind `7.0.2`) for `typescript-eslint@8.74.0` compatibility | Low | `package.json:52` |
| 3 | `DEP3`: `playwright.config.ts` hardcodes Linux system binary `/usr/bin/chromium` | Low | `playwright.config.ts:11` |

## Advisories

| Package | Installed | Fixed | Severity | Reachable | Upgrade size |
| --- | --- | --- | --- | --- | --- |
| — | — | — | None | — | — |

`pnpm audit` reported `No known vulnerabilities found` at `d6c368b`.

## Runtime, Package Manager, Licenses, and CI Actions

- **Node.js:** CI (`.github/workflows/ci.yml:26`, `.github/workflows/deploy.yml:27`) and `netlify.toml:7` target Node `24` (active LTS); local machine runs `v22.23.5` (Maintenance LTS).
- **Package manager:** `packageManager` is pinned to `pnpm@12.15.0` (`package.json:6`), matching local `pnpm -v` (`12.15.0`).
- **Runtime `dependencies` (`package.json:21-31`):**
  - `next@^16.4.6` (`16.4.6`, `MIT`) — current.
  - `react@^19.3.1` & `react-dom@^19.3.1` (`19.3.1`, `MIT`) — current.
  - `three@^0.187.0` (`0.187.0`, `MIT`) — current, imported in `src/shared/stage/`.
  - `gsap@^3.15.0` (`3.15.1`, `Standard 'no charge' license`) — current, imported in `src/shared/lib/gsap.ts`.
  - `zod@^4.6.7` (`4.6.7`, `MIT`) — current, imported in `src/env.ts` and `src/modules/*/schemas.ts`.
  - `@fontsource-variable/{inter,jetbrains-mono,space-grotesk}@^5.3.0` — imported in `src/app/layout.tsx:2-4`.
  - No dev-only packages sit in `dependencies`.
- **CI Actions (`.github/workflows/ci.yml:18,21,24` & `.github/workflows/deploy.yml:19,22,25`):**
  - `actions/checkout@v4`, `pnpm/action-setup@v4`, `actions/setup-node@v4` — all pinned to major tags (`@v4`), no `pull_request_target`, no secrets passed in CI.

## 1. DEP1: `pnpm knip` Fails on Phase 1 Stubs and Three DevDependencies

- **Location:** `package.json:38,51,53` and `knip.json:1-13`
- **Evidence:** `pnpm knip` exited `1` at `d6c368b`, reporting:
  - 16 unused files: all 15 files under `src/modules/{inquiry,profile,showcase,timeline,writing}/` plus `src/shared/lib/http.ts` (Phase 1 modules not yet imported by `src/app/`).
  - 3 unused devDependencies: `@testing-library/user-event` (`package.json:38`, awaiting Phase 2 interactive tests), `tailwindcss` (`package.json:51`, imported via `@import 'tailwindcss';` in `src/app/globals.css:1`, which `knip` does not trace), and `typescript-eslint` (`package.json:53`, resolved transitively by `eslint-config-next/typescript` rather than imported directly in `eslint.config.mjs`).
  - 23 unused exports and 4 unused exported types (primarily in `src/shared/stage/`, `src/shared/lib/gsap.ts`, `src/env.ts`, and `src/shared/ui/index.ts`), plus 6 `knip.json` configuration hints.
- **Impact:** Prevents adding `pnpm knip` as a green CI gate until Phase 2 consumes the module surfaces and `knip.json` ignores CSS-only `tailwindcss` / Phase-2 test helpers cleanly.
- **Fix:** Once Phase 2 wires `src/modules/*` into `src/app/`, prune unused `src/shared/` exports, remove redundant `typescript-eslint` if unneeded directly (or verify peer requirement), configure `knip.json` `ignoreDependencies: ["tailwindcss"]`, and add `pnpm knip` to `.github/workflows/ci.yml`.

## 2. DEP2: `typescript` Held at `5.9.3` Below Latest `7.0.2`

- **Location:** `package.json:52`
- **Evidence:** `pnpm outdated` reports `typescript (dev)` at `5.9.3` vs latest `7.0.2`. As recorded in `docs/plans/nextjs-rethink.md:45`, `typescript` was intentionally pinned to `^5.9.3` for compatibility with `typescript-eslint@8.74.0`.
- **Impact:** None currently; `5.9.x` is supported and `tsc --noEmit` passes.
- **Fix:** Upgrade `typescript` only when `eslint-config-next` and `typescript-eslint` declare support for newer TypeScript majors.

## 3. DEP3: Hardcoded Chromium Binary Path in Playwright Config

- **Location:** `playwright.config.ts:11`
- **Evidence:** `launchOptions.executablePath` is hardcoded to `'/usr/bin/chromium'`.
- **Impact:** Running `pnpm test:e2e` on a host or CI runner without `/usr/bin/chromium` (e.g., macOS or standard GitHub Actions runners using Playwright-managed browsers) fails to launch Chromium.
- **Fix:** Gate `executablePath` behind an environment variable or `fs.existsSync('/usr/bin/chromium')` check before Phase 2 E2E tests are added to CI.

## Not checked

- Transitive dependency source code beyond `pnpm audit` database checks.
- License fields of every transitive package in `node_modules/`.

## Appendix: Raw Command Output

### `pnpm audit`
```
No known vulnerabilities found
```

### `pnpm outdated`
```
┌──────────────────┬─────────┬────────┐
│ Package          │ Current │ Latest │
├──────────────────┼─────────┼────────┤
│ typescript (dev) │ 5.9.3   │ 7.0.2  │
└──────────────────┴─────────┴────────┘
```

### `pnpm knip` (abbreviated summary; exit code 1)
```
Unused files (16): src/modules/{inquiry,profile,showcase,timeline,writing}/* (15), src/shared/lib/http.ts
Unused devDependencies (3): @testing-library/user-event, tailwindcss, typescript-eslint
Unused exports (23), Unused exported types (4), Configuration hints (6)
```
