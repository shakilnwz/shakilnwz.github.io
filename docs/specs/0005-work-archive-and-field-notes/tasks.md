# 0005: Tiered Work Archive and Field Notes — tasks

Ordered steps building [`spec.md`](spec.md) per [`design.md`](design.md). Acceptance tests are written and seen failing before implementation.

**Progress:** 2 of 6 done

## Tasks

- [ ] **T1 — Acceptance tests for Work Archive tiers, filters, Field Notes, and URL refusal, failing** · R1, R2, R3, R4, R5, R6, R7
  - **Does:** Write Vitest schema, unit, and component tests (`[0005.R1]`–`[0005.R7]`) covering Flagship Dossier inline `<details>` expansion, exclusion of `freeCodeCamp`, Production Archive discipline filtering + live counts + empty fallback, `javascript:` URL refusal, 3 local static Field Notes + external LinkedIn link + `notFound()` fallback; plus Playwright E2E checks (`@0005.R1`–`@0005.R7`).
  - **Done when:** `pnpm test` executes `[0005.*]` tests and fails prior to module updates.
- [x] **T2 — Implement tiered `showcase` Zod v4 schemas and curated dataset** · R1, R2, R3, R6
  - **Does:** Update `src/modules/showcase/schemas.ts`, `data.ts`, and `index.ts` to validate `tier: 'flagship'` and `tier: 'archive'` entries (with `freeCodeCamp` removed and concrete engineering context/decisions/outcomes populated).
  - **Done when:** `[0005.R1]` and `[0005.R6]` schema tests pass.
- [ ] **T3 — Implement `FlagshipDossier`, `ProductionArchive`, and `/projects` page** · R1, R2, R3, R7
  - **Does:** Build `src/modules/showcase/ui/flagship-dossier.tsx` (`<details>` Technical Specification panel), `production-archive.tsx` (keyboard-accessible discipline filters, counts, empty fallback, `sanitizeExternalHref`), and wire `src/app/projects/page.tsx`.
  - **Done when:** `[0005.R1]`, `[0005.R2]`, `[0005.R3]`, and `[0005.R7]` tests pass.
- [x] **T4 — Implement discriminated `writing` Zod v4 schema and 4-entry Field Notes inventory** · R3, R4, R6
  - **Does:** Update `src/modules/writing/schemas.ts`, `data.ts`, and `index.ts` with the `kind: 'note' | 'external'` union holding the 3 static engineering notes plus the verified external LinkedIn post.
  - **Done when:** `[0005.R4]` and `[0005.R6]` writing schema tests pass.
- [ ] **T5 — Implement Field Notes index and static `/articles/[slug]` route** · R3, R4, R5, R7
  - **Does:** Build `src/modules/writing/ui/field-notes-ledger.tsx`, `field-note-article.tsx`, `src/app/articles/page.tsx`, and `src/app/articles/[slug]/page.tsx` (`generateStaticParams()`, `dynamicParams = false`, `notFound()`).
  - **Done when:** `[0005.R4]`, `[0005.R5]` tests pass and `pnpm build` emits static HTML files in `./out/articles/*.html`.
- [ ] **T6 — Verify** · all
  - **Does:** Run `pnpm test`, `pnpm test:e2e --grep @0005`, `pnpm build`, scoped `spec-conformance` audit, update `0005` to `Implemented`, and mark `0002` `Superseded by 0005`.
  - **Done when:** All `[0005.*]` and `@0005.*` tests pass and `./.ai/bin/check` exits `0`.

## Notes

- Supersedes `0002-interactive-showcase-and-timeline` once approved and implemented (`src/modules/timeline` is retired into `src/modules/profile` under `ADR-0003` and `0006`).
