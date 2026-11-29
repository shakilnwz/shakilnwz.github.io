# Project Glossary

**Descriptive, not normative.** Canonical terms used across specs, UI copy, and modules. Every new domain concept is registered here when introduced (`docs/conventions/specs.md`). Do not use synonymous alternatives in UI labels or requirements.

## Core domain terms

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
| **Credential Sheet** | Structured, print-formatted résumé or bio-data document featuring Shakil Nawaz's portrait photo and clean light-ink A4 output | Dark CV page, hero avatar card |
| **Portrait** | Shakil Nawaz's formal portrait photograph, appearing exclusively inside About and Credential Sheet screens | Hero avatar, floating profile badge |
| **Inquiry Form** | Accessible message submission screen enforcing shared schema validation and live error announcements before calling the Cloudflare mail endpoint | Lead capture form, chat widget |

## 2026 redesign terms (Specs 0004–0006)

| Canonical term | Meaning | Must not be called |
| --- | --- | --- |
| **Homepage** | The opening five-band portfolio surface introducing engineering positioning, live Emblem Field, telemetry, capabilities, notes index, and routing portal with zero project previews | Sales landing page, project grid |
| **Site Header** | The fixed matte carbon top navigation bar displaying the Emblem, brand name, active section indicator, flat destination links, primary Contact trigger, and mobile Index Drawer toggle | Sticky pill navbar, floating dock, glass header |
| **Site Footer** | The compact three-column bottom architectural band carrying identity metadata, direct route index, and external links, hidden in print | Sticky bottom bar, link cloud |
| **Index Drawer** | The full-viewport opaque mobile navigation overlay listing numbered site destinations with keyboard focus trap and Escape dismissal | Burger menu dropdown, mobile popover |
| **Emblem Field** | The contained homepage hero WebGL instrument layering the extruded 3D Emblem over a procedural cobalt-and-periwinkle topographic wave interference field with mode and pause controls plus an inline SVG fallback | Full-screen canvas, background wallpaper, harmonic widget |
| **Practice Telemetry Strip** | The four-cell architectural metadata band displaying current role, Dhaka local time, technical focus, and credentials | Stats bar, hero badges |
| **Capabilities Ledger** | The exposed three-column architectural breakdown of engineering disciplines and quality standards replacing the tabbed Focus Selector | Skills grid, services cards, discipline tabs |
| **Routing Portal** | The closing two-column homepage call-to-action split directing Visitors either to the Work Archive or the Dispatch Desk | Generic CTA banner |
| **Work Archive** | The dedicated work directory combining Tier 1 Flagship Dossiers and the Tier 2 filterable Production Archive ledger | Homepage showcase grid, project slider |
| **Flagship Dossier** | A Tier 1 project entry structured into Context, Architecture Decision, Outcome, and an inline expandable Technical Specification panel | Project modal, case study drawer |
| **Technical Specification** | The inline expandable engineering detail disclosure inside a Flagship Dossier revealing stack rationale, trade-offs, and implementation notes | Popup modal, fullscreen case study |
| **Production Archive** | The Tier 2 dense filterable architectural ledger of shipped commercial builds with live discipline counts | Link dump, bookmark table |
| **Career Trajectory** | The reverse-chronological three-row architectural career summary inside About replacing the Skill Timeline | Learning timeline, skill tree |
| **Field Notes** | The writing directory combining local static engineering notes (each with a dedicated detail view) and external article links | Blog cards, news feed |
| **Dispatch Desk** | The split contact view pairing direct contact metadata (copyable email, social links, Dhaka local time) with the validated Inquiry Form including topic selection and spam honeypot | Contact card, lead form |

---

Related: [`Architecture Context`](../architecture/context.md) · [`Next.js Rethink Plan`](../plans/nextjs-rethink.md) · [`2026 Redesign Plan`](../plans/portfolio_redesign_plan_shakilnwz_2026.md)
