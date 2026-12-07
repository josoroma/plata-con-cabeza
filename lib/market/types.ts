/** One session of price action. */
export type Bar = { o: number; h: number; l: number; c: number; v: number }

export type Tone = 'bull' | 'bear' | 'neutral' | 'primary'

export type Marker = {
  at: number
  side: 'over' | 'under'
  text?: string
  tone?: Tone
}

/** Horizontal price level drawn across the main pane. */
export type Level = {
  price: number
  label?: string
  tone?: Tone
  dashed?: boolean
}

/** A line aligned bar-for-bar with the price series (null = no value yet). */
export type Line = {
  label: string
  tone: Tone | 'alt'
  values: (number | null)[]
  dashed?: boolean
  width?: 1 | 2 | 3
}

/** Straight segment between two [barIndex, price] points. */
export type Segment = {
  from: [number, number]
  to: [number, number]
  tone?: Tone
  dashed?: boolean
}

export type SubPane =
  | { kind: 'volume' }
  | {
      kind: 'lines'
      title: string
      lines: Line[]
      histogram?: (number | null)[]
      levels?: { price: number; label?: string }[]
    }

export type Scenario = {
  bars: Bar[]
  /** Inclusive index ranges to emphasise; everything else is dimmed. */
  focus?: [number, number][]
  markers?: Marker[]
  levels?: Level[]
  lines?: Line[]
  segments?: Segment[]
  panes?: SubPane[]
}
