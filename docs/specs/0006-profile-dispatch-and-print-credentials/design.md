# 0006: Engineering Profile, Structured Dispatch Desk, and Light A4 Credential Sheets — design

How [`spec.md`](spec.md) is built. Never adds behaviour beyond the spec. Every section names the requirement IDs it serves.

- **Status:** Approved
- **Stack profile(s):** [`stack-nextjs.md`](../../conventions/stack-nextjs.md) · [`stack-react.md`](../../conventions/stack-react.md)
- **ADRs:** [`ADR-0001`](../../adr/0001-nextjs-app-router-rethink.md) · [`ADR-0002`](../../adr/0002-project-shape-and-modules.md) · [`ADR-0003`](../../adr/0003-obsidian-architectural-redesign-and-contained-stage.md)

## Constitution check

| Convention | Section | How this design meets it |
| --- | --- | --- |
| `architecture.md` | Modules · Surfaces | `src/modules/profile/` absorbs career trajectory (`src/modules/timeline/` retired per `ADR-0003`) and owns About, Resume, Bio, Telemetry, and Capabilities data behind `index.ts`; `src/modules/inquiry/` owns Dispatch Desk UI, `ContactFormSchema`, and `/api/contact` client transport; `functions/api/contact.js` owns the Cloudflare mail relay surface. |
| `security.md` / `coding.md` | Untrusted input · Credentials | Shared Zod v4 validation (`ContactFormSchema`) enforces `name`, `email`, `topic`, `message`, and `website` honeypot; `functions/api/contact.js` mirrors validation server-side, returns `405` for non-POST methods, silently drops honeypot submissions without calling Resend, escapes HTML, and never leaks `RESEND_API_KEY` or stack traces (`R3`, `R7`). |
| `frontend.md` | Ownership · Behaviour · Accessibility | Deterministic `aria-invalid` / `aria-describedby` bindings, focus transfer to first invalid input, `<fieldset>`/`<legend>` radio group for `topic`, polite `aria-live` copy & validation feedback, zero `three`/`gsap` imports on `/resume` and `/bio` (`R2`, `R3`, `R5`). |

## Placement

```mermaid
flowchart LR
    About["src/app/about/page.tsx"] --> Profile["src/modules/profile (index.ts)"]
    Resume["src/app/resume/page.tsx"] --> Profile
    Resume --> Showcase["src/modules/showcase (index.ts)"]
    Bio["src/app/bio/page.tsx"] --> Profile
    Profile --> SharedUI["src/shared/ui (index.ts)"]
    Contact["src/app/contact/page.tsx"] --> Inquiry["src/modules/inquiry (index.ts)"]
    Inquiry --> Relay["functions/api/contact.js (POST /api/contact)"]
```

- **Profile & Career Trajectory (`src/modules/profile/`):**
  - Consolidates `CareerTrajectory` (3 reverse-chronological entries: `2026–Present: Frontend Developer, Genforge LLC`; `2023–2026: Independent Web & WordPress Engineer`; `2017–2022: Senior QA Inspector & BSc Physics`), `OperatingPrinciples`, `CapabilitiesLedger`, and `PracticeTelemetry` (`R1`).
  - `ui/about-view.tsx`: Renders `public/images/avatar-formal.webp` (`next/image`, `naturalWidth > 0`), biographical positioning, `CareerTrajectory`, operating principles, and links to `/resume` & `/bio` (`R1`, `R6`).
- **Isolated Light A4 Credential Sheets (`src/app/resume/page.tsx`, `src/app/bio/page.tsx`, `src/modules/profile/ui/`):**
  - `resume-sheet.tsx` & `biodata-sheet.tsx`: Wrap printable content inside a shared `PrintSheet` architectural frame (`#FFFFFF` A4 `max-w-[210mm]` sheet centered on `#09090B` screen surround) displaying `EmblemMark` (`variant="brand"`, `#0E2F73` + `#7287FD`), `avatar-formal.webp`, non-printable utility bar (`Print / Save A4 PDF`, `Copy Plain Bio` on `/bio`, `← Return to Site`), and `@media print` `@page { size: A4 portrait; margin: 14mm 16mm; }` rules with `break-inside: avoid` and `break-after: avoid` (`R2`, `R5`, `R6`). Zero `three`, `GLTFLoader`, or `gsap` imports (`R5`).
