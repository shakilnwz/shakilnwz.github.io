# Security Audit

Living record of security findings across `shakilnwz.github.io`, kept current: when a row closes, its status changes rather than a note being appended. Paths are relative to the repository root.

| | |
| --- | --- |
| **Opened** | 2026-11-28, on `nextjs-rethink` at `8d8a62c` |
| **Origin** | first run (G3.1 hardening audit) |
| **Scope** | All 10 App Router entries under `src/app/`, all 5 modules under `src/modules/`, `src/shared/`, `src/env.ts`, `functions/api/contact.js`, `public/_headers`, `netlify.toml`, `.github/workflows/`, `package.json`/`pnpm-lock.yaml`. Excluded: Cloudflare WAF, rate-limiting rules, DNS/TLS, and Resend dashboard configuration outside the repository. |
| **Method** | Walked all 7 public static routes and `POST /api/contact`; swept `src/` and `functions/` for raw HTML sinks, `process.env`, `window.open`, `fetch(`, and URL sanitization; inspected `git log --all -S` for secret prefixes; ran `pnpm audit`, `pnpm test`, and scanned `out/_next/static/chunks/*.js`. |
| **Verification** | Zero Critical and zero High findings identified; all Medium/Low hardening notes re-read directly against `functions/api/contact.js`, `public/_headers`, and `src/shared/lib/urls.ts` at `8d8a62c`. |
| **Last verified** | 2026-11-28 at `8d8a62c` |

## What "done" means here

Every surface conforms to [`security.md`](../conventions/security.md) and [`stack-nextjs.md`](../conventions/stack-nextjs.md) at HEAD, with zero reachable Critical or High exposures.

Severity — **C**ritical: credential exfiltration or account/admin takeover. **H**igh: void security control or stored XSS. **M**edium: platform abuse risk (unthrottled outbound mail relay) or non-sensitive disclosure. **L**ow: defense-in-depth hardening note with no reachable exploit path. IDs are severity-prefixed (`C`, `H`, `M`, `L`), never reused.

## Status

**0 closed · 2 open** — 0 Critical · 0 High · 1 Medium · 1 Low open.

| # | Item | Area | Status |
| --- | --- | --- | --- |
| M1 | Unauthenticated `POST /api/contact` has no application-level rate limiting in `functions/api/contact.js` | Inquiry relay | ❌ Open (Backlogged — Cloudflare WAF outside repo) |
| L1 | CSP in `public/_headers` permits `'unsafe-inline'` and `'unsafe-eval'` for static Next.js hydration and Three.js shaders | HTTP headers | ❌ Open (Backlogged) |

## Attack Surface Appendix

| Surface | Count | Routes / Endpoints | Authentication | Notes |
| --- | ---: | --- | --- | --- |
| Public Static Pages | 7 | `/`, `/about`, `/articles`, `/bio`, `/contact`, `/projects`, `/resume` | None (`output: 'export'`) | Pre-rendered static HTML; zero `NEXT_PUBLIC_*` secrets |
| Inquiry Mail Relay | 1 | `POST /api/contact` (`functions/api/contact.js`) | None (public JSON form) | Validates `name` (2..120), email, `message` (10..2000); HTML-escapes email body; returns generic 500 on unexpected error |
| Outbound HTTP Clients | 1 | `https://api.resend.com/emails` (`functions/api/contact.js:55`) | Server env `RESEND_API_KEY` | Base URL hardcoded; `env.RESEND_API_KEY` never enters `out/_next/` |

### Checklist Verification

- **Raw HTML / XSS:** `0` `dangerouslySetInnerHTML`, `innerHTML`, or `v-html` sinks in `src/`. All external anchors pass `sanitizeExternalHref` (`http:`/`https:` only); `functions/api/contact.js:100-107` escapes `&`, `<`, `>`, `"`, `'` before embedding user fields in HTML email.
- **Secrets in Repo & Bundles:** `git log --all -S "RESEND_API_KEY"` and `pnpm audit` (`0` advisories) clean; `out/_next/static/chunks/` contains zero `RESEND_API_KEY` matches (verified by `@0003.R7`).
- **Headers:** `public/_headers` configures `Content-Security-Policy`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Permissions-Policy`.

## M1. Unthrottled Public Mail Relay Endpoint

- **Location:** `functions/api/contact.js:1-108`
- **Evidence:** `onRequestPost` accepts unauthenticated `POST /api/contact` JSON payloads and forwards valid submissions to `https://api.resend.com/emails` without per-IP rate limiting or challenge verification inside the function (`security.md:87-88`).
- **Impact:** Automated bots posting valid JSON payloads could consume Resend monthly email quota unless throttled at Cloudflare's edge.
- **Fix:** Configure Cloudflare WAF Rate Limiting rules on `/api/contact` in the Cloudflare dashboard (outside repo) or add Turnstile verification in a future spec if spam volume warrants it.

## L1. Permissive Script CSP Directives for Static Export

- **Location:** `public/_headers:2`
- **Evidence:** `Content-Security-Policy` includes `script-src 'self' 'unsafe-inline' 'unsafe-eval'` to accommodate Next.js static export inline hydration scripts and WebGL shader compilation.
- **Impact:** Weakens script-injection defense in depth relative to nonce-based CSP (`stack-nextjs.md:145`), though static HTML renders zero user-supplied data (`0` XSS sinks).
- **Fix:** Migrate to nonce-based CSP only if moving off `output: 'export'` to edge SSR (`ADR-0001`).

## Not checked

- Cloudflare dashboard WAF rules, rate limits, TLS settings, and Resend account API key rotation (outside repository).

## Backlog

| Item | Area | Note |
| --- | --- | --- |
| `M1` | Inquiry relay | Handled via Cloudflare edge WAF outside repo (`ADR-0001`) |
| `L1` | HTTP headers | Required by `output: 'export'` static hydration without edge SSR nonces |
