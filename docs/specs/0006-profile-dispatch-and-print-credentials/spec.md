# 0006: Engineering Profile, Structured Dispatch Desk, and Light A4 Credential Sheets

- **Status:** In progress
- **Owner:** Shakil Nawaz
- **App(s) / module(s):** About Profile, Career Trajectory, Credential Sheets, Dispatch Desk & Inquiry Form
- **Design:** [`design.md`](design.md)
- **Acceptance scenarios:** below
- **Related:** [`2026 Redesign Plan`](../../plans/portfolio_redesign_plan_shakilnwz_2026.md) · [`ADR-0003`](../../adr/0003-obsidian-architectural-redesign-and-contained-stage.md) · [`Glossary`](../../reference/glossary.md) · Supersedes `0003` upon approval and implementation

## Problem

An engineering portfolio needs an authoritative biographical profile without junior "currently learning" skill timelines, clean A4 printable Credential Sheets featuring the brand Emblem and formal Portrait, and a structured Dispatch Desk with topic triage, direct copyable contact details, and spam protection hosted cleanly on Cloudflare Pages.

## Actors

- **Visitor** — verifies career background and engineering principles, copies or prints light A4 Credential Sheets, and sends scoped inquiries cleanly via the Dispatch Desk.

## Requirements

### R1 — Engineering Profile with Career Trajectory and Exclusive Portrait Placement

The About view shall present a concise biographical thesis connecting Physics modeling, Quality Assurance discipline, independent commercial delivery, and current work as Frontend Developer at Genforge LLC, accompanied by a reverse-chronological three-row Career Trajectory (excluding "Currently learning" widgets), concrete operating principles, and links to Credential Sheets; the formal Portrait photograph shall render exclusively inside About and Credential Sheets and never on the Homepage, Work Archive, Field Notes, or Dispatch Desk.

```gherkin
Scenario: About presents three-row Career Trajectory and exclusive Portrait placement
  Given a Visitor visits About and Credential Sheets
  Then the three-row reverse-chronological Career Trajectory renders without junior learning badges
  And the formal Portrait loads with non-zero dimensions
  When the Visitor navigates to Homepage, Work Archive, Field Notes, or Dispatch Desk
  Then zero Portrait photographs appear on those views
```

### R2 — Isolated Light A4 Credential Sheets with Brand Emblem

Credential Sheets shall render without 3D graphics or animation runtimes inside a centered light A4 paper sheet over a matte dark surround on screen, displaying the light-surface Deep Cobalt Navy and Periwinkle Indigo Emblem, a print action, and a plain-bio copy control (on the Bio view); while printing, Site Header, Site Footer, and utility controls shall remain hidden and content shall render dark ink on pure white A4 paper without orphaned headings or mid-block page breaks.

```gherkin
Scenario: Credential Sheets present framed light A4 preview and print cleanly
  Given a Visitor opens the Resume or Bio Credential Sheet
  Then the light A4 sheet renders with the Deep Cobalt Navy and Periwinkle Indigo Emblem and zero 3D engine code
  When print media emulation is active
  Then Site Header, Site Footer, and utility triggers are hidden
  And content renders crisp dark ink on white A4 paper without clipped overflow
```

### R3 — Structured Dispatch Desk with Accessible Validation, Topic Selection, and Honeypot

The Dispatch Desk shall pair direct contact metadata (one-click copyable email with polite status announcement, external profile links, Dhaka UTC+6 time, and response expectations) with an Inquiry Form containing required name, email, accessible topic selection (`Engineering Role`, `Project Build`, `Technical Advisory`, `General`), message with character guidance, and an offscreen spam honeypot field; when submitted with invalid input, the system shall block network transmission, set invalid and error-description bindings, announce errors politely, and move focus to the first invalid control; when submitted with a populated honeypot, the relay shall suppress mail dispatch cleanly; when submitted with valid input, the system shall post JSON to the mail relay and present persistent success or upstream-failure status without clearing typed inputs on refusal.

```gherkin
Scenario: Invalid Inquiry Form submission blocks request and moves focus to first invalid field
  Given a Visitor opens the Dispatch Desk with blank required fields
  When the Visitor submits the Inquiry Form
  Then no network request is sent
  And the name field receives keyboard focus with invalid-state attribution linked to its error text

Scenario: Populated honeypot field suppresses upstream mail delivery
  Given an automated submission populates the hidden honeypot field
  When the Dispatch Desk or mail relay evaluates the payload
  Then no email dispatch call is made to the upstream provider

Scenario: Upstream mail relay failure retains entered values and displays error status
  Given valid name, email, topic, and message values are entered
  And the mail relay returns an upstream error response
  When the Visitor submits the Inquiry Form
  Then a visible error status message informs the Visitor while all typed inputs remain intact
```

### R4 — Route-Synchronized Browser Titles

When a Visitor navigates between any views, the browser document title shall update promptly to identify the active view followed by `Shakil Nawaz` without em-dashes or legacy branding phrases.

```gherkin
Scenario: Navigating updates browser document title cleanly
  Given a Visitor navigates from the Homepage to About or Field Notes
  Then the browser document title identifies the active section followed by Shakil Nawaz without em-dashes
```

## Non-functional requirements

| ID | Requirement | Target | How it is measured |
| --- | --- | --- | --- |
| R5 | Credential Sheet runtime isolation | `0` bytes of 3D engine or animation runtime chunks loaded on Resume or Bio views | Build output chunk inspection |
| R6 | Portrait load reliability | Formal Portrait renders with `naturalWidth > 0` across About and Credential Sheets | Playwright image assertion |
| R7 | Secret boundary and HTTP method guard | `0` email credentials in client JS bundles; non-POST requests rejected with HTTP `405` | Static bundle check and Cloudflare function unit test |

## Out of scope

- User accounts, login flows, or database storage of inquiries.
- Client-side comment sections on Field Notes.
- Dark-surface printed PDF styling.

## Clarifications

| Date | Question | Answer | By |
| --- | --- | --- | --- |
| 2026-11-29 | How should Resume and Bio sheets treat the existing light print palette and brand Emblem? | Keep crisp light A4 paper sheets (`#FFFFFF` / `#111827` / `#0E2F73`) resting on `#09090B` surround on screen, displaying the canonical `#0E2F73` + `#7287FD` Emblem. | Shakil Nawaz |

## Change log

| Date | Change | Requirements | Approved by |
| --- | --- | --- | --- |
| 2026-11-29 | Spec approved by owner ("go ahead"); Phase 1 started | R1–R7 | Shakil Nawaz |