- **Dispatch Desk & Inquiry Relay (`src/modules/inquiry/` & `functions/api/contact.js`):**
  - `schemas.ts`: Zod v4 `ContactTopicSchema` (`'Engineering Role' | 'Project Build' | 'Technical Advisory' | 'General'`), `ContactFormSchema` (`name`, `email`, `topic`, `message`, `website` optional honeypot string), and `ContactResponseSchema`.
  - `ui/dispatch-desk.tsx` & `ui/contact-form.tsx`: `5/7` matte hairline split (`#09090B` copyable email + `CopyButton` + GitHub/LinkedIn + Dhaka `UTC+6` clock | `#000000` accessible form with `#F87171` inline errors, offscreen `website` input with `tabIndex={-1}` / `aria-hidden="true"`, and `#0E2F73` submit button) (`R3`).
  - `functions/api/contact.js`: Add `onRequest(context)` guard returning `405` JSON for non-POST methods (`Allow: POST`), validate `topic` against the allowed enum, silently return `200 { success: true }` without invoking Resend when `website` is non-empty, include `Topic` in formatted HTML email, and preserve generic `500`/`502` error handling (`R3`, `R7`).
- **Route Metadata (`src/app/*/page.tsx`):**
  - Export typed `Metadata` `title` per route inheriting `template: '%s | Shakil Nawaz'` (`src/app/layout.tsx`) without em-dashes (`R4`).

## Entry points and surfaces

| Entry point | Surface | Input → Command | Action or Query | Response | Requirements |
| --- | --- | --- | --- | --- | --- |
| `GET /about` (`src/app/about/page.tsx`) | Public Static Pages | None | `getAboutProfile()`, `getCareerTrajectory()` | Engineering narrative + Portrait + Trajectory | R1, R4, R6 |
| `GET /resume`, `/bio` (`src/app/{resume,bio}/page.tsx`) | Printable Credential Sheets | None | `getResumeContent()`, `getBiodataContent()` | Isolated light A4 sheets + Emblem (`brand`) | R2, R4, R5, R6 |
| `GET /contact` (`src/app/contact/page.tsx`) | Public Static Pages | None | Static contact metadata | `5/7` Dispatch Desk + Inquiry Form | R3, R4 |
| `POST /api/contact` (`functions/api/contact.js`) | Inquiry Mail Relay | JSON `{ name, email, topic, message, website }` | `onRequest` (`405` non-POST) / `onRequestPost` | `{ success: true, message }` or `{ error }` | R3, R7 |

## Contracts

- `POST /api/contact` request payload matches `ContactFormSchema` (`name`, `email`, `topic`, `message`, `website`) in `src/modules/inquiry/schemas.ts`.
- `POST /api/contact` response payload matches `ContactResponseSchema` (`{ success: true, message }` or `{ error }`).

## Failure modes

- **Invalid Inquiry Form submit:** Refuses `fetch`, populates `aria-invalid="true"` + `aria-describedby`, updates polite `aria-live` region, and moves focus to first invalid field (`R3`).
- **Honeypot populated:** Returns `{ success: true }` early without forwarding to `https://api.resend.com/emails` (`R3`).
- **Non-POST request to `/api/contact`:** Returns `405 Method Not Allowed` with `Allow: POST` (`R7`).
- **Upstream Resend error:** Returns `502` JSON; client displays status message and retains all entered inputs (`R3`, `R7`).

## Risks and alternatives

- **Silent 200 on honeypot vs. 400 error:** Returning `{ success: true }` silently avoids signaling automated bots that the honeypot triggered while preventing Resend quota burn (`R3`).
