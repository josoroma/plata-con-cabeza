import type { ChartColor, ChartSize } from '@/lib/charts/types'
import type { Tone } from '@/lib/market/types'

/** Height of each indicator pane under the price pane. */
export const SUB_PANE_HEIGHT = 104
export const TIME_AXIS_HEIGHT = 26
/** Widest a single session may be drawn, so short series keep their shape. */
export const MAX_BAR_WIDTH = 30
export const PRICE_AXIS_WIDTH = 64
/** Below this width, level names move out of the plot into a key underneath. */
export const COMPACT_WIDTH = 480
export const SECONDS_PER_DAY = 86400
/** An arbitrary anchor: sessions are numbered, not dated. */
export const SESSION_EPOCH = 1577836800
export const VIEWPORT_MARGIN = '700px 0px'
export const DEFAULT_CHART_HEIGHT = 240
export const FALLBACK_PALETTE_KEY = 'dark'

export const LEVEL_SWATCH: Record<Tone, string> = {
  bull: 'bg-bull',
  bear: 'bg-bear',
  primary: 'bg-signal',
  neutral: 'bg-muted-foreground',
}

export const CHART_COLORS: Record<ChartColor, string> = {
  signal: 'var(--signal)',
  bull: 'var(--bull)',
  bear: 'var(--bear)',
  alt: 'var(--signal-alt)',
  btc: 'var(--btc)',
  muted: 'var(--muted-foreground)',
  fg: 'var(--foreground)',
}

/** Background class per series colour, for legend swatches. */
export const SERIES_SWATCH: Record<ChartColor, string> = {
  signal: 'bg-signal',
  bull: 'bg-bull',
  bear: 'bg-bear',
  alt: 'bg-signal-alt',
  btc: 'bg-btc',
  muted: 'bg-muted-foreground',
  fg: 'bg-foreground',
}

export const CHART_HEIGHTS: Record<ChartSize, string> = {
  sm: 'h-48',
  md: 'h-64',
  lg: 'h-80',
}

export const CHART_MARGIN = { top: 12, right: 16, bottom: 4, left: 0 }
export const Y_AXIS_WIDTH = 68
export const DASH_PATTERN = '5 4'
