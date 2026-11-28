# 0004: Monograph Shell, Monograph Index, and Harmonic Field

- **Status:** Draft
- **Owner:** Shakil Nawaz
- **App(s) / module(s):** Monograph Shell, Monograph Index, Harmonic Field
- **Design:** [`design.md`](design.md) <!-- written after spec is Approved -->
- **Acceptance scenarios:** below
- **Related:** [`2026 Redesign Plan`](../../plans/portfolio_redesign_plan_shakilnwz_2026.md) · [`Glossary`](../../reference/glossary.md) · supersedes `0001` upon implementation

## Problem

The current dark-glass opening experience hides core engineering capabilities behind click-gated tabs, leads with a junior learning timeline, competes visually with a persistent full-viewport 3D logo morph, and duplicates project cards on the primary entry view. Engineering managers, founders, and recruiters visiting the Monograph Index need immediate verification of 2026 production seniority, architectural discipline, and live WebGL craft on a high-legibility paper surface without click friction or visual clutter.

## Actors

- **Visitor** — evaluates technical taste, design-engineering rigor, and current capabilities within seconds of opening the site, then navigates cleanly to Work Archive, Field Notes, Credential Sheets, or the Dispatch Desk.

## Requirements

### R1 — Light-First Architectural Monograph Shell and Navigation

The Monograph Shell shall render an opaque light-paper top bar at fixed height across screen views, displaying Shakil Nawaz's monogram, an active view label, desktop navigation links including a live Work Archive count, an active-view indicator, and a three-column footer, with zero dark-glass blur, zero floating pill morph, and full print-media suppression.

```gherkin
Scenario: Monograph Shell renders architectural navigation and active view marker
  Given a Visitor opens any screen view on a desktop viewport
  When the Monograph Shell renders
  Then the top bar remains opaque on light paper without backdrop blur or scroll-shrink pill morphing
  And the active view label and active navigation indicator match the current view
  And the Work Archive navigation item displays the exact count of published archive entries

Scenario: Monograph Shell is excluded from print output
  Given a Visitor opens a screen view with print media active
  When the browser lays out the printable page
  Then the Monograph Shell top bar and footer are hidden
```

### R2 — Accessible Mobile Editorial Index Drawer

When a Visitor activates the menu control on a narrow viewport, the Monograph Shell shall open a full-viewport opaque Editorial Index Drawer listing all numbered destination views, trapping keyboard focus inside the drawer, closing on Escape or close activation, and returning focus to the menu trigger.

```gherkin
Scenario: Visitor opens and dismisses the Editorial Index Drawer via keyboard
  Given a Visitor views the site on a narrow mobile viewport
  When the Visitor activates the menu trigger
  Then the full-viewport Editorial Index Drawer opens with numbered views and focus moves inside
  When the Visitor presses Escape
  Then the Editorial Index Drawer closes and keyboard focus returns to the menu trigger
```

### R3 — Monograph Index Five-Band Structure with Zero Project Previews

The Monograph Index shall present five architectural bands in order — Hero with immediate visible display headline and primary actions, Practice Telemetry Strip with live Dhaka UTC+6 time, open three-column Capabilities Ledger, three-row Field Notes Index, and two-column Routing Portal — while displaying zero project cards, zero project thumbnails, and zero project sliders.

```gherkin
Scenario: Monograph Index renders complete architectural manifesto without project cards
  Given a Visitor navigates to the Monograph Index
  When the view finishes rendering
  Then the Hero, Practice Telemetry Strip, Capabilities Ledger, Field Notes Index, and Routing Portal are visible
  And the primary Hero headline renders immediately visible without waiting for client animation
  And zero project cards, thumbnails, or project lists appear anywhere on the Monograph Index
```

### R4 — Contained Interactive Harmonic Field Isolated to Monograph Index

When a Visitor opens the Monograph Index on a WebGL-capable standard-motion device, the system shall mount the procedural Harmonic Field exclusively inside the Hero specimen frame with three selectable presets (`01 WAVE`, `02 CONTOUR`, `03 LATTICE`), a pause/play toggle, damped pointer perturbation, click/tap radial phase pulse, and automatic rendering pause when off-screen or when the browser tab is hidden.

```gherkin
Scenario: Switching Harmonic Field presets and pausing updates instrument state
  Given the Harmonic Field is active inside the Monograph Index Hero frame
  When the Visitor selects the 02 CONTOUR preset control
  Then the active preset state updates to 02 CONTOUR
  When the Visitor activates the pause toggle
  Then animation frame progression stops until resumed

Scenario: Harmonic Field never loads on non-index views
  Given a Visitor navigates to Work Archive, Engineering Profile, Field Notes, Dispatch Desk, or Credential Sheets
  When those views load
  Then no Harmonic Field canvas or WebGL renderer initializes
```

### R5 — Deterministic Static Fallback on Reduced Motion or WebGL Failure

If the Visitor's environment prefers reduced motion, WebGL context initialization fails, or client hydration has not completed, then the Hero specimen frame shall display a deterministic static topographic SVG fallback at the exact frame dimensions without layout shift or runtime console errors.

```gherkin
Scenario: Reduced motion or disabled WebGL renders static blueprint fallback cleanly
  Given a browser session with reduced motion enabled or WebGL unavailable
  When the Visitor opens the Monograph Index
  Then the static topographic SVG fallback renders inside the Hero frame with zero console errors
  And switching views or resizing produces no layout shift in the Hero frame
```

### R6 — Strict Dual-Font Typography Without Monospace or Legacy Accents

Ubiquitous across all views, the system shall load only `Space Grotesk` and `Open Sans`, map technical indices and code chips to tabular `Space Grotesk`, and prohibit any third font family, system monospace fallback, dark-glass surface, gradient text fill, or drop-shadow card styling.

```gherkin
Scenario: Rendered typography uses strictly Space Grotesk and Open Sans
  Given a Visitor loads any view in the browser
  When computed fonts and network font requests are inspected
  Then only Space Grotesk and Open Sans font families are loaded and applied
  And zero em-dashes appear in rendered UI copy
```

## Non-functional requirements

| ID | Requirement | Target | How it is measured |
| --- | --- | --- | --- |
| R7 | Responsive layout integrity across viewports | `scrollWidth <= clientWidth` across `320px` to `1920px` widths | Playwright viewport overflow checks |
| R8 | Layout stability and Core Web Vitals targets | Desktop Lighthouse Performance `>= 95`, CLS `<= 0.02`, immediate LCP `h1` at `opacity: 1` | Lighthouse & Playwright DOM/CLS check |
| R9 | Accessibility compliance and console hygiene | Lighthouse Accessibility `>= 98`, WCAG 2.1 AA contrast on all tokens, `0` console/page errors | Playwright keyboard + contrast/console check |
| R10 | Static export and resource hygiene | Valid static export output; zero `.glb` 3D model network fetches; WebGL code isolated from non-index chunks | Build output & bundle/network inspection |

## Out of scope

- Dark-mode / Direction B theme switcher (Direction A light paper only).
- Displaying project cards, thumbnails, or case study previews on the Monograph Index.
- Scroll-linked full-viewport 3D emblem morphing or GLTF model loading.
- Server-side rendering, cookies, or runtime database queries.

## Clarifications

| Date | Question | Answer | By |
| --- | --- | --- | --- |

## Change log

| Date | Change | Requirements | Approved by |
| --- | --- | --- | --- |
