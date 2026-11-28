# Architecture Conformance Audit

Living record of architecture and coding conformance across `shakilnwz.github.io`, kept current: when an item closes, its row changes rather than a note being appended. Paths are relative to the repository root.

| | |
| --- | --- |
| **Opened** | 2026-11-28, on `nextjs-rethink` at `d6c368b` |
| **Origin** | first run (G1.10 foundation gate audit) |
| **Scope** | `src/app/`, `src/modules/{inquiry,profile,showcase,timeline,writing}/`, `src/shared/`, `src/env.ts`, `functions/api/contact.js`, `eslint.config.mjs`, `tsconfig.json`, `next.config.ts`, `tests/arch/conventions.test.ts`. Excluded: inter-module dependency graph (Modularity report), package/CI supply chain (Dependencies report), deploy/runtime config (Operations report). |
| **Method** | Full read of `src/env.ts`, `src/app/*`, `src/modules/*`, `src/shared/*`, `functions/api/contact.js`, `eslint.config.mjs`, `tsconfig.json`, `next.config.ts`, and `tests/arch/conventions.test.ts`; grep sweep for `process.env`, `console.`, `dangerouslySetInnerHTML`, `eslint-disable`, and `@ts-`; execution of `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm build`, and `./.ai/bin/check`. |
| **Verification** | No Critical or High findings identified; all Medium and Low findings re-read directly against `functions/api/contact.js`, `eslint.config.mjs`, `src/shared/stage/stage-canvas-three.tsx`, `src/shared/stage/geometry.ts`, and `src/shared/stage/types.ts` at `d6c368b`. |
| **Last verified** | 2026-11-28 at `d6c92a6` (G2 re-run) |

## What "done" means here

Every layer, surface, boundary, and code-shape rule in [`architecture.md`](../conventions/architecture.md) and [`coding.md`](../conventions/coding.md), as realised by [`stack-nextjs.md`](../conventions/stack-nextjs.md) and [`stack-react.md`](../conventions/stack-react.md) in static-export Frontend mode ([`ADR-0001`](../adr/0001-nextjs-app-router-rethink.md)), holds at HEAD. An item closes when re-reading the cited file and re-running CI checks (`pnpm lint && pnpm typecheck && pnpm test`) confirms the violation no longer reproduces.

Severity — **C**ritical: money, accounts, data or admin surface exposed; production cannot boot. **H**igh: violation new code is likely to copy; entry point outside every declared surface; entry point or job holding a money or state rule. **M**edium: layer doing another's work in one place; non-pure command; hand-rolled payload or leaked internal error message. **L**ow: code-shape, size, and ordering drift. IDs are area-prefixed (`F` flow, `R` reads, `SF` surfaces, `L` lists, `D` responses/commands, `S` shape, `A` asynchronous), never reused.

## Status

**1 closed · 2 open** — 0 Critical · 0 High · 0 Medium · 2 Low open.

| # | Item | Area | Status |
| --- | --- | --- | --- |
| SF1 | `functions/api/contact.js` leaks `err.message`, hand-rolls payloads, and sits outside ESLint/TypeScript | Surfaces / Errors | ✅ Closed — `err.message` removed, `console.error` added, `contact.d.ts` + `[0003.R7]` test added |
| S1 | Functions exceeding the 50-line size threshold in `src/shared/stage/` and Phase 2 UI render components (`contact-form.tsx`, `resume-sheet.tsx`, `biodata-sheet.tsx`, `skill-timeline.tsx`, `about-view.tsx`, `showcase-gallery.tsx`) | Code shape | ❌ Open (Low) |
| S2 | Non-null assertion `!` bypassing `noUncheckedIndexedAccess` in stage preset lookup | Code shape | ❌ Open (Low) |

### Mechanically enforced rules verified passing

- `tsconfig.json:7-8`: `strict: true` and `noUncheckedIndexedAccess: true` enforced by `pnpm typecheck`.
- `eslint.config.mjs:42-88`: `complexity <= 10`, `no-console` (error except `warn`/`error`), `react-hooks/rules-of-hooks`, `react-hooks/exhaustive-deps`, and `boundaries/dependencies` enforced by `pnpm lint`.
- `tests/arch/conventions.test.ts:25-58`: zero `.vue` files in `src/`, zero em-dashes and zero `"Developer Portfolio"` phrasing in UI source files, and `sanitizeExternalHref` rejection of `javascript:`/`data:` protocols verified by `pnpm test`.
- `src/env.ts:12-28`: sole `process.env` reader in `src/` (confirmed by grep sweep across `src/`), validating `NEXT_PUBLIC_SITE_URL` via Zod at module load.

## SF1. Edge Mail Handler Leaks Raw Error Message and Sits Outside Static Checks

