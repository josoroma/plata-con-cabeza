import type { ReactNode } from 'react'
import type { Locale } from '@/lib/i18n/types'

import type { ValueFormat } from '@/lib/format/types'
import type { Scenario, Tone } from '@/lib/market/types'

export type Rgb = [number, number, number]

export type Palette = {
  card: Rgb
  fg: Rgb
  muted: Rgb
  upFill: Rgb
  upLine: Rgb
  downFill: Rgb
  downLine: Rgb
  bull: Rgb
  bear: Rgb
  signal: Rgb
  alt: Rgb
}

export type ChartKind = 'candles' | 'line'

export type ChartTone = Tone | 'alt'

export type CandleChartOptions = {
  scenario: Scenario
  kind: ChartKind
  /** Height of the price pane in px; sub-panes are added on top of this. */
  height: number
  showTime: boolean
  /** Narrow charts move level names out of the plot. */
  compact: boolean
  locale: Locale
  onReadout: (text: string) => void
}

export type CandleChartProps = {
  scenario: Scenario
  /** Plain-language description for assistive tech. */
  label: string
  kind?: ChartKind
  height?: number
  showTime?: boolean
  className?: string
}

export type LevelKeyItem = {
  id: string
  label: string
  price: string
  swatch: string
}

export type ChartLegendProps = {
  scenario: Scenario
}

export type CandleFigureProps = {
  title: string
  /** Small label above the title; defaults to "Gráfico". */
  kind?: string
  scenario: Scenario
  label: string
  caption?: ReactNode
  height?: number
  showTime?: boolean
  chartKind?: ChartKind
  className?: string
}

export type ChartColor =
  'signal' | 'bull' | 'bear' | 'alt' | 'btc' | 'muted' | 'fg'

export type ChartSeries = {
  /** Field of each datum that holds this series. */
  key: string
  label: string
  color: ChartColor
  /** Lines by default; areas get a soft fill under the line. */
  kind?: 'line' | 'area'
  dashed?: boolean
}

export type SeriesLegendProps = {
  series: ChartSeries[]
}

export type ChartDatum = Record<string, number | string | null>

export type ChartSize = 'sm' | 'md' | 'lg'

export type ChartViewOptions = {
  series: ChartSeries[]
  xKey: string
  yFormat: ValueFormat
  xFormat?: ValueFormat
}

export type TrendChartProps = ChartViewOptions & {
  /** Plain-language description for assistive tech. */
  label: string
  data: ChartDatum[]
  size?: ChartSize
  logScale?: boolean
  /** Fit the y axis to the data instead of starting at zero (index levels, account values). */
  fitY?: boolean
  /** Horizontal guide, e.g. the amount contributed or zero. */
  reference?: number
}

export type BarsChartProps = ChartViewOptions & {
  label: string
  /** Add a `fill` field to a datum to colour its bar (see signFill). */
  data: ChartDatum[]
  size?: ChartSize
  stacked?: boolean
}

export type DonutSlice = {
  id: string
  label: string
  value: number
  color: ChartColor
}

export type DonutChartProps = {
  label: string
  slices: DonutSlice[]
  format: ValueFormat
}

export type TooltipEntry = {
  payload?: ChartDatum
}
