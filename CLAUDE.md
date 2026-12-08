# Plata con cabeza

Interactive course that teaches people in Costa Rica to invest and trade. Educational only: it never tells a reader what to buy.

Next.js App Router app. Spanish (Costa Rican usage, "usted") is the original and the default edition, served at the root URLs. An English translation of every page lives under `/en/`, with the same slugs and ids. Code identifiers, comments and these harness files are in English.

@AGENTS.md

## Commands

Run from this folder (`book/`).

| Command                  | What it does                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------ |
| `npm run dev -- -p 3220` | Dev server                                                                           |
| `npm run check`          | Prettier check, ESLint, `tsc --noEmit`, Vitest. Must pass before work is done        |
| `npm run format`         | Prettier write                                                                       |
| `npm run lint`           | ESLint, including the local `conventions` rules                                      |
| `npm run typecheck`      | `tsc --noEmit`                                                                       |
| `npm test`               | Vitest (`lib/**/*.test.ts`, `app/**/*.test.ts`)                                      |
| `npm run build`          | Static export to `out/`. Clears the fetch cache first so the Bitcoin snapshot is new |
| `npm start`              | Serves `out/` the way GitHub Pages does (`-p 3230`, `--base /plata-con-cabeza`)      |

## Deploy

The site is a static export (`output: 'export'` in `next.config.ts`). `.github/workflows/pages.yml` builds it, runs `npm run check` and publishes `out/` to GitHub Pages on every push to `main`, every six hours (each build reads the Bitcoin figures again) and on demand from the Actions tab. The workflow sets `PAGES_BASE_PATH=/plata-con-cabeza`; locally it is empty and the site lives at the root.

To try the Pages build before pushing:

```bash
PAGES_BASE_PATH=/plata-con-cabeza npm run build && npm start -- --base /plata-con-cabeza
```

## Layout

```
app/
  globals.css
  global-not-found.tsx    the bilingual 404 (out/404.html); the two editions have separate root layouts
  api/bitcoin/            Bitcoin price, colón rate and network figures, read from public APIs at build time
  respuestas/[archivo]/   one Spanish quiz answer key per lesson (/respuestas/<slug>.json), written at build time
  (es)/                   the Spanish edition, a route group served at / (the default)
    layout.tsx, page.tsx  root layout (lang es-CR) and home page
    components/, hooks/   the home page's own pieces (course map, resume strip, growth chart)
    fuentes/, glosario/   course-wide reference pages, built from lib/registry
    <leccion>/            one folder per lesson, named by its Spanish slug
      page.tsx            composes the sections inside <LessonLayout>
      constants.ts        SLUG, SECTIONS, SOURCES, TERMS, QUIZ, KEY_POINTS, data, slider definitions
      types.ts            types and props for this route
      utils.ts            pure functions (the maths behind each lab)
      schema.ts, atoms.ts only when the route needs them
      hooks/use-*.ts      state and handlers, one hook per file
      components/*.tsx    one presentational component per file
  en/                     the English edition at /en/: its own root layout (lang en), home, fuentes, glosario
    respuestas/[archivo]/ English answer keys (/en/respuestas/<slug>.json)
    <leccion>/            same slug as the Spanish route; holds only what has text (see lessons.md)
components/
  ui/                     vendored shadcn (base-luma). Do not restyle; exempt from the component rules
  layout/                 shell, sidebar, mobile bar, footer
  lesson/                 LessonLayout, LessonSection, Prose, Callout, KeyPoints, FigureFrame, Cite, Term, CompareTable…
  controls/               SliderField, ChoiceField, ControlGrid, StatRow, Reading
  charts/                 CandleFigure, TrendChart, BarsChart, DonutChart, SeriesLegend
  quiz/                   Quiz
hooks/                    shared hooks (use-slider-fields, use-choice, use-chart-view, …)
lib/
  course/                 the lesson lists (LESSONS, LESSONS_EN), navigation, progress atoms
  i18n/                   Locale, UI_TEXT for the shared kit, localeFromPath, localizePath, the language switch
  format/                 number, money and date formatting; every formatter takes a locale, 'es' by default
  format-en/              the same formatters fixed to English, for code under app/en
  charts/, controls/, quiz/, sources/, glossary/, motion/
  market/, sim/           deterministic price series and the paper-trading engine
  finance/                money maths shared by 3+ routes, with tests
  data/                   bundled datasets, each with its source and as-of date
  registry/               every page's SOURCES, TERMS and QUIZ per edition, for /fuentes, /glosario, the answer keys and the home page (server only)
  site/                   BASE_PATH and withBasePath, for fetch() URLs under GitHub Pages
eslint/conventions.mjs    the local lint rules that enforce the conventions
scripts/serve-static.mjs  serves out/ the way GitHub Pages does (npm start)
.github/workflows/        pages.yml: check, build and publish to GitHub Pages
```

