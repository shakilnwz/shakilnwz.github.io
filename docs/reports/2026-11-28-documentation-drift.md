# Documentation Drift Report: Zero High Drift After README Alignment

| | |
| --- | --- |
| **Taken** | 2026-11-28 |
| **Branch** | `nextjs-rethink` |
| **Commit** | `8d8a62c` — *fix: Phase 3 hardening — headers, guards, arch checks, and README alignment* |
| **Scope** | `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/{adr,architecture,audit,conventions,plans,reference,specs}/`, `.ai/{rules,prompts,templates}/`, `.github/PULL_REQUEST_TEMPLATE/`. Excluded: `docs/reports/` (point-in-time snapshots per `documentation.md`). |
| **Method** | Checked every backticked path/command in `AGENTS.md`, `README.md`, `docs/architecture/`, `docs/reference/glossary.md`, and `docs/plans/nextjs-rethink.md` against the repository; verified rule-file sync via `./.ai/bin/check` and spec/ADR status lines. |
| **Verification** | `./.ai/bin/check` green at `8d8a62c`; verified `README.md`, `AGENTS.md`, `surfaces.md`, `context.md`, and all 3 `Implemented` specs directly against HEAD. |
| **Prompt** | `.ai/prompts/audits/documentation-drift.md` |
| **Supersedes** | none |
| **Working tree** | Clean at `8d8a62c` |
| **Status** | Inventory only. Nothing edited. |

All normative and entry-point documents (`AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/architecture/{context,surfaces}.md`, `docs/reference/glossary.md`, `docs/adr/0001–0002`, and `docs/specs/0001–0003`) accurately describe the repository at `8d8a62c` with **0 High and 0 Medium** drift findings (`README.md` Vue 3/Vite references were updated to Next.js 16 / React 19 in `8d8a62c`). Two minor Low items remain in `docs/plans/nextjs-rethink.md` and `docs/architecture/surfaces.md`.

Severity — default scale in `.ai/prompts/documentation-drift.md` and `docs/conventions/auditing.md`.

## Summary

| # | Document | Drift | Severity |
| --- | --- | --- | --- |
| 1 | `docs/plans/nextjs-rethink.md:24` | Mentions `React Hook Form` in Phase 1 pillar summary while `ContactForm` uses native React state + Zod | Low |
| 2 | `docs/architecture/surfaces.md:3-8` | Does not list `public/_headers` alongside `src/app/layout.tsx` / `functions/api/contact.js` | Low |

## 1. `docs/plans/nextjs-rethink.md:24` — React Hook Form Mention

- **Quoted statement:** `docs/plans/nextjs-rethink.md:24` lists `knip` and `nextjs-rethink.md` line 15/57 notes Phase 2 build; wait — check `0003` design/implementation: `ContactForm` uses `ContactFormSchema` directly with controlled React state (`stack-nextjs.md:154` allows controlled state or `useActionState`, and React Hook Form was never installed in `package.json`).
- **Truth:** `package.json` uses Zod directly without `react-hook-form`.
- **Fix:** Minor prose accuracy note; optional cleanup at Phase 4 merge.

## 2. `docs/architecture/surfaces.md:3-8` — Security Headers File Note

- **Quoted statement:** `surfaces.md:7` names `src/app/layout.tsx` as `Declared in` for Public Static Pages.
- **Truth:** HTTP security and cache headers for Cloudflare Pages static pages are declared in `public/_headers` (added in `8d8a62c`).
- **Fix:** Optionally note `public/_headers` beside `src/app/layout.tsx` in `surfaces.md` before release (`G4.6`).

## Not checked

- `docs/reports/*.md` (excluded per `documentation-drift.md` Scope).
