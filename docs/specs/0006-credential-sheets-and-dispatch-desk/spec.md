# 0006: Print-First Credential Sheets and Structured Dispatch Desk

- **Status:** Draft
- **Owner:** Shakil Nawaz
- **App(s) / module(s):** Credential Sheets, Dispatch Desk, Cloudflare Mail Relay
- **Design:** [`design.md`](design.md) <!-- written after spec is Approved -->
- **Acceptance scenarios:** below
- **Related:** [`2026 Redesign Plan`](../../plans/portfolio_redesign_plan_shakilnwz_2026.md) · [`Glossary`](../../reference/glossary.md) · [`0004`](../0004-monograph-shell-and-harmonic-stage/spec.md) · supersedes Credential Sheets and Inquiry Form scope of `0003` upon implementation

## Problem

Recruiters, hiring managers, and prospective clients need two frictionless conversion paths: clean A4-proportioned Credential Sheets (résumé and short/long bio) that print without dark-mode contrast jumps or WebGL overhead, and a structured Dispatch Desk that lets Visitors either copy direct contact details in one click or submit a topic-scoped, spam-hardened inquiry through the Cloudflare Mail Relay.

## Actors

- **Visitor** — previews and prints or saves A4 Credential Sheets, copies plain-text bio or direct email, or submits a validated inquiry via the Dispatch Desk.

## Requirements

### R1 — Isolated Zero-WebGL A4 Credential Sheets on Screen and Print

The Credential Sheets (résumé and bio documents) shall load zero WebGL or animation runtimes, preview inside a centered A4 paper frame on screen paired with a non-printable utility bar (`Print / Save A4 PDF`, return link, and plain-text bio copy on the bio document), and print on A4 portrait sheets with crisp dark ink on `#FFFFFF` white, zero clipped overflow containers, zero orphan headings, and complete suppression of site chrome and utility controls.

[NEEDS CLARIFICATION: Should Credential Sheets keep the formal Portrait photograph or present purely typographic A4 documents?]

[NEEDS CLARIFICATION: Confirm updated 2026 résumé content (Genforge LLC role bullets and any legacy items to trim so the résumé stays within 1-2 A4 pages and bio fits strictly on 1 A4 page).]

```gherkin
Scenario: Credential Sheet prints cleanly as isolated A4 document
  Given a Visitor opens either Credential Sheet
  When print media emulation is active
  Then the Monograph Shell header, footer, and print utility bar are hidden
  And content renders dark ink on pure white A4 pages without clipped overflow or orphan section headings

Scenario: Credential Sheets isolate zero WebGL or GSAP code
  Given the production static build completes
  When built assets for Credential Sheet routes are inspected
  Then zero WebGL renderer or GSAP runtime modules are referenced
```

### R2 — Copy Plain Bio and Direct Email with Live Announcements

When a Visitor activates the plain-bio copy control on the bio Credential Sheet or the copy-email control on the Dispatch Desk, the system shall copy the text to the clipboard and announce confirmation via an accessible live region.

```gherkin
Scenario: Copying email on the Dispatch Desk announces confirmation politely
  Given a Visitor is on the Dispatch Desk
  When the Visitor activates the copy email control
  Then the email address is copied to the clipboard
  And a polite live region confirms the copy action
```

### R3 — Dispatch Desk Structured Client Validation and Honeypot Submission

The Dispatch Desk shall provide direct contact links, Dhaka UTC+6 local time, and an inquiry form with required `Name`, `Email`, `Topic` selection (`Engineering Role`, `Project Build`, `Technical Advisory`, `General`), required `Message`, and a visually offscreen honeypot field; when submitted with invalid or incomplete data, the system shall block network transmission, mark invalid controls with linked accessible error descriptions, and move focus to the first invalid field.

```gherkin
Scenario: Incomplete or invalid Dispatch Desk submission blocks network request
  Given a Visitor is on the Dispatch Desk with missing required fields or invalid email
  When the Visitor activates the submit control
  Then no request is sent to the Cloudflare Mail Relay
  And the first invalid control receives focus with invalid-state attribution and linked error text
```

### R4 — Cloudflare Mail Relay Contract Parity and Upstream Error Handling

When a valid Dispatch Desk submission posts JSON to the Cloudflare Mail Relay, the relay shall enforce POST-only method handling, validate `name`, `email`, `topic`, `message`, and honeypot suppression consistently with client schema rules, dispatch email using server-side environment credentials only, and surface persistent success or error feedback in the UI without clearing typed inputs on upstream failure.

```gherkin
Scenario: Valid inquiry handles upstream relay refusal without losing Visitor input
  Given all required Dispatch Desk fields contain valid values
  And the Cloudflare Mail Relay returns an error status
  When the Visitor submits the form
  Then an explicit error status panel informs the Visitor
  And the Visitor's entered form values remain intact for retry

Scenario: Non-POST request or honeypot-filled payload is rejected cleanly
  Given an automated client sends a non-POST request or fills the hidden honeypot field
  When the Cloudflare Mail Relay processes the request
  Then the relay rejects non-POST methods with status 405 and suppresses spam without sending email
```

## Non-functional requirements

| ID | Requirement | Target | How it is measured |
| --- | --- | --- | --- |
| R5 | A4 print pagination discipline | Bio fits strictly `1` A4 page; Résumé fits `1-2` A4 pages with `14mm 16mm` margins and `break-inside: avoid` | Chromium Print-to-PDF layout check |
| R6 | Secret isolation across client bundles | `0` occurrences of mail API keys or private recipient/sender secrets in static client output | Static bundle grep & Cloudflare function boundary test |
| R7 | Accessible form state announcements | `aria-invalid`, `aria-describedby`, disabled submitting state, and live-region status panel verified on submit/refusal | Testing Library + Playwright assertion |

## Out of scope

- User authentication, saved inquiries database, or client-side message history.
- File upload attachments on the Dispatch Desk.
- Interactive WebGL or GSAP animations on Credential Sheets.

## Clarifications

| Date | Question | Answer | By |
| --- | --- | --- | --- |
| 2026-11-28 | Should Credential Sheets keep the formal Portrait photograph? | `[NEEDS CLARIFICATION: Confirm whether Portrait remains on Credential Sheets or becomes purely typographic A4.]` | Open |
| 2026-11-28 | What exact 2026 résumé/bio updates should be included or trimmed? | `[NEEDS CLARIFICATION: Confirm Genforge LLC bullets and any legacy items to trim for 1-2 page Résumé / 1-page Bio fit.]` | Open |

## Change log

| Date | Change | Requirements | Approved by |
| --- | --- | --- | --- |
