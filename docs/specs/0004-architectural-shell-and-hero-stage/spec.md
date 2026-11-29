# 0004: Architectural Shell, Navigation, and Contained Hero Stage

- **Status:** In progress
- **Owner:** Shakil Nawaz
- **App(s) / module(s):** Site Header, Site Footer, Index Drawer, Homepage, Emblem & Emblem Field Stage
- **Design:** [`design.md`](design.md)
- **Acceptance scenarios:** below
- **Related:** [`2026 Redesign Plan`](../../plans/portfolio_redesign_plan_shakilnwz_2026.md) · [`ADR-0003`](../../adr/0003-obsidian-architectural-redesign-and-contained-stage.md) · [`Glossary`](../../reference/glossary.md) · Supersedes `0001` upon approval and implementation

## Problem

Frosted dark-glass panels, a shrinking centered floating-pill navbar, an inline three-tab discipline switcher, a project preview grid on the opening view, and a full-viewport background 3D canvas obscure senior engineering positioning and compete with body copy. Visitors need a disciplined matte obsidian shell preserving the brand color palette and chevron-and-blade Emblem while proving technical craft cleanly on the opening view and isolating WebGL strictly to a contained hero instrument bay.

## Actors

- **Visitor** — evaluates engineering rigor, design precision, and current seniority within seconds of landing, navigates directly across sections via keyboard or pointer, and inspects the contained interactive 3D Emblem Field without visual interference.

## Requirements

### R1 — Fixed Matte Site Header and Mobile Index Drawer

The system shall display a fixed-height opaque matte carbon Site Header across all screen views containing the two-part geometric Emblem, brand name, uppercase tracked active section indicator, flat desktop destination links (displaying the live Work Archive item count), a primary Contact action, and an active periwinkle indicator bar along the bottom rule—with zero translucent blur or scroll-shrink pill morphing; when a Visitor activates the Menu toggle on narrow viewports, the system shall open a full-viewport opaque Index Drawer listing numbered site destinations, trap keyboard focus inside the drawer while open, close on `Escape` or destination selection, and restore focus to the Menu toggle.

```gherkin
Scenario: Fixed matte Site Header remains anchored without morphing into a frosted pill
  Given a Visitor opens the Homepage on a desktop viewport
  When the Visitor scrolls downward and upward across the page
  Then the Site Header remains fixed at full width in opaque matte carbon with a hairline bottom border
  And no frosted blur or rounded pill transformation occurs
  And the Emblem and active section indicator remain crisp inside the header

Scenario: Mobile Index Drawer opens numbered navigation and closes cleanly on Escape
  Given a Visitor opens any screen on a 390px mobile viewport
  When the Visitor activates the Menu toggle
  Then the full-viewport opaque Index Drawer opens listing numbered destinations
  And keyboard Tab navigation stays trapped inside the drawer
  When the Visitor presses Escape
  Then the Index Drawer closes and keyboard focus returns to the Menu toggle
```

### R2 — Five-Band Homepage with Zero Project Previews

The Homepage shall present exactly five structural bands separated by continuous hairline rules—Hero with Emblem Field, Practice Telemetry Strip (including live Dhaka UTC+6 time), exposed three-column Capabilities Ledger, compact Field Notes summary ledger, and two-column Routing Portal—while excluding all project cards, project thumbnails, project sliders, and formal Portrait photographs from the Homepage.

```gherkin
Scenario: Homepage presents five architectural bands without project cards or Portrait
  Given a Visitor navigates to the Homepage
  When the page finishes rendering
  Then the Hero, Practice Telemetry Strip, Capabilities Ledger, Field Notes summary ledger, and Routing Portal are visible in order
  And zero project cards, project thumbnails, or Featured Work lists appear on the Homepage
  And zero formal Portrait photographs appear on the Homepage
```

### R3 — Contained 3D Emblem Field with Mode and Pause Controls

While on the Homepage in a WebGL-capable environment without reduced motion, the system shall render the Emblem Field exclusively inside the hero specimen bay—layering the extruded 3D chevron-and-blade Emblem over a procedural Deep Cobalt Navy and Periwinkle Indigo topographic wave interference field—paired with three selectable mode controls (`01 EMBLEM`, `02 WIREFRAME`, `03 FIELD`), a `PAUSE / PLAY` toggle, damped pointer response, click phase pulse, and automatic rendering suspension when the frame scrolls out of view or the browser tab is hidden.

