import type {
  MARKET_IDS,
  MARKET_MODES,
  SETUP_IDS,
  VIEW_IDS,
} from '@/app/(es)/simulador/constants'
import type { Position, Session, Trade } from '@/app/(es)/simulador/schema'
import type {
  ChoiceOption,
  SliderFieldProps,
  StatTone,
} from '@/lib/controls/types'
import type { BarSpec } from '@/lib/market/tape'
import type { Bar } from '@/lib/market/types'

/* ── markets ── */

export type MarketId = (typeof MARKET_IDS)[number]

/** A market the reader can ask for, or a hidden one picked for them. */
export type MarketMode = (typeof MARKET_MODES)[number]

/** One stretch of a synthetic market, replayed on a Tape. */
export type MarketLeg =
  | { kind: 'to'; target: number; bars: number; vol?: number }
  | { kind: 'chop'; bars: number; size: number }
  | { kind: 'bar'; spec: BarSpec }

export type Market = {
  id: MarketId
  name: string
  /** Said at the end of the session: what the market was built to test. */
  reveal: string
  legs: MarketLeg[]
}

/* ── the engine ── */

export type Side = Position['side']

export type ExitReason = Trade['reason']

export type SetupId = (typeof SETUP_IDS)[number]

/** A ticket turned into prices and a size, against the last close. */
export type OrderPlan = {
  side: Side
  /** Last revealed close; the order itself fills at the next open. */
  reference: number
  stop: number
  target: number | null
  distance: number
  /** Dollars the ticket allows to lose. */
  budget: number
  /** Size the risk rule asks for. */
  ideal: number
  /** Size the cash can pay for without leverage. */
  affordable: number
  qty: number
  isCapped: boolean
  value: number
  /** Dollars at risk with the final size. */
  risk: number
}

/** How a candle takes a position out. */
export type Exit = {
  price: number
  reason: ExitReason
  isGap: boolean
}

/** A closed trade before the journal numbers it. */
export type ClosedTrade = Omit<Trade, 'id'>

export type SimEvent =
  | { kind: 'revealed'; count: number }
  | {
      kind: 'filled'
      position: Position
      /** Open of the candle the order filled on. */
      open: number
      /** Close the order was sized against. */
      reference: number
      /** Account balance when the order was sent. */
      balance: number
      /** The cash could not pay for the size the risk rule asked for. */
      isCapped: boolean
    }
  | { kind: 'cancelled'; why: 'stop' | 'target' | 'size'; open: number }
  | { kind: 'rejected'; why: 'size' | 'stop-side' }
  | {
      kind: 'closed'
      trade: ClosedTrade
      open: number
      /** Where the stop sat when the position closed. */
      stop: number
    }
  | {
      kind: 'stop-moved'
      from: number
      to: number
      isAway: boolean
      /** Result, in R, if the stop fills at its new price. */
      outcomeR: number
    }
  | { kind: 'target-removed' }
  | { kind: 'finished' }

/** What every engine action returns: the new state and what happened. */
export type StepResult = {
  session: Session
  closed: ClosedTrade[]
  events: SimEvent[]
}

export type NewSession = {
  mode: MarketMode
  seed: number
  number: number
  balance: number
}

export type Feedback = {
  tone: StatTone
  text: string
}

/* ── the journal ── */

export type JournalStats = {
  count: number
  wins: number
  /** Fractions and R multiples; 0 when there is nothing to average. */
  winRate: number
  averageWin: number
  averageLoss: number
  expectancy: number
  /** Net dollars across the journal. */
  total: number
  /** Deepest fall of the balance between closed trades, as a negative fraction. */
  drawdown: number
}

export type TradeRow = {
  id: number
  /** The journal number, formatted. */
  number: string
  session: string
  side: string
  setup: string
  entry: string
  exit: string
  pnl: string
  r: string
  reason: string
  tone: StatTone
}

export type DebriefId =
  | 'sin-operaciones'
  | 'una-perdida'
  | 'riesgo-sobre-plan'
  | 'tamano-irregular'
  | 'sin-plan'
  | 'perdida-ordenada'
  | 'resultado-positivo'

export type Debrief = {
  /** Which rule fired; the tests check this instead of the wording. */
  id: DebriefId
  text: string
  /** The session against buying the first candle and holding. */
  comparison: string
}

export type SessionSummary = {
  title: string
  reveal: string
  debrief: Debrief
}

/* ── missions ── */

export type MissionId =
  'riesgo-fijo' | 'stop-quieto' | 'con-tendencia' | 'un-plan' | 'sorpresa'

export type Mission = {
  id: MissionId
  title: string
  detail: string
  /** Trades in a row the journal must show; null when only the reader can tell. */
  streak: number | null
}

export type MissionItem = {
  id: MissionId
  title: string
  detail: string
  progress: string
  isDone: boolean
  onToggle: () => void
}

/* ── view models and props ── */

export type ViewId = (typeof VIEW_IDS)[number]

export type TicketFieldId = 'riskPct' | 'stopDistance' | 'targetR'

export type TicketField = SliderFieldProps & { id: TicketFieldId }

export type ChoiceView = {
  options: ChoiceOption[]
  value: string
  onChange: (next: string[]) => void
}

/** One line of the position-size arithmetic, or of the open position. */
export type SizingLine = {
  id: string
  label: string
  formula: string
  value: string
}

export type SceneInput = {
  bars: Bar[]
  cursor: number
  position: Position | null
  /** Closed trades of the session on screen. */
  trades: Trade[]
  /** Planned stop and target, drawn while there is no position. */
  preview: { stop: number; target: number | null } | null
  /** How many candles to show, counted back from the cursor; null shows all. */
  size: number | null
}

export type MarketPickerProps = {
  choice: ChoiceView
  canLoad: boolean
  /** Why the load button is off; empty while it is on. */
  loadHint: string
  /** What "Empezar de nuevo" erases, shown before the reader confirms. */
  resetNote: string
  isConfirming: boolean
  onLoad: () => void
  onAskReset: () => void
  onConfirmReset: () => void
  onCancelReset: () => void
}

export type ReplayBarProps = {
  progress: string
  canAdvance: boolean
  onNext: () => void
  onSkip: () => void
}

export type SizingTableProps = {
  caption: string
  lines: SizingLine[]
}

export type OrderTicketProps = {
  side: ChoiceView
  setup: ChoiceView
  fields: TicketField[]
  lines: SizingLine[]
  levels: string
  note: string
  submitLabel: string
  canSubmit: boolean
  swingLabel: string
  onSwingStop: () => void
  onSubmit: () => void
}

export type PositionPanelProps = {
  title: string
  rows: SizingLine[]
  stopDownLabel: string
  stopUpLabel: string
  canStopDown: boolean
  canStopUp: boolean
  hasTarget: boolean
  canStopToEntry: boolean
  onStopDown: () => void
  onStopUp: () => void
  onStopToEntry: () => void
  onRemoveTarget: () => void
  onClose: () => void
}

export type SessionDebriefProps = {
  summary: SessionSummary
}

export type FeedbackLineProps = {
  feedback: Feedback
}

export type TradeTableProps = {
  rows: TradeRow[]
}
