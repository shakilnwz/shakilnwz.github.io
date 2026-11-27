# Architecture Context

**Descriptive, not normative.** Summarizes who uses the redesigned portfolio site, which external systems it interacts with, and what capabilities are in scope. One level up: [`AGENTS.md`](../../AGENTS.md). One level down: individual capability specs under `docs/specs/`.

## Overview

The redesigned portfolio on branch `nextjs-rethink` presents Shakil Nawaz's shipped projects, chronological skill milestones, writing links, and printable credentials via interactive 3D graphics and frosted pure-black UI deployed on Cloudflare Pages.

```mermaid
flowchart LR
    Visitor["Visitor / Engineer / Recruiter"] --> Site["Next.js Static App (Cloudflare Pages)"]
    Site --> Stage["3D Emblem & Contour Stage (WebGL / GLB)"]
    Site --> StaticData["Structured Portfolio Modules (Projects, Timeline, Articles, Profile)"]
    Site --> Printer["Browser Print Engine (A4 Credential Sheets)"]
    Site --> Relay["Cloudflare Pages Function (/api/contact via Resend)"]
```

## Actors and external systems

| Element | Responsibility |
| --- | --- |
| Visitor | Explores landing 3D scene, steps through skills, filters project cards, opens live work directly, and prints A4 credentials |
| 3D Emblem & Contour Stage | Renders interactive smoked-glass `sn-logo.glb` mark, wireframe facets, surface particles, and cursor/scroll-reactive contour lines |
| Structured Portfolio Modules | Supplies Zod-validated records under `src/modules/` (`showcase`, `timeline`, `profile`, `writing`, `inquiry`) |
| Cloudflare Pages Function (`functions/api/contact.js`) | Validates JSON inquiry payloads and dispatches email via Resend (`RESEND_API_KEY`) without exposing credentials to client JS |
| Browser Print Engine | Switches Résumé and Bio-Data routes cleanly to light-ink A4 print sheets via `@media print` |

## Capabilities in scope

- `0001-interactive-stage-and-hero`: Minimal landing canvas with header-to-3D emblem morph, sticky pill navigation, interactive discipline switcher, and sparse UI text.
- `0002-interactive-showcase-and-timeline`: Visual showcase gallery with direct links and stack filter pills, paired with a compact chronological skill timeline.
- `0003-profile-contact-and-credentials`: About bio with exclusive portrait placement, light-ink A4 printable credential sheets, article list, and accessible inquiry submission backed by `/api/contact`.

---

Related: [`ADR-0001`](../adr/0001-nextjs-app-router-rethink.md) · [`Glossary`](../reference/glossary.md) · [`Next.js Rethink Plan`](../plans/nextjs-rethink.md)
