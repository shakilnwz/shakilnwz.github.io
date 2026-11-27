# ADR-0002: Single-App Next.js Module Layout and Level 1 Modularity

- **Status:** Accepted
- **Date:** 2026-11-27
- **Deciders:** Shakil Nawaz (Project Owner)
- **Supersedes:** none
- **Related:** [ADR-0001](0001-nextjs-app-router-rethink.md) · [Architecture Context](../architecture/context.md) · [Architecture Conventions](../conventions/architecture.md) · [Next.js Profile](../conventions/stack-nextjs.md)

## Context

`ADR-0001` adopts Next.js App Router (`output: 'export'`) deployed to Cloudflare Pages with the existing Resend handler at `functions/api/contact.js`. Before writing Phase 1 application code, `G0.3` requires recording the repository's top-level directory shape, bounded modules, and modularity level under `docs/conventions/architecture.md`.

## Options considered

1. **Monorepo workspace (`apps/web`, `packages/ui`)**
   - Pros: strict workspace package boundaries if multiple deployables existed.
   - Cons: unnecessary build/tooling overhead for a single deployable portfolio (`docs/conventions/frontend.md`: monorepo is for multiple deployables, not one app).
2. **Single Next.js App (`src/app/`, `src/modules/`, `src/shared/`) at Level 1 code modularity**
   - Pros: separates routing (`src/app/`) cleanly from domain slices (`src/modules/*`) and domain-agnostic glass/3D primitives (`src/shared/`); enforces barrel imports (`src/modules/<name>/index.ts`) mechanically via ESLint import boundaries; matches `docs/conventions/stack-nextjs.md` directly.
   - Cons: requires retiring legacy root Vue components cleanly during Phase 1 migration.

## Decision

Adopt **Option 2: Single Next.js App with Level 1 (code) modularity**.

Top-level code layout on `nextjs-rethink`:
- `src/app/`: App Router pages, root layout wrapping persistent 3D `<StageCanvas>`, loading/error/not-found fallbacks, global CSS, and typed `<Link>` routing (`typedRoutes: true`). Contains zero domain logic.
- `src/modules/<module>/`: bounded domain modules (`showcase`, `timeline`, `profile`, `writing`, `inquiry`), each owning its static dataset or transport client, Zod `Schema` definitions, domain UI components, and public `index.ts` barrel export. No cross-module deep imports allowed.
- `src/shared/`: domain-agnostic frosted glass UI primitives (`ui/`), layout/navigation shell (`IdentityBar`, `SiteFooter`), utilities (`lib/`), and persistent 3D stage (`stage/`).
- `functions/api/`: Cloudflare Pages Functions (`contact.js`) providing `/api/contact` in production.
- `tests/`: Vitest unit/component suites (`[NNNN.Rn]` titles) and Playwright end-to-end journeys (`@NNNN.Rn` tags).

Level 2 (data isolation) and Level 3 (service boundaries) are waived because the application uses static build-time datasets and has no multi-module relational database or background queues (`ADR-0001`).

## Consequences

- **Positive:** Clean Next.js convention conformance, automated boundary checks via ESLint, zero premature monorepo complexity.
- **Negative / trade-offs:** Every inter-module dependency must cross explicit barrel files (`src/modules/*/index.ts`).
- **Rules:** Enforced via ESLint module boundary rules in Phase 1 (`G1.2` / `G1.3`).
- **Follow-ups:** Document public static and inquiry surfaces in `docs/architecture/surfaces.md` and begin Phase 1 Foundation.
