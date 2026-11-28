# 0001: Interactive Stage and Landing Experience — design

How [`spec.md`](spec.md) is built. Never adds behaviour beyond the spec. Every section names the requirement IDs it serves.

- **Status:** Approved
- **Stack profile(s):** [`stack-nextjs.md`](../../conventions/stack-nextjs.md) · [`stack-react.md`](../../conventions/stack-react.md)
- **ADRs:** [`ADR-0001`](../../adr/0001-nextjs-app-router-rethink.md) · [`ADR-0002`](../../adr/0002-project-shape-and-modules.md)

## Constitution check

| Convention | Section | How this design meets it |
| --- | --- | --- |
| `architecture.md` | Layers · Modules · Surfaces | `src/app/page.tsx` composes module and shared UI components with zero business rules; `src/modules/profile/` owns `FocusTrack` data and `FocusSelector` UI behind `index.ts`; `src/shared/stage/` owns WebGL stage handles and transitions. |
| `frontend.md` | Ownership · Naming · Behaviour | Kebab-case files, named component exports, `<Name>Props` types, WCAG 2.1 AA keyboard navigation and `aria-selected` tab state, non-color active indicator, and reduced-motion fallbacks. |
| `stack-nextjs.md` | Server/client boundary | `src/app/page.tsx` remains a Server Component; `'use client'` sits only on leaf interactive components (`FocusSelector`, `HomeStageChoreography`, `IdentityBar`, `StageCanvas`). |
| `stack-react.md` | Components and hooks | Effects synchronize only with external DOM/GSAP/WebGL systems (`ScrollTrigger`, `matchMedia`); zero `useEffect` data fetching. |

## Placement

```mermaid
flowchart LR
    Page["src/app/page.tsx"] --> Profile["src/modules/profile (index.ts)"]
    Page --> SharedUI["src/shared/ui (index.ts)"]
    Page --> Choreo["src/app/_components/home-stage-choreography.tsx"]
    Profile --> Stage["src/shared/stage (index.ts)"]
    Choreo --> Stage
    SharedUI --> Stage
```

- **Landing Canvas (`src/app/page.tsx` + `src/app/_components/home-stage-choreography.tsx`):** Opening viewport renders Shakil Nawaz's heading, single concise positioning statement, stack pills, primary navigation links (`Projects`, `Contact`), and `<FocusSelector />` without any inline Emblem or Portrait (`R1`, `R6`). A route-private client wrapper registers GSAP `ScrollTrigger` morph choreography driving `routeState.emerge`, `scrollState`, and `ambientUniforms.uScroll` (`R3`, `R5`).
- **Identity Bar (`src/shared/ui/identity-bar.tsx`):** Persistent top navigation morphing from `max-w-[1360px]` transparent header at scroll `0` to `max-w-[600px]` whiter-blurred pill on scroll, fading `EmblemMark` out as `subscribeLogoEmerge` reports 3D Mark emergence (`R2`, `R3`).
- **Focus Selector (`src/modules/profile/ui/focus-selector.tsx`):** Client leaf receiving `tracks` from `getFocusTracks()`, exposing an accessible `tablist` (`Frontend`, `Backend`, `WordPress`) with arrow-key navigation, `aria-selected`, shape-based active indicator (`border-b`), `hidden` inactive panels, and `triggerFieldPulse(pulseOrigin[0], pulseOrigin[1])` on selection (`R4`, `R5`, `R9`).

## Entry points and surfaces

| Entry point | Surface | Input → Command | Action or Query | Response | Requirements |
| --- | --- | --- | --- | --- | --- |
| `GET /` (`src/app/page.tsx`) | Public Static Pages | None | `getFocusTracks()` static read | Pre-rendered static HTML + client leaves | R1–R10 |

## Failure modes

- **WebGL context creation failure:** `StageCanvasThree` catches `WebGLRenderer` errors silently (`stage-canvas-three.tsx:51-59`), leaving the radial pure-black backdrop and readable HTML UI intact with zero console errors (`R5`, `R9`).
- **Prefers reduced motion:** `HomeStageChoreography`, `StageCanvasThree`, `IdentityBar`, and `FocusSelector` skip spatial motion and `ScrollTrigger` scrubbing, jumping directly to final states (`R5`).

## Risks and alternatives

- **Landing word budget (`R6`):** Measuring `<= 65` words on the opening Landing Canvas section rather than the whole scrolled document (which also includes Showcase, Skill Timeline, and Writing sections from `0002`/`0003`) avoids breaking `0002` integration on `/`. Scoping the Landing Canvas `<section data-testid="landing-canvas">` keeps the count exact and deterministic.
