# Operations Report: Static Build and Relay Intact; Security Headers Not Wired for Cloudflare Pages

| | |
| --- | --- |
| **Taken** | 2026-11-28 |
| **Branch** | `nextjs-rethink` |
| **Commit** | `d6c368b` — *feat: Phase 1 foundation complete — Next.js App Router migration* |
| **Scope** | `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`, `netlify.toml`, `next.config.ts`, `functions/api/contact.js`, `src/env.ts`, `.env.example`, `public/_redirects`, `public/robots.txt`, `public/sitemap.xml`. Excluded: Cloudflare Pages dashboard settings, DNS/TLS, preview URLs, and Resend account settings outside the repository. |
| **Method** | Full read of every CI workflow, deploy/platform config, Cloudflare Function, environment parser, and `public/` metadata file; verified local static export build via `pnpm build` -> `out/`. |
| **Verification** | No Critical or High findings identified. Re-read `netlify.toml`, `functions/api/contact.js`, `public/sitemap.xml`, `public/robots.txt`, `.github/workflows/ci.yml`, and `src/env.ts` directly at `d6c368b`. |
| **Prompt** | `.ai/prompts/audits/operations.md` |
| **Supersedes** | none |
| **Working tree** | Clean at `d6c368b` (`pnpm build` outputs to gitignored `.next/` and `out/`) |
| **Status** | Inventory only. Nothing modified, nothing deployed. |

The static export build (`pnpm build` -> `out/`) succeeds cleanly, CI runs all six quality gates without masking failures (`|| true` / `continue-on-error`), `src/env.ts` validates required build-time config via Zod, and `functions/api/contact.js` fails loudly when `RESEND_API_KEY` is absent. **Zero Critical or High findings exist.** Three Medium/Low items should be resolved before release: Cloudflare Pages ignores `netlify.toml`'s security/cache headers (needs `public/_headers`), `functions/api/contact.js` does not log unexpected exceptions in `catch`, and `public/sitemap.xml` / `public/robots.txt` still reference removed Vue routes/metadata.

Severity — default scale in `.ai/prompts/audits/operations.md` and `docs/conventions/auditing.md`.

## Summary

| # | Finding | Severity | Location |
| --- | --- | --- | --- |
| 1 | `OP1`: Security and immutable asset cache headers live in `netlify.toml`, which Cloudflare Pages ignores | Medium | `netlify.toml:10-23` |
| 2 | `OP2`: `functions/api/contact.js` `catch` block does not log unexpected errors (`console.error`) | Medium | `functions/api/contact.js:88-93` |
| 3 | `OP3`: `public/sitemap.xml` lists retired `/wppost` route and `public/robots.txt` references Vue 3 | Low | `public/sitemap.xml:45-49` · `public/robots.txt:5,10-12` |
| 4 | `OP4`: Local Node runtime (`v22.23.5`) differs from CI/deploy Node `24` (no `.node-version` / `.nvmrc`) | Low | `.github/workflows/ci.yml:26` |

## Environment Parity

| Dimension | Local (observed) | CI (`.github/workflows/ci.yml`) | Staging / Production (Cloudflare Pages, repo-configured) |
| --- | --- | --- | --- |
| Runtime | Node `v22.23.5` · `pnpm@12.15.0` | Node `24` · `pnpm@12.15.0` | Node `24` / `pnpm@12` (`netlify.toml:7-8`; CF Pages UI not checked) |
| Build & Output | `pnpm build` (`output: 'export'`) -> `out/` | `pnpm build` -> `out/` | `pnpm build` -> `out/` (`.github/workflows/deploy.yml:4`) |
| Database / Cache / Queues | None (`ADR-0002`) | None | None |
| Mail Relay | Mocked in E2E / Wrangler local | Not executed in CI | Cloudflare Pages Function `functions/api/contact.js` (`RESEND_API_KEY`, `TO_EMAIL`, `FROM_EMAIL`) |
| Env Validation | `src/env.ts` (`NEXT_PUBLIC_SITE_URL`, Zod) | Same at build time | Same at build time; runtime `RESEND_API_KEY` checked in `contact.js:37-45` |

