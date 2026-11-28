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

---

Related: [`Architecture Context`](../architecture/context.md) · [`Next.js Rethink Plan`](../plans/nextjs-rethink.md)
