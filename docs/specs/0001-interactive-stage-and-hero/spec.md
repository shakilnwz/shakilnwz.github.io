# 0001: Interactive Stage and Landing Experience

- **Status:** Approved
- **Owner:** Shakil Nawaz
- **App(s) / module(s):** Landing Canvas, Identity Bar, Emblem & 3D Mark Stage
- **Design:** to be drafted after owner approval
- **Acceptance scenarios:** below
- **Related:** [`Next.js Rethink Plan`](../../plans/nextjs-rethink.md) · [`Glossary`](../../reference/glossary.md)

## Problem

A developer portfolio needs to convey technical craft immediately without drowning a Visitor in biographical paragraphs, noisy borders, or disconnected widget logos. The opening experience must pair interactive 3D graphics rooted directly in the brand Emblem with concise scannable identity and effortless sticky pill navigation.

## Actors

- **Visitor** — evaluates engineering craft within the first seconds of landing and scrolls smoothly into work without text fatigue.

## Requirements

### R1 — Minimal Opening Viewport with Zero Inline Emblem or Portrait

The Landing Canvas shall display Shakil Nawaz's name, a single concise positioning statement, stack tags, primary navigation triggers, and the interactive Focus Selector without rendering the Emblem inside the canvas body or any Portrait.

```gherkin
Scenario: Landing Canvas opens cleanly without inline logo or portrait walls
  Given a Visitor navigates to the Landing Canvas
  When the opening viewport settles
  Then no inline copy of the Emblem appears inside the Landing Canvas body
  And no Portrait photograph appears on the Landing Canvas
  And visible prose copy inside the opening viewport stays brief and uncrowded
```

### R2 — Persistent Sticky Morphing Identity Bar

When a Visitor scrolls past the top threshold of any page, the Identity Bar shall morph smoothly from an open wide transparent top bar into a centered translucent whiter-blurred rounded pill anchored to the top of the viewport, remaining sticky across both downward and upward scrolling.

```gherkin
Scenario: Identity Bar morphs into sticky whiter-blurred pill on scroll
  Given a Visitor starts at scroll position zero where the Identity Bar spans the open top layout
  When the Visitor scrolls past the top threshold downward
  Then the Identity Bar morphs into a centered whiter-blurred rounded pill fixed to the top edge
  When the Visitor scrolls back upward mid-page
  Then the pill remains fixed at the top edge
  When the Visitor returns to scroll position zero
  Then the Identity Bar expands back into the open transparent top layout
```

### R3 — Header Emblem to 3D Mark Morph

While at scroll position zero on the Landing Canvas, the Emblem shall render cleanly inside the Identity Bar with no white backing plate, and when the Visitor scrolls away from the top of the Landing Canvas or visits another screen, the flat 2D Emblem shall morph cleanly into the structured 3D Mark emerging from the Identity Bar coordinates.

```gherkin
Scenario: Scrolling launches the structured 3D Mark directly from the Identity Bar
  Given a Visitor is at scroll position zero on the Landing Canvas
  When the Visitor scrolls past the initial scroll threshold
  Then the flat Emblem fades seamlessly as the 3D Mark unfolds in wireframe, particle scatter, and smoked optical glass from the Emblem coordinates
```

### R4 — Simple Interactive Focus Selector Coupled to Contour Field

When a Visitor selects a discipline tab inside the Landing Canvas Focus Selector, the card shall update the displayed concise capability highlights immediately and trigger a subtle radial wave across the pure-black Contour Field.

```gherkin
Scenario: Switching discipline updates highlights and pulses background contours
  Given the Landing Canvas Focus Selector is visible
  When the Visitor activates a different discipline tab
  Then the displayed discipline details update cleanly to match the selection
  And a visual wave propagates outward across the Contour Field
```

### R5 — Reduced Motion and WebGL Unavailability Fallback

If the Visitor's environment prefers reduced motion or WebGL initialization fails, the Landing Canvas and Identity Bar shall remain fully readable, navigable, and interactive without spatial motion animations or runtime errors.

```gherkin
Scenario: System falls back gracefully when reduced motion is enabled or WebGL fails
  Given a browser session with reduced motion enabled or WebGL context creation disabled
  When the Visitor opens the Landing Canvas
  Then all headings, actions, and Focus Selector controls render immediately without JS exceptions
```

## Non-functional requirements

| ID | Requirement | Target | How it is measured |
| --- | --- | --- | --- |
| R6 | Initial visible copy budget in Landing Canvas | `<= 65` rendered words outside navigation links | Automated DOM text assertion in Playwright |
| R7 | Zero horizontal overflow on narrow mobile viewport | `scrollWidth <= clientWidth` at `390px` width | Playwright viewport layout check |
| R8 | Lightest shipped 3D bundle | Empirical gzipped JS size minimum between competing 3D renderers for identical features | Bundle analyzer build comparison check |
| R9 | Accessibility baseline and clean console | WCAG 2.1 AA contrast & keyboard reachability; `0` console errors | Playwright + axe-core / keyboard focus check |
| R10 | Typography and copy restraint | `0` em-dashes, `0` site-meta self-referential stack brags, `0` wide-spaced letter tracking | Automated DOM text & style assertion |

## Out of scope

- Dark/light theme toggle (pure `#000000` screen aesthetic only).
- Global command palette overlays (navigation uses direct sticky Identity Bar triggers).
- Full project narratives inside the Landing Canvas (handled cleanly in Showcase).

## Clarifications

| Date | Question | Answer | By |
| --- | --- | --- | --- |
| 2026-11-27 | Should keyboard navigation add a global quick-jump palette trigger or stick to simpler direct interaction? | Use simpler, direct interaction with existing Identity Bar links and triggers (no extra command palette). | Shakil Nawaz |

## Change log

| Date | Change | Requirements | Approved by |
| --- | --- | --- | --- |
| 2026-11-28 | Spec approved for phased Next.js rethink build ("commit then do phase by pshase") | R1–R10 | Shakil Nawaz |
