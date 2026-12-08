---
name: add-lesson
description: Scaffold and write a new lesson route for the Plata con cabeza course (constants, types, utils, hooks, section components, page, registry entry) following the project conventions.
when_to_use: When asked to add a lesson, module, chapter or topic to the course, or to rebuild an existing lesson from scratch.
argument-hint: '<slug> "<title>" [part]'
---

# Add a lesson

Target: `$ARGUMENTS`

Work from the `book/` folder. Read `CLAUDE.md`, `.claude/rules/lessons.md`, `.claude/rules/writing.md` and `.claude/rules/sources.md` first, then read every file in `app/(es)/velas/` and `app/en/velas/`: they are the reference lesson and its translation, and new lessons copy their structure.

## 1. Plan before writing

Write down, for yourself:

- The one thing a reader can do after this lesson that they could not do before.
- Five to eight sections, each with a claim for a heading. The last is `repaso`.
- At least two interactive pieces and what each one teaches better than a paragraph would.
- The real-world figures the lesson needs and where each will be sourced. Look in `../research_notes/` first. A figure with no verified source is left out or marked as unconfirmed in the text.
- The Costa Rican angle: currency, taxes, access, regulation, or a local product to compare.

## 2. Register

Add the lesson to `LESSONS` in `lib/course/constants.ts`: slug (Spanish, kebab-case), number, part, title, one-sentence summary, minutes, level. Renumber later lessons if it goes in the middle.

Once `constants.ts` exists, add `{ slug, sources: SOURCES, terms: TERMS, quiz: QUIZ }` for the route to `PAGE_REFERENCES` in `lib/registry/constants.ts` (import them as `SOURCES as <NAME>_SOURCES`, and so on). Without it the lesson's citation chips and glossary links land on `/fuentes` and `/glosario` with no matching entry, and the build writes no answer key for its quiz. `npx vitest run lib/registry` checks it.

The lesson count is spelled out in two places that no test checks: the hero (`app/(es)/components/home-hero.tsx`, "Diecisiete lecciones…") and the course map heading (`app/(es)/components/course-map.tsx`), and again in their English copies under `app/en/components/`. Update all four, and the counts and lesson table in `README.md`, when a lesson is added or removed. If it suits a kind of reader, add it to a reading path in `READING_PATHS` (`app/(es)/constants.ts`, and its English copy in `app/en/constants.ts`).

## 3. Build in this order

1. `app/(es)/<slug>/types.ts` — data shapes and props for every component you will write.
2. `app/(es)/<slug>/constants.ts` — `SLUG`, `SECTIONS`, slider definitions, datasets, table rows, `KEY_POINTS`, `QUIZ`, `SOURCES`, `TERMS`.
3. `app/(es)/<slug>/utils.ts` — the pure functions behind each interactive piece. Add `utils.test.ts` for anything that computes money, returns or risk.
4. `app/(es)/<slug>/hooks/use-*.ts` — one per interactive piece, built on `useSliderFields` and `useChoice` where they fit.
5. `app/(es)/<slug>/components/*.tsx` — the interactive pieces (`'use client'`) and one `*-section.tsx` per section (server components). The review section renders `<Quiz slug={SLUG} questions={toPublicQuestions(QUIZ)} />`; there is no quiz action, because the site is a static export.
6. `app/(es)/<slug>/page.tsx` — metadata and the sections inside `LessonLayout`.

## 3b. Translate

Once the Spanish lesson is final, write the English edition in `app/en/<slug>/` as `.claude/rules/lessons.md` describes under "English edition": English copies of the files that hold text, imports from the Spanish route for everything else, `locale='en'` on `LessonLayout`, and formatters from `lib/format-en`. Add the lesson to `LESSONS_EN` and its English `SOURCES`, `TERMS` and `QUIZ` to `PAGE_REFERENCES_EN`. Follow the English section of `.claude/rules/writing.md`.

## 4. Check

```bash
npm run format
```

```bash
npm run check
```

Fix every error; do not disable a lint rule to get past it. Then open `http://localhost:3220/<slug>` and `http://localhost:3220/en/<slug>` and confirm:

- every interactive piece responds and its numbers make sense at the extremes of each control;
- the page works at 375px with no sideways scroll, in dark and light themes;
- the quiz grades, and the browser console is clean.

## 5. Review the copy

Run `/review-copy app/(es)/<slug>` or go through `.claude/rules/writing.md` yourself. Confirm no fact changed in the edit.

## Done means

- `npm run check` passes.
- The lesson appears in the sidebar, the home page, `/fuentes` and `/glosario` of both editions without editing those pages.
- Every real-world figure has a `<Cite>` and every source has `published` and `accessed` dates.
- Nothing names, quotes or follows the structure of a book used as background reading.
