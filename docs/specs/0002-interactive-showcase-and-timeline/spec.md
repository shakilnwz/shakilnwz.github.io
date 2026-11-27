# 0002: Interactive Showcase and Skill Timeline

- **Status:** Approved
- **Owner:** Shakil Nawaz
- **App(s) / module(s):** Showcase Gallery, Skill Timeline
- **Design:** to be drafted after owner approval
- **Acceptance scenarios:** below
- **Related:** [`Next.js Rethink Plan`](../../plans/nextjs-rethink.md) · [`Glossary`](../../reference/glossary.md)

## Problem

Presenting full multi-sentence project writeups or long vertical skill card stacks overwhelms Visitors trying to scan shipped work quickly. Keeping Showcase cards visual and direct while condensing technical progression into an interactive single-screen Skill Timeline maximizes clarity with minimal reading friction.

## Actors

- **Visitor** — filters projects cleanly by discipline, opens live work with a single click, and explores chronological technical milestones effortlessly.

## Requirements

### R1 — Concise Showcase Cards with Simple Direct Interaction

Each Showcase card shall present only visual preview media, completion period, project title, a crisp single-sentence summary, and up to four technology chips, opening the project's live external destination directly upon activation without intermediate drawers or stacked overlays.

```gherkin
Scenario: Visitor inspects and opens a project directly from a concise card
  Given a Visitor is viewing the Showcase gallery
  When a Showcase card renders
  Then it presents only preview image, period, title, concise summary, and technology chips
  And activating the card navigates cleanly to the project's verified external address in a new tab
```

### R2 — Animated Stack Filtering

When a Visitor selects a technology filter pill above the Showcase, matching projects shall transition smoothly in place while reflecting accessible toggle state on the selected pill, and an explicit empty fallback state shall render if a filter yields zero matches.

```gherkin
Scenario: Filtering projects updates visible cards and active pill state
  Given seven projects are loaded in the Showcase
  When the Visitor selects the WordPress filter pill
  Then only matching projects remain visible and the selected filter pill reports active state
  When the Visitor selects the All filter pill
  Then all projects return cleanly
```

### R3 — Interactive Chronological Skill Timeline

The Skill Timeline shall present milestones chronologically across a compact grid paired with a single spotlight panel; when a Visitor activates any node or steps forward/backward, the spotlight panel and timeline progress track shall update smoothly to reflect that milestone without stretching vertical page height.

```gherkin
Scenario: Stepping through Skill Timeline nodes updates spotlight details
  Given the Skill Timeline displays chronological milestones
  When the Visitor selects a milestone node or activates the next/previous step control
  Then the spotlight panel displays that milestone's title, date, phase label, and summary
  And the progress indicator updates proportionally along the timeline track
```

### R4 — Direct Rejection of Unsanitized External URLs

If project dataset metadata contains a non-HTTP/HTTPS external URL, the Showcase shall refuse to render it as a clickable external anchor href.

```gherkin
Scenario: Unsafe external protocol is refused from clickable project links
  Given a project record containing a javascript protocol link
  When the Showcase renders
  Then the link is withheld rather than rendered as an executable anchor
```

## Non-functional requirements

| ID | Requirement | Target | How it is measured |
| --- | --- | --- | --- |
| R5 | Card summary restraint | `<= 28` rendered summary words per Showcase card (brief, non-overwhelming scan) | Unit test asserting card word count bounds |
| R6 | Transition responsiveness | Filter and Timeline selection feedback completes in `<= 450ms` under normal motion (`0ms` transform under reduced motion) | Playwright state & reduced-motion assertion |

## Out of scope

- Multi-step modal case-study drawers (dropped per owner preference for simpler direct interaction).
- Server-side database search pagination.

## Clarifications

| Date | Question | Answer | By |
| --- | --- | --- | --- |
| 2026-11-27 | Should Showcase cards open an extra Case Drawer first or launch directly with simpler interaction? | Use simpler direct interaction: keep cards concise and open the live project directly without an extra drawer/modal layer. | Shakil Nawaz |

## Change log

| Date | Change | Requirements | Approved by |
| --- | --- | --- | --- |
| 2026-11-28 | Spec approved for phased Next.js rethink build ("commit then do phase by pshase") | R1–R6 | Shakil Nawaz |
