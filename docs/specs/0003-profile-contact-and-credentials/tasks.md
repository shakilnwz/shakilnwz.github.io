# 0003: Profile, Printable Credentials, and Accessible Inquiry — tasks

Ordered steps building [`spec.md`](spec.md) per [`design.md`](design.md). Acceptance tests are written and seen failing before implementation.

**Progress:** 7 of 7 done

## Tasks

- [x] **T1 — Acceptance tests for Portrait exclusivity, A4 print layout, Inquiry accessibility/submission, route titles, and secret safety, failing** · R1, R2, R3, R4, R5, R6, R7
  - **Does:** Write Vitest tests (`[0003.R1]`, `[0003.R3]`, `[0003.R6]`, `[0003.R7]`) covering Portrait absence/presence, Inquiry validation refusal (zero `fetch`, `aria-invalid`, `aria-describedby` dynamic linking, first-invalid focus, polite live announcement), upstream refusal retaining typed inputs, and `functions/api/contact.js` error/secret boundary; plus Playwright E2E tests (`@0003.R1`–`@0003.R7`) covering print media emulation, `naturalWidth > 0`, route titles, and mocked `/api/contact`.
  - **Done when:** `pnpm test` runs `[0003.*]` and fails before implementation.
- [x] **T2 — Implement `AboutView`, `ResumeSheet`, and `BiodataSheet` in `src/modules/profile/` + print CSS** · R1, R2, R5
  - **Does:** Add `src/modules/profile/ui/{about-view,resume-sheet,biodata-sheet}.tsx` with `next/image` Portrait (`avatar-formal.webp`), A4 two-column print layout, `break-inside-avoid` rules, and `Print / Save PDF` button; export from `src/modules/profile/index.ts`.
  - **Done when:** `[0003.R1]` tests pass and `/about`, `/resume`, `/bio` build cleanly.
- [x] **T3 — Implement `ArticleCard` / `ArticlesList` in `src/modules/writing/`** · R5
  - **Does:** Add `src/modules/writing/ui/article-card.tsx` with `next/image` thumbnail (`deno-vite.webp`) and `sanitizeExternalHref` guard; export from `src/modules/writing/index.ts` and wire to `/articles` and Home Writing section.
  - **Done when:** Writing section and `/articles` render cleanly with `pnpm build`.
- [x] **T4 — Implement accessible `ContactForm` in `src/modules/inquiry/` and harden `functions/api/contact.js`** · R3, R6, R7
  - **Does:** Build `src/modules/inquiry/ui/contact-form.tsx` with `ContactFormSchema` validation, `aria-invalid="false"` initial state synced to `"true"` on invalid submit/blur, dynamic `aria-describedby`, polite live region, first-invalid focus, and non-destructive error toast on refusal; update `functions/api/contact.js` length checks and generic error handling (`SF1`/`OP2`).
  - **Done when:** `[0003.R3]`, `[0003.R6]`, and `[0003.R7]` tests pass.
- [x] **T5 — Wire `/about`, `/resume`, `/bio`, `/articles`, `/contact` pages and verify route metadata** · R1, R4, R5
  - **Does:** Connect the module components to `src/app/{about,resume,bio,articles,contact}/page.tsx` and Home Writing section; verify `<Title> | Shakil Nawaz` metadata without em-dashes.
  - **Done when:** `pnpm typecheck`, `pnpm lint`, `pnpm test`, and `pnpm build` pass.
- [x] **T6 — Run Playwright E2E suite for `0003` against `./out`** · R1, R2, R3, R4, R5, R6, R7
  - **Does:** Run `pnpm build && pnpm test:e2e --grep @0003` verifying Portrait exclusivity, A4 print emulation, image `naturalWidth > 0`, route titles, and Inquiry validation/submission with mocked `/api/contact`.
  - **Done when:** All `@0003.*` Playwright tests pass and bundle scan confirms `0` `RESEND_API_KEY` hits in `out/_next/`.
- [x] **T7 — Verify** · all
  - **Does:** Run scoped `spec-conformance` audit for `0003`, close findings, mark `0003` `Implemented`, and verify `./.ai/bin/check`.
  - **Done when:** Every requirement `0003.R1`–`0003.R7` traces to passing tests and `./.ai/bin/check` exits `0`.
