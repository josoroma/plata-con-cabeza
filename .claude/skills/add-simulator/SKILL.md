---
name: add-simulator
description: Add an interactive lab, simulator, explorer or drill to an existing lesson, split into constants, a tested pure function, a hook and a presentational component.
when_to_use: When asked to make a lesson more interactive, add a calculator, chart with controls, simulator or practice drill, or to replace a block of text with something the reader can try.
argument-hint: '<lesson-slug> "<what it should teach>"'
---

# Add a simulator

Target: `$ARGUMENTS`

Read `.claude/rules/architecture.md` and `.claude/rules/lessons.md`. Good examples to copy: `app/(es)/velas/components/candle-builder.tsx` (sliders to a drawing), `timeframe-lab.tsx` (a choice that redraws a chart), `pattern-drill.tsx` (practice rounds with a score).

## Decide what it teaches

State the lesson of the simulator in one sentence ("a 1% fee takes about a quarter of the final balance over 30 years"). The default settings should already show that. If the sentence is hard to write, the lesson needs prose, not a simulator.

## Build

1. **Types** in `app/(es)/<slug>/types.ts`: the input values, the result, and the component props.
2. **Controls** in `constants.ts` as `SliderDefinition[]` (id, label, min, max, step, initial, format) or `ChoiceOption[]`. Labels in Spanish, with the unit in the format, not the label.
3. **Maths** in `utils.ts` as a pure function from input values to a result object: chart data, `StatItem[]`, and the reading text. No React, no formatting side effects, no randomness without `seeded()`.
4. **Test** in `utils.test.ts`: a known case worked by hand, the zero case, and the extremes of each control.
5. **Hook** in `hooks/use-<name>.ts`: calls `useSliderFields` / `useChoice`, runs the pure function, returns what the component renders.
6. **Component** in `components/<name>.tsx` with `'use client'`:

```tsx
export const FeeDrag = () => {
  const { fields, data, stats, reading, onReset } = useFeeDrag()

  return (
    <FigureFrame kind='Simulador' title='Cuánto se llevan las comisiones'>
      <ControlGrid>
        {fields.map((field) => (
          <SliderField key={field.id} {...field} />
        ))}
      </ControlGrid>
      <TrendChart
        label='…'
        data={data}
        series={FEE_SERIES}
        xKey='year'
        yFormat='dollars'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
```

7. Place it in the section it belongs to, after the paragraph that sets it up.

## Rules that matter here

- Assumed returns, rates and prices are labelled as assumptions in the control label or the caption. A projection is never called a forecast.
- Example price series say "Datos de ejemplo" in the caption. Real data is bundled in `lib/data/` with a source and cited.
- Every number shown goes through `formatValue` or a formatter from `lib/format/utils`.
- Charts get a `label` that describes them for a screen reader, and the `Reading` sentence carries `aria-live` so changes are announced.
- Sliders work with the keyboard (the kit handles this); custom controls must too.
- Nothing the reader types is sent anywhere.

## Check

```bash
npm run check
```

Then try it in the browser: drag every control to both ends, watch for `NaN`, negative balances that should not exist, axis labels that overflow at 375px, and a reading sentence that still makes sense at the extremes.
