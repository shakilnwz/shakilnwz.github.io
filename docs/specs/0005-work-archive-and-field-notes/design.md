# 0005: Tiered Work Archive and Field Notes — design

How [`spec.md`](spec.md) is built. Never adds behaviour beyond the spec. Every section names the requirement IDs it serves.

- **Status:** Approved
- **Stack profile(s):** [`stack-nextjs.md`](../../conventions/stack-nextjs.md) · [`stack-react.md`](../../conventions/stack-react.md)
- **ADRs:** [`ADR-0001`](../../adr/0001-nextjs-app-router-rethink.md) · [`ADR-0002`](../../adr/0002-project-shape-and-modules.md) · [`ADR-0003`](../../adr/0003-obsidian-architectural-redesign-and-contained-stage.md)

## Constitution check

| Convention | Section | How this design meets it |
| --- | --- | --- |
| `architecture.md` | Modules · Surfaces | `src/modules/showcase/` owns tiered project schemas, Flagship Dossier UI, and Production Archive filter ledger behind `index.ts`; `src/modules/writing/` owns discriminated Field Note schemas, ledger UI, and local note detail view behind `index.ts`. |
| `frontend.md` | Ownership · Behaviour | Native `<details>`/`<summary>` or accessible `aria-expanded` disclosure inside Flagship Dossiers (`R1`, `R7`); `sanitizeExternalHref` gates every external link before rendering `<a href>` (`R3`); explicit empty fallback when a filter yields zero rows (`R2`). |
| `stack-nextjs.md` | Static export · Typed routes | `src/app/articles/[slug]/page.tsx` exports `generateStaticParams()` and `dynamicParams = false` (`R4`, `R5`); `src/app/projects/page.tsx` and `src/app/articles/page.tsx` read data server-side with zero `three` imports. |
| `stack-react.md` | Schemas · Naming | Zod v4 schemas (`ProjectEntrySchema`, `FieldNoteEntrySchema`) live in each owning module's `schemas.ts`; stable identity keys (`slug` / `id`) on filtered rows. |

## Placement

```mermaid
flowchart LR
    ProjectsPage["src/app/projects/page.tsx"] --> Showcase["src/modules/showcase (index.ts)"]
    ArticlesPage["src/app/articles/page.tsx"] --> Writing["src/modules/writing (index.ts)"]
    ArticleDetail["src/app/articles/[slug]/page.tsx"] --> Writing
    Showcase --> Urls["src/shared/lib/urls.ts"]
    Showcase --> SharedUI["src/shared/ui (index.ts)"]
    Writing --> Urls
    Writing --> SharedUI
```

- **Showcase (`src/modules/showcase/`):**
  - `schemas.ts`: Defines Zod v4 discriminated schema separating `tier: 'flagship'` (with `context`, `architectureDecision`, `outcome`, `technicalSpec` bullets/tradeoffs) and `tier: 'archive'` (with `year`, `discipline`: `'frontend-ui' | 'wordpress-cms' | 'refactor-perf'`, `takeaway`, `tags`, `link`). Excludes `freeCodeCamp` RWD (`R1`, `R6`).
  - `ui/flagship-dossier.tsx`: Asymmetric `4/8` hairline row (`#09090B` metadata column | `#000000` engineering narrative) with native `<details>` Technical Specification disclosure (`R1`, `R7`).
  - `ui/production-archive.tsx`: `'use client'` filterable ledger with sharp `rounded-[2px]` tabular discipline buttons (`All`, `Frontend & UI`, `WordPress & CMS`, `Refactor & Perf`), live match counts, cobalt active styling (`#0E2F73` fill / `#7287FD` border), `sanitizeExternalHref` link gating, and an explicit empty-state fallback (`R2`, `R3`, `R7`).
- **Writing (`src/modules/writing/`):**
  - `schemas.ts`: Discriminated union on `kind`: `'note'` (`slug`, `date`, `title`, `topicTag`, `readTime`, `summary`, `sections`) and `'external'` (`date`, `title`, `topicTag`, `source`, `readTime`, `summary`, `href`) (`R4`, `R6`).
  - `data.ts`: Launch inventory of 3 concise static local engineering notes (300–500 words each) plus the verified LinkedIn Deno + Vite + Tailwind v4 article (`R4`).
  - `ui/field-notes-ledger.tsx` & `ui/field-note-article.tsx`: Typographic row ledger linking local notes via typed `<Link href={...}>` and external notes via `sanitizeExternalHref`-checked `<a target="_blank" rel="noopener noreferrer">` (`R3`, `R4`).
- **Dynamic Static Route (`src/app/articles/[slug]/page.tsx`):**
  - Implements `generateStaticParams()` returning all `kind: 'note'` slugs and `export const dynamicParams = false` (`R4`, `R5`). Calls `notFound()` if a slug is missing during direct render (`R5`).

## Entry points and surfaces

| Entry point | Surface | Input → Command | Action or Query | Response | Requirements |
| --- | --- | --- | --- | --- | --- |
| `GET /projects` (`src/app/projects/page.tsx`) | Public Static Pages | None | `getFlagshipDossiers()`, `getArchiveProjects()` | Flagship Dossiers + Filterable Archive | R1, R2, R3, R6, R7 |
| `GET /articles` (`src/app/articles/page.tsx`) | Public Static Pages | None | `getFieldNotes()` | Typographic Field Notes index | R3, R4, R6 |
| `GET /articles/[slug]` (`src/app/articles/[slug]/page.tsx`) | Public Static Pages | `params.slug` | `getLocalFieldNoteBySlug(slug)` | Static note page or `notFound()` | R4, R5, R6 |

## Failure modes

- **Unsafe URL in data:** `sanitizeExternalHref` returns `null`; external action omits `href` and renders plain text badge (`R3`).
- **Unknown `/articles/[slug]`:** `dynamicParams = false` prevents un-enumerated static paths in `./out` and `notFound()` triggers `src/app/not-found.tsx` cleanly (`R5`).
- **Zero-match filter state:** Renders an empty-state architectural row with a `Reset Filter` button (`R2`).

## Risks and alternatives

- **Static TypeScript notes vs. MDX:** Authoring 3 concise static engineering notes as Zod-validated TypeScript records keeps dependencies zero-overhead and guarantees `output: 'export'` type safety without compiler plugins (`R4`, `R6`).
