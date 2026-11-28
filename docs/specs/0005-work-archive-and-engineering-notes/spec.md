# 0005: Work Archive, Engineering Profile, and Field Notes

- **Status:** Draft
- **Owner:** Shakil Nawaz
- **App(s) / module(s):** Work Archive, Engineering Profile, Field Notes
- **Design:** [`design.md`](design.md) <!-- written after spec is Approved -->
- **Acceptance scenarios:** below
- **Related:** [`2026 Redesign Plan`](../../plans/portfolio_redesign_plan_shakilnwz_2026.md) · [`Glossary`](../../reference/glossary.md) · [`0004`](../0004-monograph-shell-and-harmonic-stage/spec.md) · supersedes `0002` and Articles scope of `0003` upon implementation

## Problem

Showing a tutorial certification alongside commercial engineering builds, flattening all work into uniform external cards, presenting a 2023 learning timeline, and showing only a single external writing card weakens credibility with engineering managers and founders. Visitors need a two-tier Work Archive that surfaces real architectural decisions, a concise Engineering Profile grounded in 2026 production experience, and Field Notes combining local technical essays with verified external writing.

## Actors

- **Visitor** — inspects architectural depth on flagship builds, filters commercial archive entries by discipline, reviews Shakil Nawaz's career trajectory and operating principles, and reads local or external Field Notes.

## Requirements

### R1 — Tiered Work Archive with Flagship Dossiers and Expandable Specifications

The Work Archive shall exclude tutorial coursework and organize shipped builds into Tier 1 Flagship Dossiers — each presenting Context, Architecture Decision, Outcome, and an inline accessible expandable Technical Specification panel — above a Tier 2 Production Archive Ledger.

```gherkin
Scenario: Visitor inspects a Flagship Dossier and expands its technical specification
  Given a Visitor opens the Work Archive
  When the Flagship Dossiers render
  Then each Flagship Dossier displays Context, Architecture Decision, and Outcome without modal overlays
  And no tutorial certification entry appears in the Work Archive
  When the Visitor activates the Technical Specification toggle on a Flagship Dossier
  Then the inline specification panel expands to reveal architecture rationale and trade-offs
```

### R2 — Production Archive Ledger Filtering with Live Counts

When a Visitor selects a discipline filter control (`All`, `Frontend & UI`, `WordPress & CMS`, `Refactor & Perf`) in the Production Archive Ledger, the system shall display exact live item counts per filter, update visible archive rows in place, reflect active pressed/selected state, and render an explicit empty state if a filter yields zero matches.

```gherkin
Scenario: Filtering the Production Archive Ledger updates visible rows and active state
  Given the Production Archive Ledger contains published commercial builds
  When the Visitor activates the WordPress & CMS filter control
  Then only matching builds remain visible and the active filter reflects selected state
  When the Visitor activates the All filter control
  Then all Production Archive Ledger entries return cleanly
```

### R3 — Refusal of Unsafe External Project and Article Links

If dataset metadata for any Work Archive entry or Field Notes entry supplies a non-HTTP/HTTPS external URL, then the system shall refuse to render an executable anchor href for that entry.

```gherkin
Scenario: Unsafe external URL protocol is withheld from rendered links
  Given a Work Archive or Field Notes entry contains a javascript protocol link
  When the view renders
  Then no clickable anchor with the unsafe protocol is rendered
```

### R4 — Engineering Profile with Career Trajectory and Operating Principles

The Engineering Profile shall present a biographical anchor connecting Physics and QA foundations to current production frontend work, a reverse-chronological three-row Career Trajectory ledger replacing any learning timeline, concrete operating principles, and direct links to both Credential Sheets.

[NEEDS CLARIFICATION: Should the formal Portrait photograph appear on the Engineering Profile view, or be kept exclusively on Credential Sheets or retired completely?]

```gherkin
Scenario: Engineering Profile displays Career Trajectory and operating principles without learning badges
  Given a Visitor opens the Engineering Profile
  When the view renders
  Then the reverse-chronological Career Trajectory and operating principles are visible with direct Credential Sheet links
  And no "Currently learning" status badges appear
```

### R5 — Field Notes Dual-Kind Index and Static Detail Views

Field Notes shall present a unified index containing both self-contained local Engineering Notes — each opening a dedicated readable static view — and verified external articles marked as external links, launching with three concise local Engineering Notes and the existing external article.

```gherkin
Scenario: Visitor opens a local Engineering Note and distinguishes external links
  Given Field Notes lists three local Engineering Notes and one external article
  When the Visitor activates a local Engineering Note
  Then the dedicated Engineering Note view opens with its full essay content and a return link to Field Notes
  And the external entry links outward with explicit external-link semantics
```

## Non-functional requirements

| ID | Requirement | Target | How it is measured |
| --- | --- | --- | --- |
| R6 | Schema-validated static datasets | `100%` of profile, Work Archive, and Field Notes records validated at build time via Zod v4 | Unit test + `tsc --noEmit` + static export build |
| R7 | Pre-rendered static detail paths | Every local Engineering Note emits static HTML with zero unmatched dynamic fallback routes | Static build output inspection (`out/`) |
| R8 | Factual accuracy of claims | `0` fabricated employers, client names, or unverified metrics; every claim matches verified history or measured codebase deltas | Spec-conformance & content review |

## Out of scope

- Multi-step modal case-study drawers (replaced by inline accessible expandable panels).
- Runtime CMS, MDX compiler plugins, or user comments on Field Notes.
- Server-side pagination or database-backed search.

## Clarifications

| Date | Question | Answer | By |
| --- | --- | --- | --- |
| 2026-11-28 | Which shipped projects belong in Tier 1 Flagship Dossiers (and should this portfolio system or any publicly shareable Genforge LLC build be included)? | `[NEEDS CLARIFICATION: Confirm exact 2-3 Tier 1 Flagship Dossiers (e.g., Atroly refactor, this Next.js/Three.js portfolio system, ImagineSignage) and whether any Genforge work is publicly shareable.]` | Open |
| 2026-11-28 | Should the formal Portrait remain on the Engineering Profile view? | `[NEEDS CLARIFICATION: Confirm whether Portrait appears on Engineering Profile, Credential Sheets only, or is retired.]` | Open |

## Change log

| Date | Change | Requirements | Approved by |
| --- | --- | --- | --- |