## 1. OP1: Security and Cache Headers Configured in `netlify.toml` Instead of Cloudflare Pages `_headers`

- **Location:** `netlify.toml:10-23`
- **Evidence:** `netlify.toml` defines `Content-Security-Policy`, `Referrer-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, and `/_next/static/*` `Cache-Control: public, max-age=31536000, immutable`. However, [`ADR-0001`](../adr/0001-nextjs-app-router-rethink.md) and `.github/workflows/deploy.yml:2-4` specify **Cloudflare Pages** as the production host, and no `public/_headers` file exists (`ls public/` shows `_redirects`, `models/`, `robots.txt`, `sitemap.xml`).
- **Impact:** Cloudflare Pages does not read `netlify.toml`; static responses from `out/` will lack CSP, `X-Frame-Options`, `X-Content-Type-Options`, and explicit `/_next/static/*` immutable headers unless configured separately in Cloudflare Transform Rules.
- **Fix:** Add `public/_headers` mirroring the security and `/_next/static/*` cache headers in Cloudflare Pages syntax, and remove `netlify.toml` once Netlify support is retired.

## 2. OP2: Uncaught Request/Runtime Exceptions Not Logged in Mail Relay

- **Location:** `functions/api/contact.js:88-93`
- **Evidence:** Upstream Resend API failures (`!resendResponse.ok`) log via `console.error("Resend API error:", errText)` at `functions/api/contact.js:77`, whereas the outer `catch (err)` block at lines `88-93` returns a 500 JSON response without calling `console.error`.
- **Impact:** Unexpected runtime failures (malformed JSON bodies, `fetch` network errors) leave no log line in Cloudflare Pages Function logs for debugging.
- **Fix:** Log the error with `console.error` in `functions/api/contact.js:88-93` while returning a generic client error message (paired with Architecture Conformance finding `SF1`).

## 3. OP3: Stale Route and Stack Metadata in `public/sitemap.xml` and `public/robots.txt`

- **Location:** `public/sitemap.xml:45-49` and `public/robots.txt:5,10-12`
- **Evidence:** `public/sitemap.xml:45-49` includes `<loc>https://shakilnwz.pages.dev/wppost</loc>`, which has no corresponding route under `src/app/` (WordPress filtering moved into `/projects` per `0002`). `public/robots.txt:5,10-12` still lists `"Vue.js Developer, ... Vue 3"` and `"Web Developer Portfolio"` in header comments.
- **Impact:** Search crawlers receive a 404 URL (`/wppost`) from the sitemap after deploy.
- **Fix:** Remove the `/wppost` entry from `public/sitemap.xml` (and update `<lastmod>`), and clean up stale Vue/portfolio comments in `public/robots.txt`.

## 4. OP4: Node Major Version Unpinned Locally vs CI

- **Location:** `.github/workflows/ci.yml:26`, `.github/workflows/deploy.yml:27`, and `netlify.toml:7`
- **Evidence:** CI and deploy configs run Node `24`, while the local environment runs Node `v22.23.5` with no `.node-version` or `.nvmrc` file in the repository root.
- **Impact:** Minor environment parity drift between local and CI builds.
- **Fix:** Add a `.node-version` file specifying `24` (matching CI) if contributors use `mise`/`fnm`/`nvm`.

## Not checked

- **Cloudflare Pages dashboard configuration:** Build command, output directory, Node version override, preview branch deployment rules (`nextjs-rethink`), production environment secrets (`RESEND_API_KEY`, `TO_EMAIL`, `FROM_EMAIL`), and Cloudflare Web Analytics / function log retention are configured outside the repository.
- **External health check / uptime alerting and Resend delivery:** No `/api/health` endpoint or external monitoring configuration exists in the repository; alert setup on Cloudflare/Resend was not inspected.
- **Staging preview deploy execution:** Branch `nextjs-rethink` preview deployment and live `POST /api/contact` execution via Wrangler were not run in this read-only audit.
