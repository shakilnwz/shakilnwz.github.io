# 0002: Interactive Showcase and Skill Timeline — design

How [`spec.md`](spec.md) is built. Never adds behaviour beyond the spec. Every section names the requirement IDs it serves.

- **Status:** Approved
- **Stack profile(s):** [`stack-nextjs.md`](../../conventions/stack-nextjs.md) · [`stack-react.md`](../../conventions/stack-react.md)
- **ADRs:** [`ADR-0001`](../../adr/0001-nextjs-app-router-rethink.md) · [`ADR-0002`](../../adr/0002-project-shape-and-modules.md)

## Constitution check

| Convention | Section | How this design meets it |
| --- | --- | --- |
| `architecture.md` | Modules | `src/modules/showcase/` owns project cards, stack filter pills, and `projects.json` data/classification; `src/modules/timeline/` owns `SkillTimeline` and `journey.json` data. Neither module imports the other. |
| `frontend.md` | Ownership · Naming · Behaviour | Uses `next/image` with static `.webp`/`.svg` imports (`images: { unoptimized: true }`), `sanitizeExternalHref` before rendering `<a href>`, stable keys (`project.link` / `milestone.name`), keyboard-accessible tabs/buttons, and `<= 450ms` / `0ms` reduced-motion transitions. |
| `stack-nextjs.md` | Server/client boundary | `src/app/projects/page.tsx` and `src/app/page.tsx` fetch data on the server (`getProjects()`, `getMilestones()`) and pass serializable arrays to `'use client'` leaf components (`ShowcaseGallery`, `SkillTimeline`). |

## Placement

```mermaid
flowchart LR
    Home["src/app/page.tsx"] --> Showcase["src/modules/showcase (index.ts)"]
    Home --> Timeline["src/modules/timeline (index.ts)"]
    ProjectsPage["src/app/projects/page.tsx"] --> Showcase
    Showcase --> Lib["src/shared/lib/urls.ts"]
    Showcase --> SharedUI["src/shared/ui (index.ts)"]
    Timeline --> SharedUI
```

- **Showcase (`src/modules/showcase/ui/`):**
  - `project-card.tsx`: Concise visual card showing `next/image` thumbnail, completion period (`endDate`), title, single-sentence summary (`<= 28` words), and up to `4` tech chips (`R1`, `R5`). Validates `project.link` with `sanitizeExternalHref`: when `null`, omits the external anchor and renders a non-clickable card container (`R4`).
  - `showcase-gallery.tsx`: `'use client'` gallery with stack filter pills (`All`, `WordPress`, `Frontend & JS`, `HTML & CSS`) using `aria-pressed`, GSAP `Flip` transition (`duration: 0.35s`, `<= 450ms`; bypassed immediately under `prefers-reduced-motion: reduce`), and an explicit empty-state fallback (`R2`, `R6`). Also renders a compact `featured` mode (top 4 projects + `All Projects` link) for `src/app/page.tsx`.
  - Dataset alignment: tighten the two 30–32 word summaries in `src/assets/projects.json` (`atroly` and `besomoy`) to `<= 28` words so every shipped record obeys `0002.R5`.
- **Skill Timeline (`src/modules/timeline/ui/skill-timeline.tsx`):**
  - `'use client'` interactive panel pairing a single active milestone spotlight (step badge, icon, date, title, summary, proportional progress track `Feb 2023` to `Present`, and `Previous` / `Next` step controls) with a 9-node chronological grid (`role="tablist"` / `role="tab"`, `aria-selected`, keyboard arrow stepping) (`R3`, `R6`).

## Entry points and surfaces

| Entry point | Surface | Input → Command | Action or Query | Response | Requirements |
| --- | --- | --- | --- | --- | --- |
| `GET /` (`src/app/page.tsx`) | Public Static Pages | None | `getProjects().slice(0, 4)`, `getMilestones()` | Featured Showcase + Skill Timeline | R1, R3, R4, R5, R6 |
| `GET /projects` (`src/app/projects/page.tsx`) | Public Static Pages | None | `getProjects()` | Filterable Showcase Gallery | R1, R2, R4, R5, R6 |

## Failure modes

- **Unsafe project URL (`javascript:`, `data:`):** `sanitizeExternalHref` returns `null`; `ProjectCard` renders the card without an `<a>` tag so no executable link is emitted (`R4`).
- **Empty filter match:** Renders an explicit empty-state panel with a reset trigger (`Show all projects`) (`R2`).

## Risks and alternatives

- **GSAP `Flip` under jsdom / reduced motion:** Check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` before invoking `Flip.getState`/`Flip.from` so state updates synchronously (`0ms`) when reduced motion is active or in unit test environments (`R6`).
