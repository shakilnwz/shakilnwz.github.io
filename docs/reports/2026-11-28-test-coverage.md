# Test Coverage Report: 100% Spec Traceability; Three Edge/Arch Additions Recommended

| | |
| --- | --- |
| **Taken** | 2026-11-28 |
| **Branch** | `nextjs-rethink` |
| **Commit** | `d6c92a6` — *feat: implement specs 0001-0003 for Phase 2 build* |
| **Scope** | `tests/arch/conventions.test.ts`, `tests/unit/*.test.tsx`, `tests/e2e/*.spec.ts`, `docs/specs/000{1,2,3}-*/spec.md`, all 7 routes under `src/app/`, and `functions/api/contact.js`. |
| **Method** | Swept all requirement tags (`000[1-3]\.R[0-9]+`) across `tests/`, executed `./.ai/bin/check`, ran `pnpm test` (`vitest run`) and `pnpm test:e2e` (`playwright test` against `./out`), and inspected assertion quality, network mocking, and arch-test coverage against `docs/conventions/testing.md`. |
| **Verification** | `pnpm test` (`5` files, `25` passed) and `pnpm test:e2e` (`3` files, `7` passed) executed cleanly at `d6c92a6`; `./.ai/bin/check` confirmed every requirement of all 3 `Implemented` specs is cited by a test. |
| **Prompt** | `.ai/prompts/audits/test-coverage.md` |
| **Supersedes** | none |
| **Working tree** | Clean at `d6c92a6` |
| **Status** | Inventory only. Nothing moved, nothing edited. |

Every requirement (`0001.R1`–`R10`, `0002.R1`–`R6`, `0003.R1`–`R7`) is paired with passing tagged tests in Vitest and Playwright, and both suites pass at `d6c92a6` with **0 Critical and 0 High** gaps. Two Medium items remain for Phase 3 hardening: direct unit coverage for missing `RESEND_API_KEY` / Resend 502 branches and `error.tsx`/`not-found.tsx` (`TC1`), and promoting the proposed arch tests (`process.env` isolation, Server Component page boundary, barrel-only imports) into CI (`TC2`).

Severity — default scale in `.ai/prompts/test-coverage.md` and `docs/conventions/auditing.md`.

## Summary

| # | Finding | Severity | Location |
| --- | --- | --- | --- |
| 1 | `TC1`: `contact.js` missing-key/502 branches and `error.tsx`/`not-found.tsx` lack direct unit tests | Medium | `functions/api/contact.js:37-82` · `src/app/{error,not-found}.tsx` |
| 2 | `TC2`: Proposed arch checks (`process.env`, Server-only `page.tsx`, barrel-only imports) not yet automated | Medium | `tests/arch/conventions.test.ts` · `eslint.config.mjs` |
| 3 | `TC3`: `0001.R9` contrast relies on CSS token checks + Playwright keyboard/console tests without `axe-core` | Low | `tests/e2e/spec-0001.spec.ts` |

## Suite Results at `d6c92a6`

| Suite | Command | Result | Duration | Notes |
| --- | --- | --- | --- | --- |
| Vitest (unit + arch) | `pnpm test` | `5` files · `25` passed · `0` failed · `0` skipped | `4.41s` | Mocked `next/navigation`, `triggerFieldPulse`, and `submitContactInquiry`; zero live network |
| Playwright (E2E) | `pnpm test:e2e` | `3` files · `7` passed · `0` failed · `0` skipped | `16.8s` | Served `./out` on `127.0.0.1:4173`; mocked `/api/contact` via `page.route` |
| SpecForge check | `./.ai/bin/check` | `ok` (100% traceability across 3 Implemented specs) | `<1s` | — |

## Traceability Matrix

| Spec | Requirements | Tagged tests | Proves it |
| --- | --- | --- | --- |
| `0001` | `R1`–`R10` (10) | `tests/unit/spec-0001.test.tsx` (`R1`–`R6`, `R8`, `R10`), `tests/e2e/spec-0001.spec.ts` (`R1`–`R7`, `R9`–`R10`) | Yes (`R9` contrast automated check noted in `TC3`) |
| `0002` | `R1`–`R6` (6) | `tests/unit/spec-0002.test.tsx` (`R1`–`R6`), `tests/e2e/spec-0002.spec.ts` (`R1`–`R6`) | Yes |
| `0003` | `R1`–`R7` (7) | `tests/unit/spec-0003.test.tsx` (`R1`, `R3`, `R4`, `R6`, `R7`), `tests/e2e/spec-0003.spec.ts` (`R1`–`R7`) | Yes (`TC1` covers internal `contact.js` branches) |

## Entry Points Without Direct Tests

- `src/app/error.tsx` and `src/app/not-found.tsx` (rendered by Next.js fallback routes, not invoked directly in Vitest/Playwright).

## 1. TC1: Untested Edge Branches in `contact.js` and Fallback Routes

- **Location:** `functions/api/contact.js:37-82`, `src/app/error.tsx`, `src/app/not-found.tsx`
- **Evidence:** `[0003.R7]` exercises the HTTP 400 validation refusal and HTTP 500 JSON parse catch branch of `onRequestPost`, while the missing `RESEND_API_KEY` branch (`contact.js:38-45`) and Resend non-OK 502 branch (`contact.js:75-82`, mocked `fetch`) as well as `error.tsx` / `not-found.tsx` are unexercised.
- **Impact:** A regression in the missing-secret guard or Resend 502 mapping would not fail CI immediately.
- **Fix:** Add unit cases in `tests/unit/spec-0003.test.tsx` with mocked `fetch` for missing `RESEND_API_KEY` (500) and upstream Resend 500 -> 502 mapping, plus render tests for `error.tsx` and `not-found.tsx` in Phase 3.

## 2. TC2: Pending Arch Tests for Mechanical Conventions

- **Location:** `tests/arch/conventions.test.ts`, `eslint.config.mjs`
- **Evidence:** `docs/audit/architecture.md` proposes arch rules for `process.env` isolation, zero `'use client'` on `layout.tsx`/`page.tsx`, and `boundaries/entry-point` barrel-only imports; only `.vue` removal, em-dash/phrase bans, and `sanitizeExternalHref` are currently in `tests/arch/conventions.test.ts`.
- **Impact:** Future edits could introduce a deep module import or raw `process.env` read unless caught in review.
- **Fix:** Add the three mechanical checks in Phase 3 hardening.

## 3. TC3: Automated `axe-core` Contrast Pass for `0001.R9`

- **Location:** `tests/e2e/spec-0001.spec.ts`
- **Evidence:** `@0001.R9` currently verifies keyboard tab navigation, `aria-selected`, and `0` console errors without invoking `@axe-core/playwright`.
- **Impact:** Automated WCAG 2.1 AA contrast violations on future UI edits would rely on manual inspection.
- **Fix:** Add an `@axe-core/playwright` scan (or verified contrast assertion) during Phase 3 hardening (`G3.8`).

## Not checked

- Code line-coverage percentage (`vitest --coverage`): `@vitest/coverage-*` is not installed in `package.json`; coverage was audited by requirement traceability and entry-point mapping per `testing.md`.
