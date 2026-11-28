# Spec Conformance Audit

Living record of spec conformance across `shakilnwz.github.io`, kept current: when an item closes, its row changes rather than a note being appended. Paths are relative to the repository root.

| | |
| --- | --- |
| **Opened** | 2026-11-28, on `nextjs-rethink` at working tree over `d189688` |
| **Origin** | first run (scoped verification for specs `0001`, `0002`, `0003`) |
| **Scope** | All 3 specs (`0001-interactive-stage-and-hero`, `0002-interactive-showcase-and-timeline`, `0003-profile-contact-and-credentials`), `src/app/`, `src/modules/`, `src/shared/`, `functions/api/contact.js`, `tests/unit/`, `tests/e2e/`, `tests/arch/`. |
| **Method** | Forward requirement-to-test trace (`grep` for `000[1-3]\.R[0-9]+` across `tests/`); reverse entry-point sweep over `src/app/**/page.tsx` and `functions/api/contact.js`; execution of `pnpm test` (`25` tests) and `pnpm test:e2e` (`7` Chromium journeys against `./out`); verification via `./.ai/bin/check`. |
| **Verification** | Every requirement `0001.R1`–`R10`, `0002.R1`–`R6`, and `0003.R1`–`R7` matched directly against implementation files and test assertions; 0 Critical, 0 High, 0 Medium, 0 Low findings open. |
| **Last verified** | 2026-11-28 |

## What "done" means here

Every requirement in an `Implemented` spec has a passing tagged test (`[NNNN.Rn]` in Vitest or `@NNNN.Rn` in Playwright), zero unspecified behaviour (Overreach) exists across any entry point, and `./.ai/bin/check` confirms 100% traceability.

Severity — **C**ritical: Missing or Divergent on authorization, money, or data integrity. **H**igh: Missing or Divergent on a main flow; Overreach exposing unrequested surface/data; spec marked Implemented prematurely. **M**edium: Untested requirement; Overreach adding options/modes; unmeasured NFR. **L**ow: Spec defects; missing tags; status lag. IDs are verdict-prefixed (`M`, `D`, `U`, `O`, `S`, `C`), never reused.

## Status

**0 closed · 0 open** — 0 Critical · 0 High · 0 Medium · 0 Low open. All three specs (`0001`, `0002`, `0003`) may move to **Implemented**.

| # | Item | Area | Status |
| --- | --- | --- | --- |
| — | No open divergence or overreach findings | `0001`, `0002`, `0003` | — |

## Traceability matrix — 0001-interactive-stage-and-hero

| Requirement | Verdict | Tests | Entry point |
| --- | --- | --- | --- |
| `0001.R1` | Conforms | `tests/unit/spec-0001.test.tsx`, `tests/e2e/spec-0001.spec.ts` | `src/app/page.tsx` |
| `0001.R2` | Conforms | `tests/unit/spec-0001.test.tsx`, `tests/e2e/spec-0001.spec.ts` | `src/shared/ui/identity-bar.tsx` |
| `0001.R3` | Conforms | `tests/unit/spec-0001.test.tsx`, `tests/e2e/spec-0001.spec.ts` | `src/app/_components/home-stage-choreography.tsx` |
| `0001.R4` | Conforms | `tests/unit/spec-0001.test.tsx`, `tests/e2e/spec-0001.spec.ts` | `src/modules/profile/ui/focus-selector.tsx` |
| `0001.R5` | Conforms | `tests/unit/spec-0001.test.tsx`, `tests/e2e/spec-0001.spec.ts` | `src/shared/stage/stage-canvas-three.tsx` |
| `0001.R6` | Conforms | `tests/unit/spec-0001.test.tsx`, `tests/e2e/spec-0001.spec.ts` | `src/app/page.tsx` |
| `0001.R7` | Conforms | `tests/e2e/spec-0001.spec.ts` | `src/app/page.tsx` (`390px` viewport) |
| `0001.R8` | Conforms | `tests/unit/spec-0001.test.tsx` + `docs/plans/nextjs-rethink.md:48` | `package.json` (`three`, no R3F) |
| `0001.R9` | Conforms | `tests/e2e/spec-0001.spec.ts` | `src/app/page.tsx` (keyboard & console errors) |
| `0001.R10` | Conforms | `tests/unit/spec-0001.test.tsx`, `tests/e2e/spec-0001.spec.ts`, `tests/arch/conventions.test.ts` | `src/app/page.tsx` |

