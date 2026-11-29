# 0006: Engineering Profile, Structured Dispatch Desk, and Light A4 Credential Sheets — tasks

Ordered steps building [`spec.md`](spec.md) per [`design.md`](design.md). Acceptance tests are written and seen failing before implementation.

**Progress:** 0 of 6 done

## Tasks

- [ ] **T1 — Acceptance tests for About, Portrait exclusivity, light A4 sheets, Dispatch Desk, and relay guards, failing** · R1, R2, R3, R4, R5, R6, R7
  - **Does:** Write Vitest tests (`[0006.R1]`–`[0006.R5]`, `[0006.R7]`) covering 3-row `CareerTrajectory` (zero "Currently learning" badges), `ContactForm` topic radio group + `website` honeypot + invalid focus management + upstream refusal retention, `functions/api/contact.js` `405` non-POST + honeypot suppression + topic validation, and Credential Sheet `EmblemMark` brand variant; plus Playwright E2E tests (`@0006.R1`–`@0006.R6`) verifying Portrait exclusivity, A4 print emulation, zero `three` scripts on `/resume`/`/bio`, and route titles.
  - **Done when:** `pnpm test` runs `[0006.*]` tests and fails prior to implementation.
- [ ] **T2 — Retire `src/modules/timeline/` and consolidate `src/modules/profile/`** · R1, R6
  - **Does:** Migrate `avatar-formal.webp` into `public/images/avatar-formal.webp`, move structured career history into `src/modules/profile/` (`CareerTrajectorySchema`, `OperatingPrinciples`, updated `Resume` & `Biodata` Zod v4 records), delete `src/modules/timeline/`, and implement `src/modules/profile/ui/about-view.tsx` and `src/app/about/page.tsx`.
  - **Done when:** `[0006.R1]` and `[0006.R6]` tests pass and `pnpm lint` verifies module boundaries with zero `timeline` imports.
- [ ] **T3 — Implement isolated light A4 `/resume` and `/bio` Credential Sheets** · R2, R4, R5, R6
  - **Does:** Build `PrintSheet` wrapper, `CopyButton`, updated `resume-sheet.tsx` and `biodata-sheet.tsx` featuring `EmblemMark` (`variant="brand"`), single-A4 bio tuning, 1-to-2 page A4 resume pagination, and zero `three`/`gsap` imports on `src/app/resume/page.tsx` and `src/app/bio/page.tsx`.
  - **Done when:** `[0006.R2]` and `[0006.R5]` unit/chunk tests pass and Chromium A4 Print-to-PDF check verifies clean page layout.
- [ ] **T4 — Upgrade `src/modules/inquiry/` and `functions/api/contact.js`** · R3, R7
  - **Does:** Update `ContactFormSchema` (`topic` radio enum + `website` honeypot), build `DispatchDesk` (`5/7` split with email `CopyButton`, Dhaka `UTC+6` clock, accessible `ContactForm`), and update `functions/api/contact.js` with `405` non-POST guard, `topic` validation, and silent honeypot suppression.
  - **Done when:** `[0006.R3]` and `[0006.R7]` tests pass.
- [ ] **T5 — Audit route titles across `src/app/*/page.tsx`** · R4
  - **Does:** Verify every route (`/` through `/bio` and `/articles/[slug]`) exports clean `Metadata` titles without em-dashes or legacy branding phrases.
  - **Done when:** `[0006.R4]` title synchronization tests pass.
- [ ] **T6 — Verify** · all
  - **Does:** Run `pnpm test`, `pnpm test:e2e --grep @0006`, `pnpm build`, chunk isolation verification on `/resume` and `/bio`, scoped `spec-conformance` audit, update `0006` to `Implemented`, and mark `0003` `Superseded by 0006`.
  - **Done when:** All `[0006.*]` and `@0006.*` tests pass and `./.ai/bin/check` exits `0`.

## Notes

- Supersedes `0003-profile-contact-and-credentials` once approved and implemented.
- Phase 1 (`2026-11-29`) completed the `T2` data/cleanup portion (`public/images/avatar-formal.webp`, `src/modules/timeline/` removed, `CareerTrajectory` & `OperatingPrinciples` schemas/data added in `src/modules/profile/`); `about-view.tsx` and `/about` UI integration finish in Phase 3.
