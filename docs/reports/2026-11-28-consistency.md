# Consistency Report: Shared Boundaries Converged; One Keyboard-Nav Duplication

| | |
| --- | --- |
| **Taken** | 2026-11-28 |
| **Branch** | `nextjs-rethink` |
| **Commit** | `d6c92a6` — *feat: implement specs 0001-0003 for Phase 2 build* |
| **Scope** | All 5 modules (`inquiry`, `profile`, `showcase`, `timeline`, `writing`), `src/shared/`, `src/app/`, `functions/api/contact.js`, and `src/assets/*.json`. Excluded: naming alone and unreachable dead code. |
| **Method** | Cross-cutting concern grep (`sanitizeExternalHref`, `postJson`, `process.env`, `splitHtmlLineBreaks`, `ArrowRight`/`ArrowLeft` handlers), client-vs-server schema comparison (`ContactFormSchema` vs `functions/api/contact.js`), and comparison of all sibling UI components at `d6c92a6`. |
| **Verification** | Zero High findings identified; verified `K1`–`K3` directly against `focus-selector.tsx`, `skill-timeline.tsx`, `about-view.tsx`, `resume-sheet.tsx`, and `biodata-sheet.tsx` at `d6c92a6`. |
| **Prompt** | `.ai/prompts/audits/consistency.md` |
| **Supersedes** | none |
| **Working tree** | Clean at `d6c92a6` |
| **Status** | Inventory only. Nothing moved, nothing edited. |

Cross-cutting security and transport concerns have converged onto single shared mechanisms (`sanitizeExternalHref`, `postJson`, `parseEnv`, `splitHtmlLineBreaks`, and aligned client/server contact length validation), leaving **0 High** discrepancies. One Medium duplication exists where `FocusSelector` and `SkillTimeline` implement nearly identical keyboard tab-index navigation helpers separately (`K1`), alongside two Low cosmetic formatting differences (`K2`, `K3`).

Severity — default scale in `.ai/prompts/audits/consistency.md` and `docs/conventions/auditing.md`.

## Summary

| # | Finding | Severity | Location |
| --- | --- | --- | --- |
| 1 | `K1`: Tablist keyboard-navigation helper duplicated between `FocusSelector` and `SkillTimeline` | Medium | `focus-selector.tsx:11-24` · `skill-timeline.tsx:12-25` |
| 2 | `K2`: Date range and metadata separator styles differ across `SkillTimeline` (`|`) and profile sheets (`-`) | Low | `skill-timeline.tsx:76` · `about-view.tsx:107` |
| 3 | `K3`: Portrait frame radius differs between `ResumeSheet` (`rounded-full`) and `AboutView`/`BiodataSheet` (`rounded-2xl`) | Low | `resume-sheet.tsx:44` · `about-view.tsx:17` |

## Concern Matrix

| Concern | Mechanism (`src/` & `functions/`) | Consistent? |
| --- | --- | --- |
| External URL sanitization | `sanitizeExternalHref` (`src/shared/lib/urls.ts`) | Yes (used across `BaseButton`, `SocialLink`, `ProjectCard`, `ArticleCard`, `ResumeSheet`, `BiodataSheet`, and Zod schemas) |
| HTTP transport | `postJson` (`src/shared/lib/http.ts`) | Yes (sole network caller in `src/`) |
| Environment reading | `parseEnv` (`src/env.ts`) | Yes (sole `process.env` reader in `src/`) |
| Line-break parsing in JSON | `splitHtmlLineBreaks` (`src/modules/profile/data.ts`) | Yes (used by both `AboutView` and `ResumeSheet`; zero `dangerouslySetInnerHTML`) |
| Contact validation rules | `ContactFormSchema` (`src/modules/inquiry/schemas.ts`) & `functions/api/contact.js` | Yes (both enforce `name` 2..120, email format, `message` 10..2000) |
| Tablist keyboard navigation | `getNextTabIndex` / `getNextMilestoneIndex` | Diverged (`K1`) |

## 1. K1: Duplicated Tablist Keyboard Navigation Helper

- **Location:** `src/modules/profile/ui/focus-selector.tsx:11-24` and `src/modules/timeline/ui/skill-timeline.tsx:12-25`
- **Variants:**

| Location | Behaviour | Verdict |
| --- | --- | --- |
| `src/modules/profile/ui/focus-selector.tsx:11-24` (`getNextTabIndex`) | Wraps `ArrowRight`/`ArrowDown`, `ArrowLeft`/`ArrowUp`, `Home`, `End` over `0..length - 1` | Converge into `src/shared/lib/` |
| `src/modules/timeline/ui/skill-timeline.tsx:12-25` (`getNextMilestoneIndex`) | Identical logic (`last = length - 1`) with identical key checks | Converge into `src/shared/lib/` |

- **Impact:** Duplicated keyboard-navigation logic across two modules; a future enhancement (e.g., RTL mirroring) would need to land in two places.
- **Fix:** Extract a single `getNextRovingIndex(key, index, length)` helper under `src/shared/lib/` and import it in both components (Phase 3 simplification).

## 2. K2: Minor Metadata Separator Drift

- **Location:** `src/modules/timeline/ui/skill-timeline.tsx:76` vs `src/modules/profile/ui/about-view.tsx:107`
- **Variants:**

| Location | Behaviour | Verdict |
| --- | --- | --- |
| `skill-timeline.tsx:76` | Renders `STEP 01 | February 2023` with `|` pipe separator | Keep distinct (label + date vs date range) or standardize |
| `about-view.tsx:107`, `resume-sheet.tsx:194`, `biodata-sheet.tsx:136` | Renders `${startdate} - ${enddate}` with ASCII hyphen | Canonical for date ranges |

- **Impact:** Cosmetic only; zero behavioural effect.
- **Fix:** Optional cosmetic alignment during Phase 3 polish.

## 3. K3: Portrait Container Shape Variance Across Credential Views

- **Location:** `src/modules/profile/ui/resume-sheet.tsx:44` vs `src/modules/profile/ui/about-view.tsx:17` and `src/modules/profile/ui/biodata-sheet.tsx:24`
- **Variants:**

| Location | Behaviour | Verdict |
| --- | --- | --- |
| `resume-sheet.tsx:44` | Circular `rounded-full` avatar frame | Intentional print CV accent |
| `about-view.tsx:17`, `biodata-sheet.tsx:24` | Rounded square `rounded-2xl` portrait frame | Canonical card frame |

- **Impact:** Cosmetic only; `object-cover object-top` and `data-testid="formal-portrait"` are identical across all three.
- **Fix:** Confirm whether circular résumé avatar is desired or align to `rounded-2xl` in Phase 3.

## Not checked

- Multi-app comparisons (single Next.js app per `ADR-0002`).
