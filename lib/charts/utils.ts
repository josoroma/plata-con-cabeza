import {
  CHART_COLORS,
  LEVEL_SWATCH,
  MAX_BAR_WIDTH,
  PRICE_AXIS_WIDTH,
  SUB_PANE_HEIGHT,
  TIME_AXIS_HEIGHT,
} from '@/lib/charts/constants'
import type {
  ChartDatum,
  ChartSeries,
  ChartTone,
  DonutSlice,
  LevelKeyItem,
} from '@/lib/charts/types'
import { formatPrice } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import type { Scenario } from '@/lib/market/types'

const LINE_SWATCH: Record<ChartTone, string> = {
  ...LEVEL_SWATCH,
  alt: 'bg-signal-alt',
}

/** Total height of the chart frame: price pane, indicator panes and time axis. */
export const frameHeight = (
  scenario: Scenario,
  height: number,
  showTime: boolean,
) =>
  height +
  (scenario.panes?.length ?? 0) * SUB_PANE_HEIGHT +
  (showTime ? TIME_AXIS_HEIGHT : 0)

/** Short series are capped in width so their candles keep a natural shape. */
export const frameMaxWidth = (scenario: Scenario) =>
  scenario.bars.length * MAX_BAR_WIDTH + PRICE_AXIS_WIDTH

/** Named price levels, listed under the chart when it is too narrow to label them. */
export const buildLevelKey = (
  scenario: Scenario,
  locale: Locale = 'es',
): LevelKeyItem[] =>
  (scenario.levels ?? [])
    .filter((level) => level.label)
    .map((level) => ({
      id: `${level.label}-${level.price}`,
      label: level.label ?? '',
      price: formatPrice(level.price, locale),
      swatch: LEVEL_SWATCH[level.tone ?? 'neutral'],
    }))

/** The indicator lines drawn on a scenario, for the legend. */
export const buildLegend = (scenario: Scenario) => [
  ...[
    ...(scenario.lines ?? []),
    ...(scenario.panes ?? []).flatMap((pane) =>
      pane.kind === 'lines' ? pane.lines : [],
    ),
  ].map((line) => ({
    id: line.label,
    label: line.label,
    swatch: `h-0.5 w-4 rounded-full ${LINE_SWATCH[line.tone]}`,
  })),
  ...(scenario.panes?.some((pane) => pane.kind === 'volume')
    ? [
        {
          id: 'volumen',
          label: 'Volumen',
          swatch: 'h-2.5 w-1.5 rounded-[2px] bg-muted-foreground/60',
        },
      ]
    : []),
]

/** The config object shadcn's ChartContainer turns into `--color-<key>` variables. */
export const buildChartConfig = (series: ChartSeries[]) =>
  Object.fromEntries(
    series.map((item) => [
      item.key,
      { label: item.label, color: CHART_COLORS[item.color] },
    ]),
  )

export const seriesColor = (key: string) => `var(--color-${key})`

export const areaSeries = (series: ChartSeries[]) =>
  series.filter((item) => item.kind === 'area')

export const lineSeries = (series: ChartSeries[]) =>
  series.filter((item) => item.kind !== 'area')

/** Colours each bar green or red by the sign of `key`. */
export const signFill = (data: ChartDatum[], key: string): ChartDatum[] =>
  data.map((datum) => ({
    ...datum,
    fill: Number(datum[key]) >= 0 ? CHART_COLORS.bull : CHART_COLORS.bear,
  }))

export const donutData = (slices: DonutSlice[]) =>
  slices.map((slice) => ({ ...slice, fill: CHART_COLORS[slice.color] }))

export const donutConfig = (slices: DonutSlice[]) =>
  Object.fromEntries(
    slices.map((slice) => [
      slice.id,
      { label: slice.label, color: CHART_COLORS[slice.color] },
    ]),
  )
