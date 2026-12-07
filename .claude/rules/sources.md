---
paths:
  - 'app/**/*.{ts,tsx}'
  - 'lib/data/**/*.ts'
---

# Sources, facts and limits

## Originality

- Everything is written in the course's own words. Do not copy or closely paraphrase any book, article or website, and do not reproduce their figures or diagrams. Short quotations are for laws and official statements, with a citation.
- Books used as background reading stay in the background. Never name them, their authors or their chapter structure in this course.

## Every real-world figure has a source

A price, fee, tax rate, return, date, legal status or statistic needs a `Source` in the route's `SOURCES` and a `<Cite source={SOURCES.X} />` right after the sentence that uses it.

```ts
BCCR_TIPO_CAMBIO: {
  id: 'bccr-tipo-cambio',
  short: 'BCCR',
  title: 'Tipo de cambio de referencia',
  publisher: 'Banco Central de Costa Rica',
  url: 'https://…',
  published: '2026-12-04', // date of the document, or the date the data refers to
  accessed: '2026-12-06',  // the day someone opened the page and read the figure
  note: 'Optional: what was read there, or a caveat',
}
```

- Prefer primary sources: the law or regulator's page, the issuer's fact sheet, the exchange's fee schedule, the paper itself. Use press or aggregators only when the primary page cannot be read, and say so in `note`.
- Only cite a URL that was actually opened. If a figure could not be verified, leave it out or say in the text that it could not be confirmed. Never invent a URL, a date or a number.
- `accessed` is the day the figure was read. Updating a figure means updating `accessed` and, when it changed, `published`.
- The research notes in `../research_notes/` record what was verified and what was not. A figure listed there under "Gaps" or marked "unverified" does not go into a lesson as fact.

## Facts that expire

Tax rules, bills in the Asamblea Legislativa, broker availability, fees, interest rates, index weights and prices change. For these:

- State the date in the sentence: "Al 6 de diciembre de 2026, …".
- Keep the number in `constants.ts` beside its source so `/refresh-facts` can find it.
- When a bill is pending, describe the law as it stands and the bill as a bill, with its file number and status. Do not write as if it had passed.
- Update `COURSE_REVIEWED` in `lib/course/constants.ts` after a review pass.

## Synthetic and bundled data

- Illustrative price series come from the seeded generators in `lib/market` and `lib/sim`. Label them as examples ("Datos de ejemplo") in the figure caption so nobody reads them as market history.
- Real series (index returns by year, Bitcoin prices, yields) are bundled in `lib/data/` as constants with their source and as-of date, and the figure caption cites them.

## Not advice

- The course explains; it does not recommend a product, a broker, an allocation or a trade for the reader's situation.
- Compare options on stated criteria (cost, taxes, regulation, access, minimums, currency) and show the trade-offs on both sides.
- Past performance is described with its period and never extrapolated as a promise. Simulators label assumed returns as assumptions.
- Leverage, derivatives, day trading and crypto sections state the documented loss rates with a citation.
- Tax content describes the rules and tells the reader to confirm their own case with a professional. It never suggests how to avoid a reporting duty.
- No affiliate links, referral codes or sign-up calls to action.

## Privacy

Nothing a reader enters leaves the browser. Progress, quiz scores and simulator inputs stay in `localStorage`. Do not add analytics, remote logging or forms that post personal data.
