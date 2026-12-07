---
name: review-copy
description: Edit the Spanish prose of a lesson so it reads as written by a person in Costa Rica, removing the stock patterns of machine-written text without changing any fact, number or citation.
when_to_use: When asked to review, edit, polish, humanize or proofread course copy, or after writing or changing a lesson's text.
argument-hint: '<path or lesson-slug>'
---

# Review copy

Target: `$ARGUMENTS`

The rule is `.claude/rules/writing.md`. Its pattern list adapts the `humanizer` skill (blader/humanizer, MIT) to Spanish. That skill is installed in `.claude/skills/humanizer/`, and its catalogue is the longer reference. This project's rule wins where they differ: usted, Costa Rican usage and no advice. Two of its rules do not apply to course copy:

- Its §23 treats "as of [date]" as a tell, but `sources.md` requires dated statements ("Al 6 de diciembre de 2026, …"). Keep them.
- Its §8 removes every en dash, but number ranges keep theirs (`5,63–6,34%`).

## What to edit

Reader-facing Spanish only: JSX text in `components/*-section.tsx`, and strings in `constants.ts` (titles, summaries, labels, callouts, key points, quiz prompts, options and explanations, glossary definitions, readings built in `utils.ts`).

Do not touch code, identifiers, class names, URLs, source records, numbers, dates or tickers.

## Process

1. **Snapshot the facts.** List every number, date, name, percentage and `<Cite>` in the target. This is the list you check against at the end.
2. **Mark the tells.** Read the text and note each instance of a pattern from the rule: staged contrasts, slogans, run-ups, habitual triads, repeated openings, em-dash connectors, stacked hedges, hidden actors, inflated words, gerund tails, sales language, unnamed experts, decorative bold, label headings, chat leftovers, sentences about the lesson itself, re-explaining.
3. **Rewrite.** Fix the sentence, not the word. Removing a tell usually means stating the fact it was dressing up. Vary sentence length the way the content calls for, and keep a paragraph to one idea.
4. **Check voice.** Usted throughout. Costa Rican terms where natural. English finance terms only where the reader will meet them on a platform, given once.
5. **Check it is still teaching, not advising.** No "le conviene", "debería", "la mejor opción". Comparisons show both sides.
   Numbers typed by hand use a no-break space (U+00A0) between thousands, as `lib/format` does, so `20 122 228` never wraps. Find plain spaces with `grep -nE '[0-9] [0-9]{3}([^0-9]|$)'` (works with BSD and GNU grep) and fix only reader-facing strings.
6. **Compare with the snapshot.** Every fact and citation is still there, unchanged, attached to the same claim. If an edit made a claim stronger than its source supports, weaken it back.
7. **Read it aloud** once more. Anything nobody would say gets another pass.

## Limits

- Do not make the text chattier or add opinions, jokes or anecdotes that were not there. The goal is plain and specific, not colourful.
- Do not shorten explanations a beginner needs. Cut filler, keep steps.
- Prettier may rewrap JSX text after an edit; run it and re-read the diff.

```bash
npm run format
```

```bash
npm run check
```

Report what changed by pattern group, with two or three before/after examples, and confirm the fact snapshot matched.