## Traceability matrix — 0002-interactive-showcase-and-timeline

| Requirement | Verdict | Tests | Entry point |
| --- | --- | --- | --- |
| `0002.R1` | Conforms | `tests/unit/spec-0002.test.tsx`, `tests/e2e/spec-0002.spec.ts` | `src/modules/showcase/ui/project-card.tsx` |
| `0002.R2` | Conforms | `tests/unit/spec-0002.test.tsx`, `tests/e2e/spec-0002.spec.ts` | `src/app/projects/page.tsx` |
| `0002.R3` | Conforms | `tests/unit/spec-0002.test.tsx`, `tests/e2e/spec-0002.spec.ts` | `src/app/page.tsx` (`SkillTimeline`) |
| `0002.R4` | Conforms | `tests/unit/spec-0002.test.tsx`, `tests/e2e/spec-0002.spec.ts` | `src/modules/showcase/ui/project-card.tsx` |
| `0002.R5` | Conforms | `tests/unit/spec-0002.test.tsx`, `tests/e2e/spec-0002.spec.ts` | `src/assets/projects.json` |
| `0002.R6` | Conforms | `tests/unit/spec-0002.test.tsx`, `tests/e2e/spec-0002.spec.ts` | `ShowcaseGallery`, `SkillTimeline` |

## Traceability matrix — 0003-profile-contact-and-credentials

| Requirement | Verdict | Tests | Entry point |
| --- | --- | --- | --- |
| `0003.R1` | Conforms | `tests/unit/spec-0003.test.tsx`, `tests/e2e/spec-0003.spec.ts` | `/about`, `/resume`, `/bio` vs `/`, `/projects`, `/articles`, `/contact` |
| `0003.R2` | Conforms | `tests/e2e/spec-0003.spec.ts` | `src/app/resume/page.tsx`, `src/app/bio/page.tsx` |
| `0003.R3` | Conforms | `tests/unit/spec-0003.test.tsx`, `tests/e2e/spec-0003.spec.ts` | `src/app/contact/page.tsx`, `functions/api/contact.js` |
| `0003.R4` | Conforms | `tests/unit/spec-0003.test.tsx`, `tests/e2e/spec-0003.spec.ts` | `src/app/*/page.tsx` `metadata` |
| `0003.R5` | Conforms | `tests/e2e/spec-0003.spec.ts` | `AboutView`, `ArticleCard` |
| `0003.R6` | Conforms | `tests/unit/spec-0003.test.tsx`, `tests/e2e/spec-0003.spec.ts` | `src/modules/inquiry/ui/contact-form.tsx` |
| `0003.R7` | Conforms | `tests/unit/spec-0003.test.tsx`, `tests/e2e/spec-0003.spec.ts` | `functions/api/contact.js`, `out/_next/static/chunks/` |

## Unspecified behaviour

| Behaviour | Location | Proposed action |
| --- | --- | --- |
| — | — | None (every route and interactive control maps to `0001`–`0003`) |

## Not checked

- Live Resend email delivery against a real Cloudflare Pages runtime (`POST /api/contact` is verified via `onRequestPost` unit tests and Playwright route mocking).
- Automated `axe-core` contrast audit (covered manually and via Playwright keyboard/role checks in Phase 2; full frontend/a11y audit scheduled for G2/G3).

## Backlog

| Item | Area | Note |
| --- | --- | --- |
| — | — | None |
