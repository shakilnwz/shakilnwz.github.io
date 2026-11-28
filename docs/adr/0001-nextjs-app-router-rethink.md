# ADR-0001: Rethink Personal Portfolio on Next.js App Router Deployed to Cloudflare Pages

- **Status:** Accepted
- **Date:** 2026-11-27
- **Deciders:** Shakil Nawaz (Project Owner)
- **Supersedes:** none
- **Related:** [Next.js Rethink Plan](../plans/nextjs-rethink.md) · [Architecture Context](../architecture/context.md) · [Glossary](../reference/glossary.md)

## Context

The live portfolio on `main` (`9640818`) uses Vue 3, Vite 8, Tailwind CSS v4, `three`, and GSAP, deploying static assets to Cloudflare Pages on pushes to `main` while handling inquiry submissions through the existing Cloudflare Pages Function at `functions/api/contact.js` (Resend API).

The owner wants a complete architectural and visual rethink in branch `nextjs-rethink` using Next.js App Router with modern frosted dark glass UI, interactive 3D visuals, and stripped-back copy (`<= 65` rendered words in opening fold, zero text bloat), strictly following the installed Next.js (`docs/conventions/stack-nextjs.md`) and React (`docs/conventions/stack-react.md`) profiles.

Key constraints settled on 2026-11-27:
- **Hosting:** Production deploys to **Cloudflare Pages** when `nextjs-rethink` is merged into `main`.
- **3D bundle weight:** Evaluate both **vanilla `three` + custom TypeScript hooks/GSAP** and **`@react-three/fiber` (`+ @react-three/drei` minimal primitives)** against the full planned 3D feature set, and ship whichever produces the smaller built bundle.
- **Interaction style:** Simpler, direct interactions over layered drawers or modal chrome.
- **Rule alignment:** `stack-nextjs.md`, `stack-react.md`, and `.ai/rules/{nextjs,react}.md` are installed alongside existing Vue rules during the branch transition.

## Options considered

1. **Next.js App Router (`Frontend / BFF` static export mode via `output: 'export'`) + existing `functions/api/contact.js`**
   - Pros: zero SSR cold-start latency on Cloudflare Pages; reuses proven `functions/api/contact.js` Resend relay on `/api/contact`; strict React Server Component pre-rendering to flat static HTML; smaller edge bundle; simple deploy parity.
   - Cons: dynamic interactive state stays inside small `'use client'` leaf components; full-stack Next.js Server Actions are unavailable with `output: 'export'`.
2. **Next.js Full-Stack on Cloudflare via OpenNext adapter**
   - Pros: supports runtime Server Actions inside Next.js itself.
   - Cons: extra Cloudflare worker adapter complexity and runtime overhead for a static-content portfolio with one single mail relay endpoint already solved cleanly by `functions/api/contact.js`.

## Decision

Adopt **Option 1: Next.js App Router (React 19 + TypeScript strict + Tailwind CSS v4 + Zod) in static-export Frontend mode (`output: 'export'`) paired with Cloudflare Pages + `functions/api/contact.js`**.

Under `docs/conventions/stack-nextjs.md`, isolate the 3D scene behind a single client stage boundary (`src/shared/stage/`) and implement the benchmark comparison before locking permanent 3D dependencies: whichever implementation (vanilla `three` + custom shaders/GSAP vs `@react-three/fiber` + custom shaders/GSAP) yields the smaller gzipped client JS bundle for equal visual/interactive features becomes the shipped stage adapter.

## Consequences

- **Positive:** Immediate static loads on Cloudflare Pages edge CDN; preserved `functions/api/contact.js` Resend mail endpoint without rewriting server secrets handling; strict typed routing (`typedRoutes: true`), image/font optimization, and zero Vue runtime overhead once migrated; empirically minimal 3D client payload.
- **Negative / trade-offs:** Two temporary 3D stage prototypes evaluated cleanly via `@next/bundle-analyzer` before deleting the heavier option; full migration of `.vue` modules into `src/app/` and `src/modules/` per `stack-nextjs.md`.
- **Rules:** `.ai/rules/nextjs.md`, `.ai/rules/react.md`, `docs/conventions/stack-nextjs.md`, and `docs/conventions/stack-react.md` are installed; `AGENTS.md` Phase 0 bootstrap will narrow `Stacks` cleanly to `Next.js · React` once migration replaces Vue sources.
- **Follow-ups:** Approve `ADR-0002` (module layout under `src/app/`, `src/modules/`, `src/shared/`) and package installs (`next`, `react`, `react-dom`, `typescript`, `zod`, testing & lint gates), close `G0`, then build specs `0001`–`0003`.

## Revisit when

Dynamic user-authored content, database persistence, or runtime Server Actions become necessary, requiring migration from `output: 'export'` to Cloudflare Worker SSR (`@opennextjs/cloudflare`).
