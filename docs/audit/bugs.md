# Bug Audit

Living record of reachable defects across `shakilnwz.github.io`, kept current: when a row closes, its status changes rather than a note being appended. Paths are relative to the repository root.

| | |
| --- | --- |
| **Opened** | 2026-11-28, on `nextjs-rethink` at `d6c92a6` |
| **Origin** | first run (G2.6 build-phase audit) |
| **Scope** | All 5 modules (`src/modules/{inquiry,profile,showcase,timeline,writing}/`), `src/app/`, `src/shared/`, `src/env.ts`, `functions/api/contact.js`. Excluded: convention/layering drift (`architecture.md`), naming, missing tests (`test-coverage.md`), and unbuilt risks without triggers. |
| **Method** | Mapped the main flows (static rendering + 3D stage choreography, Showcase filtering, Skill Timeline stepping, Inquiry Form validation & Cloudflare relay), read every entry point and interactive component end to end, and executed `pnpm test` (`25` tests) and `pnpm test:e2e` (`7` Chromium journeys). |
| **Verification** | Zero Critical, High, or Medium bugs identified; all three Low edge-case findings re-read directly against `functions/api/contact.js`, `src/modules/inquiry/ui/contact-form.tsx`, and `src/shared/lib/http.ts` at `d6c92a6`. |
| **Last verified** | 2026-11-28 at `8d8a62c` |

## What "fixed" means here

A bug is fixed when its trigger, replayed against HEAD, no longer produces the wrong outcome and a tagged regression test proves it.

Severity — **C**ritical: money, accounts, or admin surface exposed; data loss in main flow. **H**igh: wrong money or state; main flow broken. **M**edium: secondary flow broken or guarantee silently void. **L**ow: edge case, cosmetic wrong data, or 500 on malformed input. IDs are severity-prefixed (`C`, `H`, `M`, `L`), never reused.

## Status

**3 closed · 0 open** — 0 Critical · 0 High · 0 Medium · 0 Low open.

| # | Item | Area | Status |
| --- | --- | --- | --- |
| L1 | JSON `null` or primitive root body returns HTTP 500 instead of 400 in `contact.js` | Inquiry relay | ✅ Fixed — `8d8a62c` (type guard + `[0003.R7]` test) |
| L2 | Rapid `Enter` key press inside `ContactForm` inputs while submitting lacks an early in-flight guard | Inquiry UI | ✅ Fixed — `8d8a62c` (`if (isSubmitting) return;`) |
| L3 | Non-JSON upstream 5xx response from `/api/contact` maps to `status: 0` network error in `postJson` | Shared HTTP client | ✅ Fixed — `8d8a62c` (safe JSON parse + `[0003.R7]` test) |

## L1. Malformed Non-Object JSON Payload Causes 500 in Mail Relay

- **Location:** `functions/api/contact.js:13-14`
- **Evidence:** `const body = await request.json(); const { name, email, message } = body;` destructures `body` without checking `body && typeof body === 'object'`.
- **Trigger:** Send `POST /api/contact` with `Content-Type: application/json` and body `null`.
- **Impact:** Throws `TypeError: Cannot destructure property 'name' of 'body' as it is null`, caught by the 500 handler instead of returning HTTP 400 validation error.
- **Fix:** Guard `if (!body || typeof body !== 'object')` and return HTTP 400 before destructuring (Phase 3 hardening).

## L2. Missing In-Flight Re-Entry Guard in `ContactForm` Submit Handler

- **Location:** `src/modules/inquiry/ui/contact-form.tsx:125-145`
- **Evidence:** The submit `<BaseButton disabled={isSubmitting}>` disables click activation while submitting, but `handleSubmit` does not return early when `isSubmitting` is already `true`.
- **Trigger:** Press `Enter` rapidly twice inside an input field in `ContactForm` while `submitContactInquiry` is awaiting network completion.
- **Impact:** Could dispatch a duplicate `POST /api/contact` request before the first resolves.
- **Fix:** Add `if (isSubmitting) return;` at the top of `handleSubmit` (Phase 3 hardening).

## L3. Non-JSON 5xx Body Reported as `status: 0` Network Error

- **Location:** `src/shared/lib/http.ts:17,40-46`
- **Evidence:** `const raw: unknown = await res.json();` executes unconditionally before checking `res.ok`, inside a single `try/catch` returning `{ ok: false, status: 0, message: 'Network error...' }`.
- **Trigger:** Cloudflare edge returns an HTML 502/503 error page (e.g., Worker exception outside `contact.js`) to `postJson`.
- **Impact:** `res.json()` throws `SyntaxError`, masking the actual HTTP status code (`502`/`503`) as a client network error (`status: 0`).
- **Fix:** Parse JSON safely (`try { raw = await res.json(); } catch { raw = null; }`) so non-OK HTTP responses preserve `res.status` (Phase 3 hardening).

## Not checked

- Live Resend API delivery, rate limits, and Cloudflare Pages runtime logs (configured outside the repository).

## Backlog

| Item | Area | Note |
| --- | --- | --- |
| — | — | None |
