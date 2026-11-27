# Declared Surfaces

**Descriptive, not normative.** Records every declared surface in the portfolio application per `docs/conventions/architecture.md` and `docs/conventions/stack-nextjs.md`.

| App | Surface | Host / prefix | Authentication | Declared in |
| --- | --- | --- | --- | --- |
| `.` | Public Static Pages (`Landing Canvas`, `Showcase`, `About`, `Articles`, `Inquiry Form`, `Credential Sheets`) | `shakilnwz.pages.dev` (`/*`) | None (public read-only static export; client route group `src/app/(public)/`) | `src/app/(public)/layout.tsx` |
| `.` | Inquiry Mail Relay (`POST /api/contact`) | `shakilnwz.pages.dev` (`/api/contact`) | None (public JSON request validated strictly server-side with Resend origin & input checks) | `functions/api/contact.js` |

---

Related: [`ADR-0002`](../adr/0002-project-shape-and-modules.md) · [`Architecture Context`](context.md) · [`Next.js Profile`](../conventions/stack-nextjs.md)
