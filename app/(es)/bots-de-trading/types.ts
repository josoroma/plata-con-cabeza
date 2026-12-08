import type { StatTone } from '@/lib/controls/types'
import type { OptionState } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export type BotPartId =
  'datos' | 'senal' | 'riesgo' | 'ejecucion' | 'vigilancia' | 'interruptor'

/** One link of the chain a bot is made of, with how it breaks and what limits the damage. */
export type BotPart = {
  id: BotPartId
  name: string
  english: string
  does: string
  fails: string
  limits: string
  sources: Source[]
}

export type PartChip = {
  id: BotPartId
  step: string
  name: string
  isActive: boolean
  onSelect: () => void
}

/** A labelled run of citation chips, for tables whose cells cannot hold a Cite. */
export type SourceGroup = {
  id: string
  label: string
  sources: Source[]
}

export type CiteListProps = {
  label: string
  sources: Source[]
}

export type ToggleOption<Id extends string = string> = {
  id: Id
  label: string
  hint: string
}

export type ToggleItem = {
  id: string
  label: string
  hint: string
  isChecked: boolean
  onToggle: () => void
}

export type ToggleListProps = {
  /** Read by assistive tech as the group name. */
  label: string
  items: ToggleItem[]
}

export type ControlId = 'posicion' | 'ritmo' | 'perdida' | 'interruptor'

export type ControlState = Record<ControlId, boolean>

/** The example account, the bug and the fixed values behind each control. */
export type RunawaySetup = {
  account: number
  planShares: number
  startPrice: number
  endPrice: number
  flatMinutes: number
  minutes: number
  tickSeconds: number
  noise: number
  seed: number
  commission: number
  halfSpread: number
  rateLimit: number
  lossLimit: number
}

/** Why the bot stopped sending orders. */
export type StopReason = 'ritmo' | 'perdida' | 'interruptor'

export type RunawayResult = {
  /** Account value at each whole minute, from the start to the end of the hour. */
  equity: number[]
  pnl: number
  /** Buy orders that reached the broker, filled or rejected. */
  sent: number
  filled: number
  /** Rejected by the broker's credit check: not enough cash. */
  rejected: number
  /** Buys the bot's own controls kept from leaving. */
  blocked: number
  openShares: number
  /** Ticks are 10-second steps from the start. */
  stopTick: number | null
  stopReason: StopReason | null
  exitTick: number | null
  exitReason: StopReason | null
  exitShares: number
}

export type KeyOptionId =
  'leer' | 'operar' | 'retirar' | 'transferir' | 'ip' | 'vence'

export type KeyState = Record<KeyOptionId, boolean>

export type KeySeverity = 'grave' | 'alto' | 'medio' | 'bajo' | 'ninguno'

/** Whether the bot can work with the key: trade and see its own orders. */
export type KeyReach = 'completo' | 'a-ciegas' | 'ninguno'

export type KeyAssessment = {
  severity: KeySeverity
  reach: KeyReach
  threats: string[]
  platformNotes: string[]
}

export type SeverityStyle = {
  label: string
  tone: StatTone
}

export type ReachText = {
  label: string
  hint: string
}

export type GapScenarioId = 'rebota' | 'sigue'

export type GapFieldId = 'stop' | 'distancia'

export type GapSetup = {
  seed: number
  start: number
  ticksPerMinute: number
  calmMinutes: number
  minutes: number
  calmNoise: number
  shares: number
}

export type GapPath = {
  /** Hand-placed ticks, one array per minute, right after the drop. */
  after: number[][]
  /** Where the price settles (rebound) or keeps sliding (continued fall). */
  target: number
  noise: number
}

export type GapResult = {
  stop: number
  limit: number
  triggerTick: number | null
  marketFill: number | null
  limitFill: number | null
  limitTick: number | null
  low: number
  lowTick: number
  finalPrice: number
}

export type FlagId =
  | 'garantia'
  | 'retiro'
  | 'custodia'
  | 'caja-negra'
  | 'referidos'
  | 'pantalla'
  | 'presion'
  | 'sello'
  | 'ninguna'

export type FlagCategory = {
  id: FlagId
  name: string
  lesson: string
  sources: Source[]
}

export type FlagAd = {
  id: string
  flag: FlagId
  /** Flags the text also shows, kept out of the wrong answers. */
  alsoFits: FlagId[]
  text: string
}

export type FlagRound = {
  ad: FlagAd
  options: FlagId[]
}

export type FlagOption = {
  id: FlagId
  name: string
  state: OptionState
  isDisabled: boolean
  onSelect: () => void
}

export type DrillScore = {
  right: number
  total: number
  streak: number
}
