# Complexity and Size Report: Zero Cyclomatic Hotspots; Stage & Credential Render Sizes Noted

| | |
| --- | --- |
| **Taken** | 2026-11-28 |
| **Branch** | `nextjs-rethink` |
| **Commit** | `8d8a62c` — *fix: Phase 3 hardening — headers, guards, arch checks, and README alignment* |
| **Scope** | All 66 `*.ts` and `*.tsx` source files under `src/` (`4,820` total lines, excluding `src/assets/`). Excluded: `tests/`, build artifacts (`out/`, `.next/`), and JSON/CSS data files. |
| **Method** | TypeScript compiler AST walker (`typescript@5.9.3`) counting cyclomatic complexity per function (`1` + branching nodes `if`, `for`, `while`, `do`, `catch`, `?:`, `case`, `&&`, `||`, `??`; nested functions counted separately) and line spans; cross-checked with ESLint `complexity: ['error', 10]`. |
| **Verification** | `0` functions exceed cyclomatic complexity `10` (`eslint .` green; AST walker max `10`); all 20 functions exceeding `50` lines inspected and classified below. |
| **Prompt** | `.ai/prompts/audits/complexity.md` |
| **Supersedes** | none |
| **Working tree** | Clean at `8d8a62c` |
| **Status** | Inventory only. Nothing moved, nothing edited. |

Across **194** functions in `src/`, cyclomatic complexity is very low (mean **1.95**, median **1**, P90 **4**, max **10**, **0** functions above threshold `10`). Zero Medium complexity findings exist; **20** functions exceed 50 lines (mostly React JSX templates with low branching `CC 1–8`), with `StageCanvasThree` (`305` lines / `useEffect` `299` lines) and `applyStageFrame`/`buildCalibrationRig` in `src/shared/stage/` classified as Low reducible size hotspots.

Severity — default scale in `.ai/prompts/complexity.md` and `docs/conventions/auditing.md`.

## Summary Metrics (TypeScript / TSX)

| Metric | Value | Threshold | Verdict |
| --- | ---: | ---: | --- |
| Total files / lines | 66 files · 4,820 LOC | — | Lean codebase |
| Total functions | 194 | — | — |
| Mean / Median / P90 / Max CC | 1.95 / 1 / 4 / 10 | `> 10` hotspot | ✅ 0 functions > 10 |
| Functions > 50 lines | 20 | `> 50` size hotspot | Low (mostly JSX views) |

### Complexity Buckets

| Bucket | Count | Share |
| --- | ---: | ---: |
| `1` | 121 | 62.4% |
| `2–5` | 65 | 33.5% |
| `6–10` | 8 | 4.1% |
| `11–20` | 0 | 0.0% |
| `21–50` | 0 | 0.0% |
| `> 50` | 0 | 0.0% |

## Size Hotspots (> 50 lines)

| Score (CC) | Lines | Function | Location | Classification |
| ---: | ---: | --- | --- | --- |
| 1 / 8 | 305 / 299 | `StageCanvasThree` / `useEffect` | `src/shared/stage/stage-canvas-three.tsx:40-344` | Reducible (Low) — WebGL setup + listeners + loop in one effect |
| 5 | 216 | `ResumeSheet` | `src/modules/profile/ui/resume-sheet.tsx:22-237` | Irreducible JSX template (A4 two-column layout) |
| 3 | 178 | `SkillTimeline` | `src/modules/timeline/ui/skill-timeline.tsx:18-195` | Irreducible JSX template (spotlight + 9-node grid) |
| 8 | 175 | `ContactForm` | `src/modules/inquiry/ui/contact-form.tsx:103-277` | Irreducible JSX template (fields already extracted to `FieldRow`) |
| 2 | 174 | `BiodataSheet` | `src/modules/profile/ui/biodata-sheet.tsx:12-185` | Irreducible JSX template (A4 biodata grid) |
| 4 | 120 | `IdentityBar` | `src/shared/ui/identity-bar.tsx:24-143` | Irreducible JSX + 4 small DOM sync effects |
| 1 | 117 | `AboutView` | `src/modules/profile/ui/about-view.tsx:12-128` | Irreducible JSX template |
| 1 | 107 | `bindDesktopStage` | `src/app/_components/home-stage-choreography.tsx:12-118` | Irreducible GSAP `ScrollTrigger` timeline keyframes |
| 3 | 103 | `ShowcaseGallery` | `src/modules/showcase/ui/showcase-gallery.tsx:19-121` | Irreducible JSX + GSAP `Flip` transition |
| 1 | 94 | `HomePage` | `src/app/page.tsx:10-103` | Irreducible RSC page composition |
| 9 | 94 | `transitionStageToRoute` | `src/shared/stage/stage-store.ts:91-184` | Reducible (Low) — reduced-motion vs animated GSAP route morph |
| 3 | 87 | `FocusSelector` | `src/modules/profile/ui/focus-selector.tsx:12-98` | Irreducible JSX template |
| 4 | 73 | `applyStageFrame` | `src/shared/stage/geometry.ts:326-398` | Reducible (Low) — frame transform + blade/chevron motion |
| 5 | 69 | `buildCalibrationRig` | `src/shared/stage/geometry.ts:166-234` | Reducible (Low) — 3 ring geometries |
| 3 | 65 | `CardContent` | `src/modules/showcase/ui/project-card.tsx:12-76` | Irreducible JSX template |
| 3 | 64 | `ArticleCard` | `src/modules/writing/ui/article-card.tsx:15-78` | Irreducible JSX template |
| 3 | 54 | `buildEmblemPart` | `src/shared/stage/geometry.ts:111-164` | Irreducible Three.js mesh/wire/particle assembly |
| 1 | 54 | `updateUniformsAndOpacities` | `src/shared/stage/geometry.ts:271-324` | Irreducible shader uniform mapping |

## Largest Files (Top 10 by Lines)

| Lines | File | Responsibility |
| ---: | --- | --- |
| 399 | `src/shared/stage/geometry.ts` | Three.js geometry, shaders, and per-frame interpolation |
| 345 | `src/shared/stage/stage-canvas-three.tsx` | WebGLRenderer host, GLTF loading, listeners, and RAF loop |
| 278 | `src/modules/inquiry/ui/contact-form.tsx` | Accessible inquiry form + validation + toast |
| 238 | `src/modules/profile/ui/resume-sheet.tsx` | Printable A4 résumé layout |
| 222 | `src/shared/stage/shaders/specimen.ts` | GLSL shaders for glass specimen and wireframe |
| 199 | `src/app/_components/home-stage-choreography.tsx` | Landing GSAP `ScrollTrigger` timeline |
| 199 | `src/shared/stage/types.ts` | Stage types and route coordinate presets |
| 196 | `src/modules/timeline/ui/skill-timeline.tsx` | Interactive 9-milestone spotlight and grid |
| 186 | `src/modules/profile/ui/biodata-sheet.tsx` | Printable A4 bio-data layout |
| 185 | `src/shared/stage/stage-store.ts` | External WebGL stage handle store |

## Not checked

- `functions/api/contact.js` (single 108-line handler; excluded from `src/` TS AST walk, previously audited in `architecture.md`).
