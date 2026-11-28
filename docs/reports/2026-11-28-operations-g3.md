# Operations Report (G3 Re-Run): Cloudflare Headers, Sitemap, and Mail Relay Hardened

| | |
| --- | --- |
| **Taken** | 2026-11-28 |
| **Branch** | `nextjs-rethink` |
| **Commit** | `8d8a62c` — *fix: Phase 3 hardening — headers, guards, arch checks, and README alignment* |
| **Scope** | `.github/workflows/{ci,deploy}.yml`, `netlify.toml`, `public/{_headers,_redirects,robots.txt,sitemap.xml}`, `next.config.ts`, `functions/api/contact.js`, `src/env.ts`, `.env.example`, `playwright.config.ts`. Excluded: Cloudflare Pages dashboard, Resend console, and DNS/TLS settings outside the repository. |
| **Method** | Full read of all deploy, CI, header, sitemap, robots, and edge relay files at `8d8a62c`; verified static build `pnpm build` (`10/10` pages) and Playwright E2E suite (`7/7` tests) against `./out`. |
| **Verification** | Closed `OP1` (`public/_headers`), `OP2` (`console.error` + generic 500 + `null`-body 400 in `contact.js`), and `OP3` (`/wppost` removed from `sitemap.xml`, Vue notes cleaned in `robots.txt`) directly against `8d8a62c`. |
| **Prompt** | `.ai/prompts/audits/operations.md` |
| **Supersedes** | [`2026-11-28-operations.md`](2026-11-28-operations.md) |
| **Working tree** | Clean at `8d8a62c` |
| **Status** | Inventory only. Nothing modified. |

All code-level and static-deploy operations findings from Phase 1 (`OP1`, `OP2`, `OP3`) are now **resolved** at `8d8a62c`: Cloudflare Pages receives CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `/_next/static/*` immutable cache headers via `public/_headers`; `functions/api/contact.js` logs unexpected exceptions with `console.error` and guards non-object JSON bodies; and `public/sitemap.xml` / `public/robots.txt` match the Next.js routes. **0 Critical and 0 High** findings exist. Because the site is a static Git-backed portfolio with no database (`ADR-0002`), database backups/restore drills and in-repo monitoring/runbooks are N/A or external to the repo (`G3.9` owner decision).

Severity — default scale in `.ai/prompts/operations.md` and `docs/conventions/auditing.md`.

## Summary

| # | Finding | Severity | Location |
| --- | --- | --- | --- |
| 1 | `OP4`: Local Node (`v22.23.5`) differs from CI Node `24` (no `.node-version` file) | Low | `.github/workflows/ci.yml:26` |
| 2 | `OP5`: No in-repo incident runbook (`G3.9`) or automated `/api/health` probe for `/api/contact` | Low | Repository root / `functions/api/` |

## Prior Finding Closure

- **OP1 (`public/_headers`):** ✅ Closed at `8d8a62c` (`public/_headers` created with CSP, security headers, and `/_next/static/*` immutable `Cache-Control`).
- **OP2 (`functions/api/contact.js` logging & guard):** ✅ Closed at `8d8a62c` (`console.error` added, raw `err.message` removed, `null`/array JSON guard added, verified by `[0003.R7]` unit tests).
- **OP3 (`public/sitemap.xml` & `public/robots.txt`):** ✅ Closed at `8d8a62c` (removed `/wppost`, updated `<lastmod>`, updated `robots.txt`).

## 1. OP4: Local Node Major Version Unpinned

- **Location:** `.github/workflows/ci.yml:26`, `netlify.toml:7`
- **Evidence:** CI pins Node `24`; local environment runs `v22.23.5` with no `.node-version` file.
- **Impact:** Minor environment parity drift.
- **Fix:** Optional `.node-version` (`24`) if team standardizes on Node 24 locally.

## 2. OP5: No In-Repo Incident Runbook (`G3.9`)

- **Location:** Repository (`docs/workflows/` empty; static portfolio per `ADR-0002`)
- **Evidence:** `G3.9` asks for backups configured + one restore performed, monitoring/alerting on errors/queues/schedulers, and an incident runbook. There is no database, queue, or scheduler (`ADR-0002` — all portfolio content is versioned in Git).
- **Impact:** If `RESEND_API_KEY` expires or Cloudflare Pages deploys fail, recovery steps rely on Cloudflare/Resend dashboards rather than a written runbook.
- **Fix:** Owner decides at Gate G3 whether to waive `G3.9` for this static portfolio or add a brief deploy/rollback & Resend-key rotation runbook before G4.

## Not checked

- Cloudflare Pages dashboard deployment settings, preview branch config, WAF rate limits, and Resend API key status (outside the repository).
- Database backup/restore drill (not applicable: no database in architecture per `ADR-0002`).
