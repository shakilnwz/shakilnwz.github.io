# Simplification Report: Architecture Lean; Two Low Local Simplifications

| | |
| --- | --- |
| **Taken** | 2026-11-28 |
| **Branch** | `nextjs-rethink` |
| **Commit** | `8d8a62c` — *fix: Phase 3 hardening — headers, guards, arch checks, and README alignment* |
| **Scope** | All 5 modules under `src/modules/`, `src/shared/`, `src/app/`, and `functions/api/contact.js`, starting from [`2026-11-28-complexity-and-size.md`](2026-11-28-complexity-and-size.md). |
| **Method** | Inspected every interface/type abstraction, component prop flag, wrapper module (`src/shared/stage/stage-hooks.ts`), and the length hotspots from `complexity-and-size.md` against `docs/conventions/architecture.md` and `docs/conventions/coding.md`. |
| **Verification** | Zero Medium speculative-machinery findings; verified `stage-hooks.ts` pass-through and `PrintTrigger` / `GlassPill` simplicity directly at `8d8a62c`. |
| **Prompt** | `.ai/prompts/audits/simplification.md` |
| **Supersedes** | none |
| **Working tree** | Clean at `8d8a62c` |
| **Status** | Inventory only. Nothing moved, nothing edited. |

The codebase carries no speculative interfaces, no generic repository layers, and no unused configuration flags (**0 Medium** findings). Two Low local simplifications exist: `src/shared/stage/stage-hooks.ts` is a pure 8-line re-export pass-through over `stage-store.ts`, and `StageCanvasThree`'s 299-line `useEffect` (`stage-canvas-three.tsx:43-341`) can be split into helper initializers.

Severity — default scale in `.ai/prompts/simplification.md` and `docs/conventions/auditing.md`.

## Summary

| # | Finding | Severity | Estimated Delta | Location |
| --- | --- | --- | ---: | --- |
| 1 | `S1`: `stage-hooks.ts` is a pure re-export pass-through over `stage-store.ts` | Low | -8 lines (1 file) | `src/shared/stage/stage-hooks.ts:1-8` |
| 2 | `S2`: `StageCanvasThree` combines renderer setup, GLTF loading, listeners, and disposal in one 299-line `useEffect` | Low | ~0 net lines (clearer split) | `src/shared/stage/stage-canvas-three.tsx:43-341` |

## 1. S1: Pass-Through Re-Export File `stage-hooks.ts`

- **Before:** `src/shared/stage/index.ts:2-9` imports `getSlotElement`, `registerSlot`, `subscribeLogoEmerge`, `transitionStageToRoute`, `triggerFieldPulse`, and `whenStageReady` from `./stage-hooks`, which immediately re-exports them verbatim from `./stage-store`.
- **After:** Re-export those six functions directly from `./stage-store` in `src/shared/stage/index.ts` and delete `src/shared/stage/stage-hooks.ts`.
- **Lines:** `-8` lines (`1` file removed).
- **Risk:** None; guarded by `tsc --noEmit` and `tests/unit/spec-0001.test.tsx`.

## 2. S2: Split `StageCanvasThree` WebGL Setup Helpers

- **Before:** `src/shared/stage/stage-canvas-three.tsx:43-341` holds WebGL initialization, ambient/halo/calibration mesh creation, GLTF loading, pointer/resize/visibility listeners, RAF tick loop, and disposal inside one 299-line `useEffect`.
- **After:** Extract `createStageScene(container, initialPath)` and `bindStageListeners(...)` helpers inside `src/shared/stage/` so `StageCanvasThree` reads as setup -> loop -> cleanup.
- **Lines:** ~`0` net lines (reduces max function length from 305 lines to ~60 lines).
- **Risk:** Low; verified by `pnpm test` and Playwright E2E WebGL/reduced-motion tests (`@0001.R5`).

## Not checked

- `src/assets/` legacy files (owned by the Dead Code and Weight audit).
