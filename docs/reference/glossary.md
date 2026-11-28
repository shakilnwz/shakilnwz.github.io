# Project Glossary

**Descriptive, not normative.** Canonical terms used across specs, UI copy, and modules. Every new domain concept is registered here when introduced (`docs/conventions/specs.md`). Do not use synonymous alternatives in UI labels or requirements.

## Core domain terms (v2.0.0 — retained while `0001`–`0003` remain active)

| Canonical term | Meaning | Must not be called |
| --- | --- | --- |
| **Visitor** | Any human opening the portfolio in desktop, mobile, assistive, or print contexts | User-agent, eyeball, lead, prospect |
| **Landing Canvas** | The opening viewport view centered around visual typography, interactive discipline selector, and subtle 3D horizon | Above-the-fold banner, sales pitch |
| **Identity Bar** | The persistent top navigation chrome morphing from wide transparent header to whiter blurred pill on scroll | Sticky navbar header bar, floating dock |
| **Emblem** | The two-part geometric chevron and blade mark (`#0E2F73` cobalt and `#7287FD` periwinkle) | Logo icon, white badge, brand box |
| **3D Mark** | The interactive extruded WebGL representation of the Emblem that morphs out of the Identity Bar on scroll or route transition | Mascot, hero widget, specimen widget |
| **Contour Field** | The pure `#000000` canvas background rendered with reactive `#0E2F73` / `#7287FD` topographic motion lines | Wallpaper, canvas backdrop, shader demo |
| **Focus Selector** | Interactive domain switcher inside the Landing Canvas (`Frontend`, `Backend`, `WordPress`) updating brief highlights and pulsing the Contour Field | Architecture Focus, Live GLSL matrix |
| **Showcase** | Interactive gallery displaying shipped client and personal projects as concise visual cards linking directly to live sites and filtered by stack pill | Portfolio blog, complex multi-modal viewer |
| **Skill Timeline** | Compact chronological milestone explorer stepping from 2023 fundamentals to current tools on one interactive screen | Journey card stack, long resume list |
| **Credential Sheet** | Structured, print-formatted résumé or bio-data document rendering clean light-ink A4 output | Dark CV page, hero avatar card |
| **Portrait** | Shakil Nawaz's formal portrait photograph | Hero avatar, floating profile badge |
| **Inquiry Form** | Accessible message submission screen enforcing shared schema validation and live error announcements before calling the Cloudflare mail endpoint | Lead capture form, chat widget |

## Architectural Monograph terms (`0004`–`0006` draft redesign)

| Canonical term | Meaning | Must not be called |
| --- | --- | --- |
| **Monograph Shell** | The light-first architectural site chrome: fixed-height opaque paper top bar with monogram, active view indicator, navigation links with live Work Archive count, and compact three-column footer | Floating pill navbar, glass header |
| **Editorial Index Drawer** | Full-viewport opaque paper navigation overlay on narrow viewports listing numbered views with focus trapping and keyboard escape dismissal | Hamburger popup, slideout toast |
| **Monograph Index** | The primary entry view structured into five architectural bands: hero with Harmonic Field, Practice Telemetry Strip, Capabilities Ledger, Field Notes Index, and Routing Portal, containing zero project previews | Homepage showcase, project grid |
| **Harmonic Field** | Contained procedural topographic interference instrument rendered exclusively inside the Monograph Index hero frame with preset modes (`01 WAVE`, `02 CONTOUR`, `03 LATTICE`), pause control, and deterministic static fallback | Global 3D background, GLB logo morph |
| **Practice Telemetry Strip** | Four-cell architectural summary band displaying current role, Dhaka UTC+6 baseline clock, technical focus, and credentials | KPI banner, badge strip |
| **Capabilities Ledger** | Open three-column breakdown of engineering practices and measurable quality standards with zero hidden tabs | Tabbed focus switcher, skill cloud |
| **Field Notes Index** | Compact three-row typographic preview ledger on the Monograph Index linking to entries in Field Notes | Blog card carousel, writing grid |
| **Routing Portal** | Split two-column call-to-action band at the bottom of the Monograph Index directing Visitors to the Work Archive or Dispatch Desk | Generic footer CTA |
| **Work Archive** | Authoritative shipped-work view divided into Flagship Dossiers and the filterable Production Archive Ledger | Project bookmark list, selected work grid |
| **Flagship Dossier** | Detailed engineering entry in the Work Archive presenting context, architecture decision, outcome, and an inline expandable technical specification panel | Modal case study, popup drawer |
| **Production Archive Ledger** | Dense discipline-filterable table of remaining commercial builds with live counts and verified external links | Flat card wall, uncategorized list |
| **Engineering Profile** | Biographical and principles view linking Physics and QA foundations to production web engineering | Junior bio page, learning timeline |
| **Career Trajectory** | Reverse-chronological three-row work and education ledger inside the Engineering Profile | Chronological learning widget |
| **Field Notes** | Technical writing index hosting both local static Engineering Notes and verified external articles | Empty blog, external-only link list |
| **Engineering Note** | Self-contained static technical essay published inside Field Notes with its own dedicated readable view | External-only stub, CMS post |
| **Dispatch Desk** | Structured contact view pairing direct copyable contact metadata and Dhaka local time with a validated inquiry form and Cloudflare Mail Relay | Chat widget, unvalidated contact box |
| **Cloudflare Mail Relay** | Server-side edge endpoint validating inquiry fields and honeypot suppression before dispatching email via Resend | Client email sender, database inbox |

---

Related: [`Architecture Context`](../architecture/context.md) · [`Next.js Rethink Plan`](../plans/nextjs-rethink.md) · [`2026 Redesign Plan`](../plans/portfolio_redesign_plan_shakilnwz_2026.md)
