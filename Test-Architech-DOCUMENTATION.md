# PsychTestHub — Test Architecture & Documentation

This document explains **how the Big Five test is wired end-to-end**, **how a test is displayed to the user**, and **how to add a brand-new test** following the existing conventions.

> Scope note: The project is a **Next.js 14 (App Router) + TypeScript + Tailwind** application. The `AGENTS.md` guideline describes the design philosophy; the actual codebase uses React/Next. Always follow the existing code patterns shown below when extending it.

---

## 1. Architecture Overview

A test is composed of **five layers**. The Big Five test is the only one currently wired through all five; the rest are catalog placeholders.

| Layer | File | Responsibility |
|-------|------|----------------|
| 1. Test definition (content) | `src/data/test-definitions/*.json` | Questions, traits, translations, metadata |
| 2. Catalog (listing metadata) | `src/data/tests.ts` | Card info shown in grids/search |
| 3. Scoring engine | `src/lib/scoring.ts` | Types + `calculateScore()` |
| 4. Test engine (UI flow) | `src/components/test-engine/PsychologyModal.tsx` | Intro → Questions → Results modal |
| 5. Pages / entry points | `src/app/test/**`, `src/components/sections/FeaturedTests.tsx` | Landing page + navigation links |

Data flow:

```
JSON definition ─┐
                 ├─► PsychologyModal (intro/active/results) ─► calculateScore() ─► Radar chart + scores
tests.ts catalog ┘
        │
        └─► /test listing, Home FeaturedTests, Search  ──► link to /test/<slug>
```

---

## 2. How the Big Five Test Is Added & Shown

### 2.1 Test definition — `src/data/test-definitions/big-five-ipip-50.json`

A single JSON object keyed by the test id (`BIGFIVE_IPIP50`):

```jsonc
{
  "BIGFIVE_IPIP50": {
    "id": "BIGFIVE_IPIP50",
    "parentId": "cat_personality",
    "name": "Big Five Personality Test - OCEAN (IPIP-50)",
    "nameBN": "...", "nameES": "...", "nameIT": "...",
    "totalQuestions": 50,
    "time": "8-10 minutes",
    "source": "Goldberg, L. R. (1999)",
    "description": "...",
    "questions": [
      { "id": "q1", "trait": "E", "reverse": false,
        "textEN": "Am the life of the party.",
        "textES": "...", "textIT": "...", "textBN": "..." }
      // ... 50 total
    ]
  }
}
```

Question fields:
- `id` — unique within the test (`q1`…`q50`).
- `trait` — which dimension it feeds: `O`, `C`, `E`, `A`, `N`.
- `reverse` — `true` = reverse-scored (score becomes `6 - value`).
- `textEN` / `textES` / `textIT` / `textBN` — localized question text.

### 2.2 Catalog entry — `src/data/tests.ts`

`psychologyTests` is the master array of `PsychologyTest` objects. The Big Five entry:

```ts
{
  id: "big-five",
  slug: "big-five",
  title: "Big Five Personality",
  subtitle: "OCEAN Model",
  description: "...",
  category: "personality",
  questionCount: 50,
  durationMinutes: 8,
  isPopular: true,
  scientificBasis: "Goldberg's IPIP-50 (1999)",
  viralTag: "#BigFive",
  icon: "🧠",
}
```

This object drives the **cards** in the `/test` grid, the home **Featured Tests**, and **search**.

### 2.3 Scoring engine — `src/lib/scoring.ts`

- Defines `Question`, `TestDefinition`, `Locale`, `RawScores`, `TraitResult`, `ScoringResult`.
- `calculateScore(test, answers)`:
  1. Sums `answers[question.id]` per trait, applying `6 - value` when `reverse`.
  2. Converts to percentage with `maxPossiblePerTrait = 5 * 10` (**hardcoded for 10 questions/trait × 5-point Likert**).
  3. Returns raw scores, percentages, and colored trait results.