- **Location:** `functions/api/contact.js:1-103` (specifically lines `7-93`) and `eslint.config.mjs:18`
- **Evidence:** `functions/api/contact.js` is ignored by ESLint (`globalIgnores(['functions/**'])` at `eslint.config.mjs:18`) and excluded from `tsconfig.json` (`allowJs: false`, includes `**/*.ts`/`**/*.tsx`). In its `catch (err)` block (`functions/api/contact.js:88-93`), it returns `JSON.stringify({ error: err.message || "An unexpected error occurred." })` directly to the caller, and hand-rolls response object literals across lines `8, 18, 25, 32, 40, 79, 85, 90` instead of sharing the typed `ContactResponseSchema` shape defined in `src/modules/inquiry/schemas.ts:19-29`.
- **Trigger:** Sending malformed JSON (for example `{`) with `Content-Type: application/json` to `POST /api/contact` throws inside `request.json()` (`functions/api/contact.js:13`) and returns the runtime `SyntaxError.message` in the HTTP 500 JSON body.
- **Impact:** Violates `coding.md` Errors ("with no stack trace, query or secret in production") and `stack-nextjs.md` ("a server error's message never reaches the client"), and leaves the sole server-side entry point unchecked by `eslint` and `tsc`.
- **Fix:** Replace `err.message` in `functions/api/contact.js:90` with a generic error string while logging the exception server-side (`console.error`), and either check `functions/api/contact.js` with ESLint + JSDoc TypeScript checking or add a Vitest unit test covering `onRequestPost` error responses in Phase 2 (`0003-profile-contact-and-credentials`).

## S1. Stage Functions Exceed the 50-Line Size Threshold

- **Location:** `src/shared/stage/stage-canvas-three.tsx:40-344`, `src/shared/stage/geometry.ts:166-234`, `src/shared/stage/geometry.ts:326-398`, and Phase 2 UI components (`contact-form.tsx:101-251`, `resume-sheet.tsx:24-237`, `biodata-sheet.tsx:12-185`, `skill-timeline.tsx:31-211`, `about-view.tsx:11-128`, `showcase-gallery.tsx:19-121`)
- **Evidence:** `StageCanvasThree` spans 305 lines; `buildCalibrationRig` (69 lines) and `applyStageFrame` (73 lines) exceed 50 lines. In Phase 2, six JSX render components also exceed 50 lines while keeping ESLint `complexity <= 10`. `coding.md:168` sets 50 lines as the threshold for splitting or documenting a rationale.
- **Trigger:** Any future feature modifying WebGL stage choreography or calibration geometry must navigate and edit long multi-responsibility blocks.
- **Impact:** Code-shape drift under `coding.md` Size and complexity; cyclomatic complexity remains `<= 10` per ESLint, so behaviour is unaffected.
- **Fix:** Extract helper functions in `src/shared/stage/geometry.ts` (e.g., `createCalibrationRing`, `applyEmblemMotion`) and decompose `StageCanvasThree` setup/listener registration into focused helpers under `src/shared/stage/` when touching stage choreography in Phase 2 (`0001-interactive-stage-and-hero`).

## S2. Non-Null Assertion on Stage Preset Fallback

- **Location:** `src/shared/stage/types.ts:195`
- **Evidence:** `return ROUTE_STAGE_PRESETS[normalized] ?? ROUTE_STAGE_PRESETS['/projects']!;` uses a non-null assertion `!` on an indexed `Record<string, RouteStagePreset>` lookup despite `noUncheckedIndexedAccess: true` in `tsconfig.json:8`.
- **Trigger:** Static code inspection at `src/shared/stage/types.ts:195`.
- **Impact:** Bypasses TypeScript's `noUncheckedIndexedAccess` safety check by convention rather than typing a dedicated `DEFAULT_STAGE_PRESET` constant.
- **Fix:** Extract the `'/projects'` preset to a typed `const DEFAULT_STAGE_PRESET: RouteStagePreset` and fall back to it without `!`.

## Proposed arch tests

1. **No raw `process.env` outside configuration (`testing.md:71`):** Add an arch test in `tests/arch/conventions.test.ts` failing if `process.env` appears in `src/` outside `src/env.ts`.
2. **Route-group boundary & shell files (`stack-nextjs.md:85,156`):** Assert that `src/app/layout.tsx` and `src/app/**/page.tsx` never declare `'use client'`, and that `error.tsx`, `not-found.tsx`, and `loading.tsx` exist in `src/app/`.
3. **Barrel-only module imports (`stack-nextjs.md:78`):** Add `boundaries/entry-point` rules in `eslint.config.mjs` (tracked in the Modularity report as `MD1`) so `src/app/` and modules can import another module only via `index.ts`.

## Contested

None.

## Not checked

- Server Actions (`'use server'`), Next.js `route.ts` handlers, `src/server/surfaces.ts`, ORM models/queries, and background job queues do not exist in this app because [`ADR-0001`](../adr/0001-nextjs-app-router-rethink.md) adopts static-export Frontend mode (`output: 'export'`) with Cloudflare Pages `functions/api/contact.js`.
- All Phase 2 module UI components (`src/modules/{inquiry,profile,showcase,timeline,writing}/ui/`) were audited at `d6c92a6` and conform to Server/Client boundaries and `complexity <= 10` (`S1` notes component line counts > 50).

## Backlog

| Item | Area | Note |
| --- | --- | --- |
| — | — | None |
