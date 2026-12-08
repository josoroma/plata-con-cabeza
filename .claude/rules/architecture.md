---
paths:
  - 'app/**/*.{ts,tsx}'
  - 'components/**/*.{ts,tsx}'
  - 'hooks/**/*.ts'
  - 'lib/**/*.ts'
---

# Architecture

The local ESLint plugin (`eslint/conventions.mjs`) enforces everything marked **lint**.

## Files

**lint** — Files and folders are kebab-case. Inside `app/**`, outside `components/` and `hooks/`, a file must be either a Next special file or one of the route module files:

| File           | Holds                     | Shape (**lint**)                                                                                      |
| -------------- | ------------------------- | ----------------------------------------------------------------------------------------------------- |
| `constants.ts` | Data and configuration    | Only `export const UPPER_SNAKE = <value>`; no functions                                               |
| `types.ts`     | Types and component props | Only `export type` / `export interface`                                                               |
| `utils.ts`     | Pure functions            | Only `export const camelCase = (...) => ...`                                                          |
| `schema.ts`    | Zod schemas               | `export const <Name>Schema = z.object({...})` and `export type <Name> = z.infer<typeof <Name>Schema>` |
| `actions.ts`   | Server functions          | Starts with `'use server'`; only `export async function <verbNoun>(...)`                              |
| `atoms.ts`     | Jotai atoms               | Only `export const <name>Atom = ...`                                                                  |

The same names and shapes apply to module files under `lib/<area>/`.

- Components live in a `components/` folder: `app/(es)/<route>/components/` or `app/en/<route>/components/` for one route, `components/<area>/` when shared. **lint** — kebab-case file, PascalCase export, one component per file, file name matches the export (`pattern-drill.tsx` exports `PatternDrill`).
- Hooks live in a `hooks/` folder. **lint** — file `use-thing.ts` exports exactly `useThing`.
- Tests sit next to the file they test: `utils.test.ts`.

## Where types go

Keep a type in the route's `types.ts`. Move it to `lib/<area>/types.ts` only when three or more routes use it. Shared kit components (`components/lesson`, `components/controls`, …) keep their props in the matching `lib/<area>/types.ts`.

## Components

**lint** — a component file contains imports, an optional `'use client'`, and one export:

```tsx
export const PatternCard = ({ pattern, onSelect }: PatternCardProps) => (
  <button onClick={onSelect}>{pattern.name}</button>
)
```

- Const arrow function, props destructured in the signature, props type imported from `types.ts` (no inline `{ ... }` type literal).
- No state, effects, handlers, calculations, type declarations or constants in the file.
- The body may bind the result of a hook or a named helper, then return JSX. Nothing else:

```tsx
export const CandleBuilder = () => {
  const { fields, stats, reading, onReset } = useCandleBuilder()

  return <FigureFrame title='Arme su vela'>…</FigureFrame>
}
```

- The only inline function allowed is the callback of `.map()` in JSX. Handlers arrive already bound from the hook: the hook returns `onReset`, or items that each carry their own `onSelect`.
- Hooks are imported only from a `hooks/` folder. Calling `useState`, `useAtom` or any library hook directly in a component is a lint error; wrap it in a hook file.
- Not `async`. Server-side data is read in `page.tsx` or passed down as props.
- Add `'use client'` only to a component that calls a hook or passes event handlers. Sections that are prose plus child components stay server components.

## Hooks

- One hook per file; it owns state, effects and handlers and returns a view-model the component can render without thinking.
- Pure computation goes to `utils.ts` and the hook calls it. That keeps the maths testable without React.
- No module-level helpers beside the hook (**lint**). Put them in `utils.ts`.

## Server and client

- Server components cannot pass functions to client components. Pass serialisable data plus a `ValueFormat` name; the client formats with `formatValue(value, format)`.
- The site is a static export for GitHub Pages: nothing runs on a server when a reader visits. Outside data a page needs is fetched at build time by a route handler with `dynamic = 'force-static'` (plus `generateStaticParams` and `dynamicParams = false` when the route has a param), and the browser reads the file it writes with `fetch(withBasePath(path))` from `lib/site/utils`. `next/link` adds the base path on its own.
- Server actions, `revalidate`, cookies and request-time route handlers do not work in a static export, so no route has an `actions.ts` today. If the site moves to a server host, server functions go in `actions.ts` and validate their input with a schema from `schema.ts` before using it.
- Per-reader state (progress, quiz scores, simulator settings worth keeping) lives in Jotai atoms with `atomWithStorage`, read through a hook.
- Rendering must be deterministic: no `Math.random()`, `Date.now()` or `new Date()` during render. Use `seeded()` from `lib/sim/random` and fixed dates in constants.

## Shared kit

Reuse before writing new UI.

- Lesson frame: `LessonLayout`, `LessonSection`, `Prose`, `Callout` (tones `idea`, `cuidado`, `tico`, `dato`), `KeyPoints`, `FigureFrame`, `CompareTable`, `Cite`, `Term`.
- Controls: `SliderField` with `useSliderFields(definitions)`, `ChoiceField` with `useChoice(options, initial)`, `ControlGrid`, `StatRow`, `Reading`.
- Charts: `CandleFigure` (candles or a line from a `Scenario`), `TrendChart`, `BarsChart`, `DonutChart`, and `SeriesLegend` to name the series of a chart that draws more than one (pass it the same `ChartSeries[]`). `TrendChart` starts its y axis at zero; pass `fitY` for prices, index levels or account values, and `logScale` only when the text explains the log scale. Colours are named (`signal`, `bull`, `bear`, `alt`, `btc`, `muted`, `fg`), never hex.
- Formatting: `formatValue` and the specific formatters in `lib/format/utils`; English routes use the same names from `lib/format-en/utils`. Shared kit components that print text read the locale from the URL (`useLocale`, `useUiText`) or take a `locale` prop from server code, and look their strings up in `UI_TEXT` (`lib/i18n/constants.ts`).
- Quiz: `<Quiz slug={SLUG} questions={toPublicQuestions(QUIZ)} />`. It fetches the lesson's answer key when the reader submits.

Do not edit `components/ui/**` to restyle it; those files are vendored from shadcn. Compose them instead.

## Styling

- Tailwind v4 utilities with the theme tokens in `app/globals.css` (`bg-card`, `text-muted-foreground`, `text-bull`, `text-bear`, `text-signal`, `text-btc`). No hex colours, no inline `style` except for computed geometry.
- Layouts must work at 375px. Wide content scrolls inside its own container (`overflow-x-auto`); the page never scrolls sideways.
- Motion uses `motion/react` with the presets in `lib/motion/constants`. Animation is decoration: content must be readable with reduced motion and before JavaScript loads.