- `TRAIT_LABELS` and `TRAIT_COLORS` are **hardcoded to the OCEAN traits** (`O/C/E/A/N`).

> ⚠️ This module is Big-Five specific. A test with different traits/scale needs its own scoring (see §4).

### 2.4 Test engine — `src/components/test-engine/PsychologyModal.tsx`

The interactive flow. Key facts:

- Imports the JSON **directly** and hardcodes it:
  ```ts
  import bigFiveData from "@/data/test-definitions/big-five-ipip-50.json";
  const test = bigFiveData.BIGFIVE_IPIP50 as unknown as TestDefinition;
  ```
- Three states (`type TestState = "intro" | "active" | "results"`):
  - **Intro** — hero visual, trust badges, `Start Test Now`.
  - **Active** — one question per screen, 5-point emoji Likert scale, sticky progress bar, auto-advance (500 ms), Previous/Next, `See Results` on last question.
  - **Results** — SVG radar chart (5 axes), per-trait score cards, "Personalized insight" (from `AI_RECOMMENDATIONS`), share buttons (Twitter/Pinterest/Reddit), Retake.
- **Autosave** to `localStorage` key `bigfive_progress_${locale}` and restore on reopen.
- Localized helper functions (`getStartLabel`, `getProgressLabel`, etc.) for `en`/`es`/`it`.

### 2.5 Landing page — `src/app/test/big-five/page.tsx`

- Client component with its own inline `t()` translation map.
- Sections: Hero (badge, title, stats, **Start Test Now** CTA) → "What You'll Discover" (5 trait cards) → "About This Test" → Instant-results preview.
- The CTA sets `isModalOpen = true`, rendering `<PsychologyModal />`.

### 2.6 Navigation / entry points

- **All-tests page** `src/app/test/page.tsx`: renders categories and cards from `psychologyTests`. Big Five links to `/test/big-five`; every other test links to `#<slug>` (a dead anchor placeholder).
  ```ts
  href={test.id === "big-five" ? "/test/big-five" : `#${test.slug}`}
  ```
- **Home Featured Tests** `src/components/sections/FeaturedTests.tsx`: same conditional link pattern, grouped by hardcoded `testIds`.
- **Navbar** `src/components/layout/Navbar.tsx` and **BottomNav** link to `/test`.

**Result:** Big Five is fully functional; all other 14 tests are catalog cards that currently lead nowhere.

---

## 3. Current Limitations (important before extending)

1. **Single-test coupling** — `PsychologyModal` imports one JSON and is hardcoded to OCEAN. It cannot render another test as-is.
2. **Hardcoded scoring** — `calculateScore` assumes traits `O/C/E/A/N`, 10 questions each, 5-point scale.
3. **Empty definition** — `src/data/test-definitions/attachment-style-ecr-r.json` exists but is **empty (0 bytes)**.
4. **Placeholder links** — non-Big-Five tests link to `#slug`, not real pages.
5. **No dynamic route** — there is no `src/app/test/[slug]/page.tsx`.

---

## 4. How to Add a New Test

