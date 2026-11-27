# 0003: Profile, Printable Credentials, and Accessible Inquiry

- **Status:** Approved
- **Owner:** Shakil Nawaz
- **App(s) / module(s):** About Profile, Credential Sheets (Résumé & Bio-Data), Articles List, Inquiry Form
- **Design:** to be drafted after owner approval
- **Acceptance scenarios:** below
- **Related:** [`Next.js Rethink Plan`](../../plans/nextjs-rethink.md) · [`Glossary`](../../reference/glossary.md)

## Problem

Recruiters and collaborators need clear background context, clean A4 printable Credential Sheets with a Portrait photograph, technical writing links, and a reliable Inquiry Form hosted seamlessly on Cloudflare Pages, while keeping the Portrait completely off the Landing Canvas.

## Actors

- **Visitor** — reads concise background context, prints clean A4 Credential Sheets, visits external articles, and submits messages cleanly via Cloudflare Pages.

## Requirements

### R1 — Portrait Exclusivity Across Views

The system shall display the formal Portrait photograph on About and Credential Sheet screens only, never on the Landing Canvas, Showcase, Articles, or Inquiry screens.

```gherkin
Scenario: Portrait is visible on About and Credential Sheets and absent elsewhere
  Given a Visitor visits About and Credential Sheet screens
  Then the formal Portrait loads with non-zero image dimensions
  When the Visitor visits Landing Canvas, Showcase, or Inquiry screens
  Then zero Portrait photographs appear
```

### R2 — Clean Light-Ink A4 Print Output

While printing Credential Sheets, all sticky chrome and background 3D stages shall remain hidden, smooth-scroll wrappers shall collapse cleanly, and content shall render crisp dark ink over `#FFFFFF` white across A4 columns without awkward page splits inside sections.

```gherkin
Scenario: Print stylesheet switches Credential Sheet from black glass to crisp light A4
  Given a Visitor opens a Credential Sheet screen
  When print media emulation is active
  Then Identity Bar and background 3D stage elements are hidden
  And content renders with dark ink on white background without clipped page overflow
```

### R3 — Inquiry Form Accessible Client Validation and Cloudflare Relay Submission

When a Visitor submits an incomplete or invalid Inquiry Form, the system shall refuse network transmission, apply invalid-state attributes and live error messages linked via accessible descriptions, and move focus to the first invalid control; valid input shall post JSON cleanly to the Cloudflare Pages mail relay endpoint and surface explicit status feedback on success or upstream refusal.

```gherkin
Scenario: Empty inquiry submission blocks request and moves focus to first invalid field
  Given a Visitor is on the Inquiry screen with blank required fields
  When the Visitor activates the send control
  Then no network request is sent
  And the name control receives keyboard focus with invalid-state attribution linked to its error text

Scenario: Valid submission handles upstream refusal gracefully
  Given all Inquiry Form fields contain valid values
  And the Cloudflare mail endpoint returns a non-success status
  When the Visitor submits the form
  Then an explicit error toast notifies the Visitor without clearing typed form inputs
```

### R4 — Route-Synchronized Browser Titles

When a Visitor navigates between any routes, the browser document title shall update promptly to identify the active view followed by Shakil Nawaz without em-dashes or legacy branding phrases.

```gherkin
Scenario: Navigating updates browser document title cleanly
  Given a Visitor navigates from the Landing Canvas to About
  Then the browser document title reads About | Shakil Nawaz without em-dashes
```

## Non-functional requirements

| ID | Requirement | Target | How it is measured |
| --- | --- | --- | --- |
| R5 | Image load reliability | Portrait and article thumbnails render with `naturalWidth > 0` across viewports | Playwright image assertion |
| R6 | Accessible error announcements | Live region announcement + `aria-describedby` + `aria-invalid` updates on validation refusal | Testing Library + Playwright assertion |
| R7 | Zero secret leakage | Email keys remain strictly inside server-side Cloudflare Pages environment variables and never enter client JS bundles | Static bundle check & Cloudflare function boundary test |

## Out of scope

- User sign-in or authentication workflows.
- Client-side comments on articles.

## Clarifications

| Date | Question | Answer | By |
| --- | --- | --- | --- |
| 2026-11-27 | Confirm production deployment target and Inquiry Form transport endpoint. | Site deploys to Cloudflare Pages on merge to `main`, reusing the existing Cloudflare Pages Resend function endpoint for `/api/contact`. | Shakil Nawaz |

## Change log

| Date | Change | Requirements | Approved by |
| --- | --- | --- | --- |
| 2026-11-28 | Spec approved for phased Next.js rethink build ("commit then do phase by pshase") | R1–R7 | Shakil Nawaz |