`app/(es)/velas/` is the reference lesson, and `app/en/velas/` its reference translation. Read them before writing another one.

## Rules

The conventions live in `.claude/rules/`. ESLint enforces most of them, so `npm run lint` is the authority when a rule and the code disagree.

- @.claude/rules/code-style.md
- @.claude/rules/architecture.md
- @.claude/rules/lessons.md
- @.claude/rules/writing.md
- @.claude/rules/sources.md

## Skills and agents

| Skill                | Use it to                                                        |
| -------------------- | ---------------------------------------------------------------- |
| `/add-lesson`        | Scaffold and write a new lesson route                            |
| `/add-simulator`     | Add an interactive lab to an existing lesson                     |
| `/refresh-facts`     | Re-check dated figures against their sources                     |
| `/review-copy`       | Edit Spanish prose against the writing rule                      |
| `/check-conventions` | Run the checks and fix what they report                          |
| `/humanizer`         | Edit English text: these harness files, commit messages, PR text |

| Agent                  | Role                                                     |
| ---------------------- | -------------------------------------------------------- |
| `lesson-author`        | Writes one lesson end to end inside its own route folder |
| `fact-checker`         | Verifies figures, dates and citations; read-only on code |
| `conventions-reviewer` | Reviews a change against the rules; read-only            |
| `copy-editor`          | Edits Spanish copy without touching facts or code        |

Agents are discovered only when Claude Code starts in this folder. From the parent folder the rules and skills still load once a file under `book/` is read.

## Things that are easy to get wrong

- Books used as background reading stay in the background. Never name them, quote them or follow their structure here.
- The site is a static export. Server actions, `revalidate`, cookies and request-time route handlers do not work. A route handler needs `dynamic = 'force-static'`, and `fetch()` URLs go through `withBasePath` from `lib/site/utils`.
- Components hold no logic. If you are about to write `useState`, a handler or a calculation in a `.tsx` file, it belongs in a hook or in `utils.ts`.
- Functions cannot cross from a server component to a client one. Pass data and a `ValueFormat` name, and format on the client with `formatValue`.
- Numbers shown to the reader go through `lib/format` (Spanish) or `lib/format-en` (English). Never call `toFixed` or `toLocaleString` in a lesson. A number typed by hand in Spanish copy uses a no-break space as thousands separator; English copy uses a comma.
- A new lesson is registered in both editions: `LESSONS` and `PAGE_REFERENCES` for Spanish, `LESSONS_EN` and `PAGE_REFERENCES_EN` for English, plus its `app/en/<slug>/` route. Only server code imports `lib/registry`.
- A change to Spanish copy that touches a fact, a number or a source also goes into the English route. The two editions must say the same thing.
- A source or term id used by more than one lesson has one English version, in `SHARED_SOURCES_EN` or `SHARED_TERMS_EN`; English lessons reference it instead of writing their own.
- Charts render the same on the server and in the browser. Use the seeded generators in `lib/market` and `lib/sim`; never `Math.random()` or `Date.now()` during render.
- Quiz answers are not in the page. Client code receives `toPublicQuestions(QUIZ)`; on submit the quiz fetches `/respuestas/<slug>.json` and grades in the browser. Never import `QUIZ` in a `'use client'` file.
- Every figure about the real world carries a `<Cite>` to a dated source. Tax and regulatory statements also say the date they were checked.
- `/humanizer` is third-party (blader/humanizer, MIT): the `skills` CLI copied it into `.claude/skills/humanizer/` and `skills-lock.json` pins it. Leave its files unedited and update it with `npx skills update humanizer`. On course copy use `/review-copy` instead: the humanizer's §23 and §8 would strip the dated statements and number ranges this course requires.