Two paths are provided: **(A) the quick pattern-consistent path** (recommended to match today's code) and **(B) the scalable refactor** (recommended if you plan many tests).

### Path A — Add a test the same way Big Five is built

**Step 1 — Create the definition JSON**
Add `src/data/test-definitions/<test-id>.json` using the exact shape in §2.1. Choose trait keys and a `reverse` flag per question. Provide `textEN/ES/IT` (and `BN` if desired).

**Step 2 — Register it in the catalog**
Add an object to `psychologyTests` in `src/data/tests.ts` (§2.2). Use a unique `id`/`slug`, a valid `category` (`personality | relationships | mindDark | careerWellness`), and accurate `questionCount`/`durationMinutes`.

**Step 3 — Make the modal test-aware**
In `PsychologyModal.tsx`, replace the hardcoded import with the new JSON (or, better, pass the definition via props — see Path B). Update `LIKERT_OPTIONS`, `TRAIT_LABELS`, `TRAIT_COLORS`, and `AI_RECOMMENDATIONS` if the new test uses different traits or a different scale.

**Step 4 — Adjust scoring if traits differ**
If the test does **not** use O/C/E/A/N with 10 items each, update `src/lib/scoring.ts`:
- Generalize `RawScores`/`PercentageScores` (e.g. `Record<string, number>`).
- Compute `maxPossiblePerTrait` from the actual question count per trait instead of the `5 * 10` constant.
- Extend `TRAIT_LABELS` / `TRAIT_COLORS`.

**Step 5 — Create the landing page**
Add `src/app/test/<slug>/page.tsx` modeled on `big-five/page.tsx` (hero + discover + about + CTA opening the modal). Include `Metadata` for SEO like `/test/page.tsx` does.

**Step 6 — Wire navigation**
Update the conditional links so the new test resolves to its page:
```ts
// src/app/test/page.tsx and src/components/sections/FeaturedTests.tsx
href={test.id === "big-five" ? "/test/big-five"
    : test.id === "attachment-style" ? "/test/attachment-style"
    : `#${test.slug}`}
```
Add the test id to a `FeaturedTests` category `testIds` list if it should appear on the home page.

**Step 7 — Verify**
```powershell
npm run lint
npm run build
```
Then take the test end-to-end (intro → answers → results → retake → share) and check autosave restore.

### Path B — Scalable refactor (recommended for many tests)

1. **Add a dynamic route** `src/app/test/[slug]/page.tsx` that looks up the test in `psychologyTests` and renders a generic landing template.
2. **Make `PsychologyModal` generic**: accept a `test: TestDefinition` prop instead of importing JSON; move the JSON import to the page.
3. **Generalize scoring** in `scoring.ts` to work with any trait set and any per-trait question count (derive max from data, not a constant).
4. **Drive UI config from data**: move `LIKERT_OPTIONS`, `TRAIT_LABELS`, `TRAIT_COLORS`, and recommendations into the JSON (or a co-located config) so no code edits are needed per test.
5. **Replace placeholder links** with the dynamic route so every catalog card works automatically.

---

## 5. Adding a Test — Checklist

- [ ] `src/data/test-definitions/<id>.json` created with all questions + translations
- [ ] Entry added to `psychologyTests` in `src/data/tests.ts`
- [ ] Scoring supports the test's traits/scale (`src/lib/scoring.ts`)
- [ ] Modal can render the test (props or import) and its Likert/labels/colors
- [ ] Landing page exists at `src/app/test/<slug>/page.tsx` with SEO metadata
- [ ] Navigation links updated (`/test` page, `FeaturedTests`, sitemaps)
- [ ] `npm run lint` and `npm run build` pass
- [ ] Manual flow verified: intro → questions → results → retake → share → autosave

---

## 6. File Reference

```
src/
├─ app/
│  ├─ page.tsx                     # Home (composes sections)
│  ├─ layout.tsx                   # Root layout + global metadata
│  └─ test/
│     ├─ page.tsx                  # All-tests listing (cards from tests.ts)
│     └─ big-five/page.tsx         # Big Five landing + modal trigger
├─ components/
│  ├─ layout/                      # Navbar, BottomNav, Footer
│  ├─ sections/FeaturedTests.tsx   # Home featured grid (hardcoded ids)
│  ├─ test-engine/PsychologyModal.tsx  # Intro/Active/Results engine
│  ├─ test/TestSearch.tsx          # Client-side search over tests.ts
│  └─ ui/                          # Button, Card, Progress, etc.
├─ data/
│  ├─ tests.ts                     # Test catalog (metadata)
│  ├─ test-definitions/
│  │  ├─ big-five-ipip-50.json     # Big Five content (complete)
│  │  └─ attachment-style-ecr-r.json # (empty placeholder)
│  └─ translations.ts              # UI string translations (en/es/it)
└─ lib/scoring.ts                  # Types + calculateScore (OCEAN-specific)
```