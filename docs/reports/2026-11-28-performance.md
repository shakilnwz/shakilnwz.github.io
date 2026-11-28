# Performance Report: Static Export Lean; Code-Split Three.js Stage Verified

| | |
| --- | --- |
| **Taken** | 2026-11-28 |
| **Branch** | `nextjs-rethink` |
| **Commit** | `8d8a62c` — *fix: Phase 3 hardening — headers, guards, arch checks, and README alignment* |
| **Scope** | `out/` production build (`2026-11-28`), `src/app/`, `src/modules/`, `src/shared/stage/`, `public/_headers`, `next.config.ts`. Excluded: live network latency and Cloudflare CDN cache hit ratios outside the repository. |
| **Method** | Measured `out/` directory and JS chunk sizes from `pnpm build` (`2026-11-28`); inspected dynamic import boundaries (`next/dynamic`), image sizing/loading, static asset caching headers, and WebGL animation loop visibility handling. |
| **Verification** | Zero High and zero Medium performance findings; verified `out/` (`3.5 MB`), `StageCanvasThree` dynamic split (`634 KB` raw chunk / `411 KB` gz Phase 1 benchmark), and `public/_headers` immutable rules at `8d8a62c`. |
| **Prompt** | `.ai/prompts/audits/performance.md` |
| **Supersedes** | none |
| **Working tree** | Clean at `8d8a62c` |
| **Status** | Inventory only. Nothing moved, nothing edited. |

The static export (`out/`, `3.5 MB` total) serves pre-rendered HTML at `O(1)` edge CDN cost with zero database queries, zero N+1 loops, and immutable caching for `/_next/static/*` via `public/_headers`. The Three.js WebGL renderer is isolated behind `next/dynamic(..., { ssr: false })` (`src/shared/stage/stage-canvas.tsx:8-11`) and pauses its `requestAnimationFrame` loop when `document.hidden` or `prefers-reduced-motion` is active (`stage-canvas-three.tsx:294-314`). **0 High and 0 Medium** findings exist; two Low bundle/asset notes are recorded.

Severity — default scale in `.ai/prompts/performance.md` and `docs/conventions/auditing.md`.

## Summary

| # | Finding | Severity | Location |
| --- | --- | --- | --- |
| 1 | `F1`: Root `layout.tsx` eagerly mounts `StageCanvas` and 3 variable font families on print routes (`/resume`, `/bio`) | Low | `src/app/layout.tsx:2-4,32` |
| 2 | `F2`: `images: { unoptimized: true }` ships original `.webp` sizes (`22–101 KB`) without responsive `srcset` downscaling | Low | `next.config.ts:10-12` |

## 1. F1: Root Font & Dynamic 3D Stage Mounted on Print Credential Routes

- **Location:** `src/app/layout.tsx:2-4,32`
- **Evidence:** `RootLayout` imports `@fontsource-variable/{inter,jetbrains-mono,space-grotesk}` and renders `<StageCanvas />` globally (`O(1)` fixed per page load; `27dspda1ysauj.js` is `634 KB` uncompressed, loaded client-side via `next/dynamic`).
- **Impact:** Credential routes (`/resume`, `/bio`) load the Three.js chunk in the background even though print sheets focus on static A4 layout (`0003.R2`).
- **Fix:** Intentional trade-off required by `0001.R2`/`R3` so the persistent 3D stage stays alive across client-side navigations without re-initializing WebGL.

## 2. F2: Unoptimized Static Images Under `output: 'export'`

- **Location:** `next.config.ts:10-12`
- **Evidence:** `images: { unoptimized: true }` is required for `output: 'export'` (`ADR-0001`), serving shipped `.webp` project/article/portrait assets (`18 KB`–`101 KB` each) directly without Next.js runtime image resizing.
- **Impact:** Fixed asset weight (`<= 101 KB` per image); `O(1)` per image, no unbounded growth.
- **Fix:** Acceptable under static export; already converted to `.webp`.

## Not checked

- Live Lighthouse / Core Web Vitals measurements against production Cloudflare CDN.
