---
paths:
  - 'app/**/*.{ts,tsx}'
  - 'lib/course/constants.ts'
---

# Writing

The course is written in Spanish as written in Costa Rica, and translated into English under `app/en/`. Everything up to "English copy" applies to the Spanish text. The patterns to avoid below adapt the 26 tells catalogued by the `humanizer` skill (blader/humanizer, MIT, installed in `.claude/skills/humanizer/`) to Spanish.

## Voice

- Address the reader as **usted**. Never "tú" or "vos", never "vosotros".
- Plain, direct sentences. Say the thing; do not announce that you are about to say it.
- Costa Rican vocabulary where it is the natural word: plata, colones, marchamo, aguinaldo, pensión complementaria, puesto de bolsa, SINPE, la Caja. No forced slang and no "pura vida" as decoration.
- Finance terms: use the Spanish term and give the English one once when the reader will meet it on a platform ("orden límite (limit order)"). Tickers and product names stay as they are.
- The reader is an adult who is new to the subject. Define a term the first time (use `<Term>`), then trust them with it. Do not re-explain.
- Educational, never advice. Describe how things work, what they cost and what can go wrong. Do not write "le conviene", "debería comprar", "la mejor opción es". Write what each choice implies and let the reader decide.

## Numbers

- Format through `lib/format`. es-CR style: `₡1 250 000`, `$1 234,50`, `12,3%`.
- In numbers typed by hand in prose or in constants, the thousands separator is a no-break space (U+00A0), the same character `lib/format` produces, so `210 000` never splits across two lines. Only in reader-facing text: never in code, URLs or SVG path data.
- Give the currency every time. Say whether a return is nominal or real, before or after costs and taxes, and over which period.
- Past returns are described in the past tense. Nothing "rinde" 10% a year; it "rindió" that between two stated dates.
- Dates in full: "6 de diciembre de 2026". The ninth month is "setiembre" (abbreviated "set"), as written in Costa Rica; `formatDate` and `formatMonth` already print it that way.

## Patterns to avoid

Staging instead of stating

- "No es X, es Y" and "no se trata de X sino de Y" as a reflex. State Y.
- One-line closers that sum up a paragraph with a slogan ("Y ahí está la clave.").
- Sayings that sound deep and say nothing ("El mercado siempre tiene la razón").
- Run-ups: "Vale la pena señalar que", "Es importante destacar que", "Cabe mencionar que", "La realidad es que". Delete and start at the fact.
- Arguing with a position nobody in the text has taken ("Muchos creen que…") unless a source shows they do.

Rhythm by rule

- Lists of three by habit. Use the number of items there actually are.
- Consecutive sentences or paragraphs that open the same way.
- The em dash as an all-purpose connector. Use a period, a comma or parentheses. The raya is for dialogue. Number ranges may keep the en dash (`5,63–6,34%`).
- Stacked qualifiers ("podría potencialmente llegar a"). One hedge, placed where the uncertainty is.
- Passive and impersonal constructions that hide who does what ("se recomienda", "es sabido que"). Name the actor.

Inflation and borrowed authority

- Inflated words: crucial, fundamental, clave, robusto, potenciar, navegar, panorama, ecosistema, en el mundo de, a la hora de, sin duda, cabe destacar, en definitiva.
- Inflated significance: a product is not "revolucionario" and a date is not "un hito" unless a source says why.
- Gerund tails that add a vague consequence ("…, permitiendo así una mayor diversificación"). Make it a sentence with a subject or cut it.
- Sales language: "aproveche", "no se quede atrás", "oportunidad única", exclamation marks.
- Unnamed experts: "los expertos coinciden", "diversos estudios". Name the study and cite it, or drop the claim.
- Dodging ser/estar/tener with fancier verbs ("constituye", "representa", "cuenta con"). Use the simple verb.

Formatting by rule

- Bold for decoration. Bold only a term at the moment it is defined, and rarely.
- Headings in sentence case: "Cuánto vale una señal", not "Cuánto Vale Una Señal". No emoji.
- Headings that are labels ("Introducción", "Conclusión"). A heading says what the section claims.
- Straight quotes in code; in prose use «comillas» or "comillas" consistently within a lesson.

Chat leftovers

- No "¡Claro!", "Espero que esto le ayude", "En resumen", "Veamos".
- No sentences about the lesson itself ("En esta sección veremos…", "Como se mencionó anteriormente…"). The section rail already tells the reader where they are.
- The first sentence after a heading does not repeat the heading.
- No hedges about the writer's knowledge. Date the fact instead: "al 6 de diciembre de 2026".

## Before saving copy

1. Read it aloud. A sentence nobody would say gets rewritten.
2. Check each pattern group above against the text.
3. Confirm that no number, date, name or citation changed while editing.

## English copy

The English edition is a translation. It says what the Spanish says, in plain English, and changes nothing else.

- Address the reader as "you". Same tone: an adult new to the subject, no hype, no slang.
- Never change a number, date, ticker, name, citation or claim, and never add a fact, drop a caveat or soften a statement. Keep every `<Cite>` and `<Term>` where it was.
- Keep the Costa Rican setting. Institutions, laws, products and local words stay as names (BCCR, SUGEVAL, Hacienda, la Caja, ROP, CDP, SINPE Móvil, aguinaldo, marchamo, puesto de bolsa). Gloss one in parentheses on its first use in a lesson when an English reader would not know it: "the aguinaldo (Costa Rica's mandatory year-end bonus)".
- Where the Spanish gives an English finance term in parentheses, use the English term. Add the Spanish once only when the reader will meet it on a local platform: "limit order (orden límite on local platforms)".
- Numbers typed by hand: comma thousands, point decimals (`₡1,250,000`, `$3.50`, `12.5%`), en dash for ranges (`5.63–6.34%`). "Mil millones" is a billion; the Spanish "billón" is a trillion.
- Dates in full, US order: "December 6, 2026". "Al 6 de diciembre de 2026, …" becomes "As of December 6, 2026, …".
- Sources: keep the original title of a document written in Spanish (a law, a regulator's page, Costa Rican press); use the English title when the page is in English. Translate `note` and the descriptive words of `publisher`.
- British spelling (colour, favour, behaviour, centre, licence, annualised, cancelled), except in the titles of English documents, which keep their own. Dates stay in US order.
- Headings in sentence case. No emoji, no exclamation marks.
- The same patterns to avoid apply, in their English form: no "delve", "crucial", "landscape", "navigate", "robust", "seamless", "unlock", "it's worth noting", "in today's world"; no "not X, but Y" reflex; no em dash as a connector; no triplets by habit; no "you should buy" or "the best option is".
