---
name: refresh-facts
description: Re-check the dated figures in the course (taxes, bills, fees, rates, broker access, index data, prices) against their cited sources and update the ones that changed, with new access dates.
when_to_use: When asked to update, verify or audit the facts, figures, sources or citations of the course, when a law or fee is known to have changed, or before publishing a new review date.
argument-hint: '[lesson-slug | all]'
---

# Refresh facts

Scope: `$ARGUMENTS` (default: all lessons).

Read `.claude/rules/sources.md` first.

## 1. Inventory

For each lesson in scope, list every entry of `SOURCES` in `app/(es)/<slug>/constants.ts` and `app/en/<slug>/constants.ts` (plus `SHARED_SOURCES_EN` for shared ids) and the sentences, constants and table cells that depend on it. Search for date phrases too ("Al 6 de diciembre de 2026", "en 2026") since they mark facts that expire.

Sort by how fast the fact goes stale:

1. Pending bills and regulations (file numbers, committee status, effective dates).
2. Tax rates, thresholds and the salario base.
3. Broker and exchange availability for Costa Rican residents, fees and minimums.
4. Policy rates, yields, exchange rate, inflation.
5. Fund fees, index weights and constituents.
6. Historical statistics and academic studies (these rarely change; confirm the link still works).

## 2. Verify

Open each source URL and read the figure. Read public pages only: no sign-ins, no forms, no accounts, and send no personal or project details to any site.

For each fact record one of:

- **Unchanged** — update `accessed`.
- **Changed** — update the value everywhere it appears, plus `published` and `accessed`. Check the surrounding sentence still reads correctly and any simulator default that used the old value.
- **Source gone or unreadable** — find the primary source's new location. If none can be read, remove the claim or say in the text that it could not be confirmed. Never keep a number alive on memory.
- **Contradicted** — two reliable sources disagree. Keep the primary one, and note the conflict in `note`.

Do not add a URL you did not open. Do not round or "tidy" a figure the source states precisely.

## 3. Update

- Edit `constants.ts` values and sources; fix the prose that quotes them. Make the same change in the English route, `SHARED_SOURCES_EN` when the id is shared, so both editions state the same figure.
- Update the date phrases in the text to the day of the check.
- Set `COURSE_REVIEWED` in `lib/course/constants.ts` when the whole course was reviewed.
- If a change alters a lesson's conclusion (a bill passed, a broker stopped accepting Costa Rican residents), rewrite the affected section instead of patching the number.

## 4. Report

Finish with a table for the user: fact, old value, new value, source, date read. List separately what could not be verified and what was removed. Then run:

```bash
npm run check
```
