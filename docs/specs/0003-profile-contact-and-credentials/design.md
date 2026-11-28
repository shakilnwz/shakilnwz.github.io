# 0003: Profile, Printable Credentials, and Accessible Inquiry — design

How [`spec.md`](spec.md) is built. Never adds behaviour beyond the spec. Every section names the requirement IDs it serves.

- **Status:** Approved
- **Stack profile(s):** [`stack-nextjs.md`](../../conventions/stack-nextjs.md) · [`stack-react.md`](../../conventions/stack-react.md)
- **ADRs:** [`ADR-0001`](../../adr/0001-nextjs-app-router-rethink.md) · [`ADR-0002`](../../adr/0002-project-shape-and-modules.md)

## Constitution check

| Convention | Section | How this design meets it |
| --- | --- | --- |
| `architecture.md` | Modules · Surfaces | `src/modules/profile/` owns About, Résumé, and Bio-Data views; `src/modules/writing/` owns `ArticlesList`; `src/modules/inquiry/` owns `ContactForm` + `/api/contact` client transport. `functions/api/contact.js` owns the Cloudflare Pages mail relay surface. |
| `security.md` / `coding.md` | Untrusted input · Errors | Client validates with `ContactFormSchema`; `functions/api/contact.js` enforces matching field bounds server-side, escapes HTML, and returns generic 500 error messages without exposing `err.message` or `RESEND_API_KEY`. |
| `frontend.md` | Behaviour · Accessibility | Accessible form validation uses `:user-invalid` / `aria-invalid` sync (`aria-invalid="false"` initially, `true` after interaction/submit), `aria-describedby` linked only while invalid, polite live announcements, focus move to first invalid field, and explicit status feedback. |

## Placement

```mermaid
flowchart LR
    About["src/app/about/page.tsx"] --> Profile["src/modules/profile (index.ts)"]
    Resume["src/app/resume/page.tsx"] --> Profile
    Resume --> Showcase["src/modules/showcase (index.ts)"]
    Bio["src/app/bio/page.tsx"] --> Profile
    Articles["src/app/articles/page.tsx"] --> Writing["src/modules/writing (index.ts)"]
    Home["src/app/page.tsx"] --> Writing
    Contact["src/app/contact/page.tsx"] --> Inquiry["src/modules/inquiry (index.ts)"]
    Inquiry --> Relay["functions/api/contact.js (POST /api/contact)"]
```

- **About & Credential Sheets (`src/modules/profile/ui/`):**
  - `about-view.tsx`: Renders the formal Portrait (`avatar-formal.webp` via `next/image`), concise biography, links to `/resume`, `/bio`, `/projects`, technical stack, interests, and experience (`R1`, `R5`).
  - `resume-sheet.tsx` & `biodata-sheet.tsx`: Render light-ink A4 print layouts (`@media print` rules in `src/app/globals.css`, `print:hidden` on `IdentityBar`, `SiteFooter`, `StageCanvas`, and print triggers), formal Portrait (`R1`, `R2`, `R5`), and `window.print()` button. Note: `ResumeSheet` takes `featuredProjects` passed from `src/app/resume/page.tsx` so `profile` does not import `showcase`.
- **Writing (`src/modules/writing/ui/article-card.tsx`):**
  - Renders article thumbnail (`deno-vite.webp` via `next/image`, `naturalWidth > 0`), date, title, summary, and `sanitizeExternalHref`-checked external anchor (`R5`).
- **Inquiry Form (`src/modules/inquiry/ui/contact-form.tsx` + `functions/api/contact.js`):**
  - `'use client'` form validating inputs with `ContactFormSchema` (`noValidate` on `<form>` with deterministic `aria-invalid` state `"false"`/`"true"`, `aria-describedby` referencing the field error ID only when invalid, single polite `aria-live` announcer, and `.focus()` on the first invalid control on failed submit) (`R3`, `R6`).
  - On valid submit, calls `submitContactInquiry(command)` -> `POST /api/contact`; preserves typed input values on upstream refusal (`ok: false`) and clears only on `{ ok: true }` (`R3`).
  - Updates `functions/api/contact.js` to validate length bounds (`name >= 2 && <= 120`, `message >= 10 && <= 2000`), log unexpected exceptions via `console.error`, and return generic error text without `err.message` (`R7`, resolving Architecture/Operations findings `SF1` & `OP2`).
- **Route Titles (`src/app/*/page.tsx`):**
  - Every route exports Next.js `Metadata` `title` (`About`, `Articles`, `Biodata`, `Contact`, `Projects`, `Resume`) inherited into `template: '%s | Shakil Nawaz'` (`src/app/layout.tsx:15`) (`R4`).

## Entry points and surfaces

| Entry point | Surface | Input → Command | Action or Query | Response | Requirements |
| --- | --- | --- | --- | --- | --- |
| `GET /about`, `/resume`, `/bio` | Public Static Pages | None | `getBiodataContent()`, `getResumeContent()` | Static HTML + A4 print CSS | R1, R2, R4, R5 |
| `GET /articles` | Public Static Pages | None | `getArticles()` | Article cards | R4, R5 |
| `GET /contact` | Public Static Pages | None | — | Accessible Inquiry Form | R3, R4, R6 |
| `POST /api/contact` | Inquiry Mail Relay | JSON `{ name, email, message }` | `onRequestPost` (`functions/api/contact.js`) | `{ success: true, message }` or `{ error }` | R3, R7 |

## Contracts

- `POST /api/contact` request body matches `ContactFormSchema` (`src/modules/inquiry/schemas.ts:3-15`).
- `POST /api/contact` response body matches `ContactResponseSchema` (`src/modules/inquiry/schemas.ts:19-29`).

## Failure modes

- **Blank/invalid inquiry submit:** Client refuses `fetch`, sets `aria-invalid="true"` + `aria-describedby`, announces error, and focuses the first invalid field (`R3`, `R6`).
- **Upstream 4xx/5xx or network error:** Form surfaces an explicit error status notification (`role="alert"`/`role="status"`) and retains all typed form inputs (`R3`).
- **Missing `RESEND_API_KEY` or Resend failure:** `functions/api/contact.js` returns 500/502 JSON without exposing secrets or raw stack/exception details (`R7`).

## Risks and alternatives

- **Cross-module dependency for Résumé projects:** Passing `projects={getProjects().slice(0, 2)}` from `src/app/resume/page.tsx` into `ResumeSheet` keeps `src/modules/profile/` completely decoupled from `src/modules/showcase/`.