```gherkin
Scenario: Switching Emblem Field modes and pausing animation updates the hero instrument
  Given a Visitor views the Homepage on a WebGL-capable browser without reduced motion
  When the Visitor activates 02 WIREFRAME and then 03 FIELD
  Then the Emblem Field transitions from solid 3D Emblem to drafting wireframe to pure procedural contour lattice
  When the Visitor activates Pause
  Then the control toggles to Play and continuous animation halts until resumed

Scenario: Offscreen or hidden tab suspends WebGL frame loop
  Given the Emblem Field animation loop is running on the Homepage
  When the hero instrument frame scrolls out of the viewport or the browser tab becomes hidden
  Then frame updates pause automatically until the frame returns to view or the tab becomes visible
```

### R4 — Reduced Motion, Initial Paint, and WebGL Unavailability Fallback

If the Visitor's environment prefers reduced motion, WebGL initialization fails, or before interactive graphics finish mounting, the system shall render a deterministic inline vector Emblem and topographic contour blueprint filling the exact hero specimen dimensions with zero layout shift and zero console errors.

```gherkin
Scenario: System renders static vector Emblem blueprint under reduced motion or WebGL failure
  Given a browser session with reduced motion enabled or WebGL context creation unavailable
  When the Visitor opens the Homepage
  Then the hero specimen bay displays the crisp two-part vector Emblem over topographic contours
  And zero WebGL runtime errors or layout shifts occur
```

### R5 — Preserved Obsidian Brand Palette and Two-Font System

The system shall render all screen surfaces using the preserved matte obsidian palette (`#000000` canvas, `#09090B` elevated surface, `#0A0A0D` recessed instrument bay) with pure white and zinc inks, Deep Cobalt Navy (`#0E2F73`), Periwinkle Indigo (`#7287FD`), and Ice Periwinkle (`#CAD2FF`) brand tokens—excluding frosted glass blurs, drop shadows, gradient text fills, and rounded pill chrome—and load strictly two font families (Space Grotesk for display, UI, and tabular metadata; Open Sans for body prose) with zero monospace or third-party font fallbacks.

```gherkin
Scenario: Screen surfaces preserve obsidian brand palette and strict two-font discipline
  Given a Visitor inspects any screen route
  When styles and loaded font families settle
  Then surfaces remain opaque matte obsidian with Deep Cobalt Navy and Periwinkle Indigo accents and zero frosted blur
  And strictly Space Grotesk and Open Sans font families are loaded with zero Inter or monospace font references
```

## Non-functional requirements

| ID | Requirement | Target | How it is measured |
| --- | --- | --- | --- |
| R6 | Zero horizontal overflow across viewports | `scrollWidth <= clientWidth` from `320px` to `1920px` | Playwright viewport layout assertion |
| R7 | Immediate initial display headline visibility and layout stability | Hero headline immediately visible on initial static HTML paint and `CLS <= 0.02` | Static HTML visibility assertion and Lighthouse / Playwright CLS check |
| R8 | Accessibility baseline and clean console | WCAG 2.1 AA contrast (`>= 4.5:1` normal text), full keyboard navigation, visible focus outlines, `0` console errors | Testing Library and Playwright accessibility & console check |
| R9 | Strict 3D bundle isolation | `0` bytes of 3D engine or model-loader code imported or loaded on non-home routes | Build chunk inspection and Playwright script assertion |

## Out of scope

- Light/dark theme toggle on primary screen routes (light polarity is reserved exclusively for Credential Sheets and print output).
- Global command palette overlay or multi-route 3D header-morph background canvas.
- Project cards, sliders, or thumbnails inside the Homepage.
- Third-party UI component or spring-motion libraries.

## Clarifications

| Date | Question | Answer | By |
| --- | --- | --- | --- |
| 2026-11-29 | Which version of the previous color scheme should the updated redesign plan use? | Keep the dark-first current palette (`#000000` / `#09090B` ground, `#FFFFFF` / `#A1A1AA` ink, `#0E2F73` navy + `#7287FD` periwinkle accents; crisp light A4 for Credential Sheets). | Shakil Nawaz |
| 2026-11-29 | How should the chevron-and-blade brand logo be kept in the redesign? | Keep the 2D SVG Emblem everywhere and keep the 3D `sn-logo.glb` model inside the contained Homepage hero WebGL stage paired with the `#0E2F73` / `#7287FD` contour field. | Shakil Nawaz |

## Change log

| Date | Change | Requirements | Approved by |
| --- | --- | --- | --- |
| 2026-11-29 | Spec approved by owner ("go ahead"); Phase 1 started | R1–R9 | Shakil Nawaz |
