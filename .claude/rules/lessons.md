---
paths:
  - 'app/**/*.{ts,tsx}'
  - 'lib/course/**/*.ts'
---

# Lessons

`app/velas/` is the reference. A lesson is a route folder named by its Spanish slug.

## Registering

Two entries, both required:

1. Add the lesson to `LESSONS` in `lib/course/constants.ts` (slug, number, part, title, summary, minutes, level). The sidebar, pager and home page course map read it.
2. Add the route's `SOURCES`, `TERMS` and `QUIZ` to `PAGE_REFERENCES` in `lib/registry/constants.ts`, in course order. `/fuentes`, `/glosario` and the counts on the home page read it, and the build writes each lesson's quiz answer key from it. A citation chip or glossary link from a lesson that is missing here points at nothing, and its quiz cannot be graded.

`lib/registry/utils.test.ts` fails when two pages define the same source or term id with different data, when a source has no dated absolute link, or when a lesson in `LESSONS` is not registered or has no answer key. The registry holds the quizzes with their answers, so only server code may import `lib/registry`.

## `constants.ts`

```ts
export const SLUG = 'velas'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'anatomia', title: 'Cuatro precios en un dibujo' },
  …
  { id: 'repaso', title: 'Repaso' },
]

export const SOURCES = {
  MARSHALL_2006: { id: 'marshall-2006', short: 'Marshall et al.', … },
} satisfies Record<string, Source>

export const TERMS = {
  VELA: { id: 'vela', term: 'Vela', definition: '…' },
} satisfies Record<string, GlossaryTerm>

export const KEY_POINTS: string[] = […]

export const QUIZ: QuizQuestion[] = […]
```

- Section ids are short Spanish kebab-case words and match the `id` passed to `<LessonSection>`.
- Source ids and term ids are unique across the course. Two lessons that cite the same page use the same id and the same data.
- Slider definitions, chart series, table rows, scenario data and option lists also live here.

## `page.tsx`

```tsx
export const metadata: Metadata = { title: '…', description: '…' }

const VelasPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
  >
    <AnatomySection />
    …
    <ReviewSection />
  </LessonLayout>
)

export default VelasPage
```

## Sections

One component per section (`anatomy-section.tsx` → `AnatomySection`), a server component made of:

```tsx
<LessonSection id='anatomia' title='Cuatro precios en un dibujo'>
  <Prose>…paragraphs with <Term> and <Cite>…</Prose>
  <CandleBuilder />
  <Callout tone='tico' title='Revise la leyenda'>…</Callout>
</LessonSection>
```

The last section is always `repaso`: `<KeyPoints items={KEY_POINTS} />` then `<Quiz slug={SLUG} questions={toPublicQuestions(QUIZ)} />`.

## Shape of a good lesson

- Five to eight sections, 20 to 40 minutes. Each section makes one point. `bitcoin-y-cripto` is the one planned exception: the brief made it the major module, so it has ten sections, about an hour, and six key points and questions.
- Open with the idea in plain words, then let the reader try it. At least two interactive pieces per lesson (lab, simulator, explorer, drill), and a chart or table wherever numbers are compared.
- Use Costa Rican examples: colones and dollars, SINPE, the ROP, aguinaldo, marchamo, a salary in colones with savings in dollars.
- One `tico` callout where the local context changes the answer (taxes, access, currency, regulation).
- One `cuidado` callout for the way people usually lose money with the topic.
- End with five key points and a five-question quiz. Each question has four options and an explanation that teaches even when the answer was right. Write the right option in any position: `toPublicQuestions` deals the options with a seed taken from the question ids, so the right one changes slot from question to question and the order is the same on every render.

## Interactive pieces

- Wrap every chart, lab and table in `<FigureFrame kind='Laboratorio' title='…'>`. `kind` is the small label: `Laboratorio`, `Simulador`, `Gráfico`, `Comparación`, `Práctica`.
- Controls on top (`ControlGrid` of `SliderField`, or `ChoiceField`), the chart in the middle, `StatRow` with the headline numbers, and a `Reading` sentence that says what the numbers mean for the current settings.
- The maths is a pure function in `utils.ts`, with a test when money is involved. The hook wires sliders to it. The component only renders.
- Defaults should show something interesting before the reader touches anything.
- A simulator shows its assumptions. If a return is assumed, name it as an assumption next to the control, and never present a projection as a forecast.

## Quiz

The site is a static export, so nothing grades on a server. The page sends the questions without answers, and the answers stay out of the page and the bundle until the reader submits:

1. `review-section.tsx` (a server component) renders `<Quiz slug={SLUG} questions={toPublicQuestions(QUIZ)} />`.
2. The build writes `/respuestas/<slug>.json` from the `quiz` in `PAGE_REFERENCES` (`app/respuestas/[archivo]/route.ts`).
3. On submit, `useQuiz` fetches that file, checks it with `AnswerKeySchema` and grades in the browser with `gradeSubmission`.

Anyone who opens the answer-key URL can read it. That is fine for a self-test; do not reuse this design for anything that must stay secret.

`QUIZ` is imported by server code only. Never import it in a file with `'use client'`.
