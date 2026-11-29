# 0005: Tiered Work Archive and Field Notes

- **Status:** In progress
- **Owner:** Shakil Nawaz
- **App(s) / module(s):** Work Archive (Flagship Dossiers & Production Archive), Field Notes
- **Design:** [`design.md`](design.md)
- **Acceptance scenarios:** below
- **Related:** [`2026 Redesign Plan`](../../plans/portfolio_redesign_plan_shakilnwz_2026.md) · [`ADR-0003`](../../adr/0003-obsidian-architectural-redesign-and-contained-stage.md) · [`Glossary`](../../reference/glossary.md) · Supersedes `0002` upon approval and implementation

## Problem

Presenting all shipped work as a flat link list next to introductory tutorial certificates lowers perceived engineering seniority, while a single external article entry creates an impression of writing sparsity. Visitors need a dedicated Work Archive that separates flagship engineering dossiers from commercial production builds, paired with an authoritative Field Notes index combining static local engineering notes and external links.

## Actors

- **Visitor** — evaluates engineering decision-making in Flagship Dossiers, filters shipped builds by discipline in the Production Archive, reads local Field Notes detail pages, and safely follows verified external links.

## Requirements

### R1 — Tiered Work Archive with Flagship Dossiers

The Work Archive shall exclude introductory tutorial certification entries and organize shipped work into two tiers: Tier 1 Flagship Dossiers—each presenting Context, Architecture Decision, Outcome, and an inline expandable Technical Specification panel with zero modal overlays—and Tier 2 Production Archive rows.

```gherkin
Scenario: Visitor inspects a Flagship Dossier and expands its Technical Specification inline
  Given a Visitor opens the Work Archive
  When the Tier 1 Flagship Dossiers render
  Then each Flagship Dossier displays Context, Architecture Decision, and Outcome
  And activating its Technical Specification disclosure reveals stack rationale and trade-offs inline without opening a modal overlay
  And zero introductory tutorial certification items appear in the Work Archive
```

### R2 — Filterable Production Archive Ledger

When a Visitor activates a discipline filter control (`All`, `Frontend & UI`, `WordPress & CMS`, `Refactor & Perf`) in the Production Archive, the system shall update matching rows in place, reflect active toggle state and exact live match counts on the filter controls, and render an explicit empty fallback with a reset control if zero entries match.

```gherkin
Scenario: Filtering the Production Archive updates matching rows and active count state
  Given shipped commercial entries are loaded in the Production Archive
  When the Visitor activates the WordPress & CMS filter control
  Then only matching rows remain visible and the active filter reflects selected state and count
  When the Visitor activates All
  Then all Production Archive rows return cleanly

Scenario: Empty filter match renders an explicit fallback state
  Given a filter discipline yields zero matching entries
  When the filter is active
  Then an explicit empty fallback panel and reset trigger render cleanly
```

### R3 — Unsafe External Link Refusal

If any Work Archive or Field Notes record contains a non-HTTP/HTTPS external URL, the system shall refuse to render it as an executable external anchor.

```gherkin
Scenario: Unsafe external URL scheme is refused from rendered links
  Given a Work Archive or Field Notes entry containing a javascript protocol link
  When the entry renders
  Then the unsafe address is withheld rather than emitted as an executable anchor
```

### R4 — Field Notes Index with Local Static Notes and External Links

Field Notes shall present a launch inventory combining three concise local static engineering notes (each navigating to a dedicated static detail view) alongside verified external article links (opening in a new tab with safe external attribution and external indicator), with zero card images competing against typography.

```gherkin
Scenario: Visitor opens a local Field Note detail view and verifies external note attribution
  Given a Visitor visits Field Notes
  When the index renders
  Then three local static notes and the external LinkedIn article appear in the typographic ledger
  When the Visitor opens a local note
  Then the dedicated static detail view displays the full engineering note and back navigation to Field Notes
  And external entries link safely to external HTTPS destinations
```

### R5 — Unknown Local Note Refusal

If a Visitor requests an unrecognized local Field Note identifier, the system shall refuse to render partial data and display a clean not-found screen with zero runtime errors.

```gherkin
Scenario: Unknown local Field Note identifier renders clean not-found screen
  Given a Visitor navigates to a Field Note detail address that matches no published local note
  When the static route resolves
  Then a clean not-found view renders with navigation back to Field Notes and zero runtime exceptions
```

## Non-functional requirements

| ID | Requirement | Target | How it is measured |
| --- | --- | --- | --- |
| R6 | Build-time dataset schema integrity | `0` unvalidated Work Archive or Field Notes records at build time | Vitest Zod schema validation test suite |
| R7 | Keyboard accessibility of filters and inline specifications | WCAG 2.1 AA keyboard toggle (`Enter`/`Space`) and accurate `aria-pressed` / `aria-expanded` state | Testing Library and Playwright keyboard assertions |

## Out of scope

- Modal or slide-over case-study drawers.
- Server-side search pagination or dynamic database filtering.
- Runtime MDX compilation or visitor comment threads.

## Clarifications

| Date | Question | Answer | By |
| --- | --- | --- | --- |
| 2026-11-29 | Should Work Archive and Field Notes preserve the dark obsidian surface palette and 2D Emblem shell? | Yes, preserve the matte `#000000` / `#09090B` / `#0E2F73` / `#7287FD` / `#CAD2FF` palette across both views. | Shakil Nawaz |

## Change log

| Date | Change | Requirements | Approved by |
| --- | --- | --- | --- |
| 2026-11-29 | Spec approved by owner ("go ahead"); Phase 1 started | R1–R7 | Shakil Nawaz |
