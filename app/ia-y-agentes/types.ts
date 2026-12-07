import type { StatItem } from '@/lib/controls/types'
import type { OptionState } from '@/lib/quiz/types'

/** Sliders of the edge-versus-cost lab: basis points, except `days`. */
export type EdgeFieldId = 'edge' | 'cost' | 'days'

export type EdgeInputs = Record<EdgeFieldId, number>

export type EdgeResult = {
  /** Cost paid per day, in basis points. */
  dailyCost: number
  /** Edge left per day after costs, in basis points. */
  dailyNet: number
  /** Simple sum of the daily net edge over the year, as a fraction. */
  annualNet: number
  /** Round-trip cost at which the daily edge is used up, in basis points. */
  breakEven: number
}

/** The part of a slider field the basis-point relabelling needs. */
export type DisplayField = {
  id: string
  value: number
  display: string
}

export type Verdict = 'contaminada' | 'sin-costos' | 'defendible'

export type VerdictOption = {
  id: Verdict
  label: string
}

export type CutoffFact = {
  id: string
  label: string
  value: string
}

export type CutoffSetup = {
  id: string
  facts: CutoffFact[]
  answer: Verdict
  explanation: string
}

export type DrillScore = {
  right: number
  total: number
}

export type VerdictView = VerdictOption & {
  state: OptionState
  isDisabled: boolean
  onSelect: () => void
}

export type BrokerMode = 'off' | 'paper' | 'live'

export type RunMode = 'session' | 'headless'

export type HarnessToggleId =
  'skill' | 'subagent' | 'data' | 'hook' | 'ask' | 'deny'

export type HarnessGroupId = 'piezas' | 'frenos'

export type HarnessToggle = {
  id: HarnessToggleId
  label: string
  group: HarnessGroupId
}

export type HarnessGroup = {
  id: HarnessGroupId
  label: string
}

export type HarnessConfig = Record<HarnessToggleId, boolean> & {
  broker: BrokerMode
  run: RunMode
}

export type HarnessFileId =
  'settings' | 'mcp' | 'skill' | 'agent' | 'hook' | 'cron'

export type HarnessFile = {
  id: HarnessFileId
  /** Short name for the file picker. */
  label: string
  path: string
  code: string
}

export type ToggleView = HarnessToggle & {
  isActive: boolean
  onSelect: () => void
}

export type ToggleGroupView = HarnessGroup & {
  toggles: ToggleView[]
}

/** How alarming a line of the harness reading or a demo outcome is. */
export type RiskTone = 'danger' | 'warn' | 'good' | 'note'

export type RiskItem = {
  id: string
  tone: RiskTone
  text: string
}

export type HarnessNoteId =
  | 'sin-freno-vivo'
  | 'sin-freno-papel'
  | 'solo-hook'
  | 'ask-sesion'
  | 'ask-sin-pantalla'
  | 'deny'
  | 'deny-gana'
  | 'triada'
  | 'triada-con-freno'
  | 'datos-de-afuera'
  | 'sin-pantalla-modo'
  | 'sin-pantalla-hook'
  | 'sin-pantalla-mcp'
  | 'habilidad'
  | 'subagente'
  | 'sin-broker'
  | 'hook-sin-ordenes'

export type HarnessNote = {
  tone: RiskTone
  text: string
}

export type RiskStyle = {
  box: string
  label: string
  name: string
}

export type DesignId = 'todo-en-uno' | 'con-hook' | 'separado'

export type FeedView = 'usted' | 'agente'

export type Headline = {
  id: string
  text: string
  /** Text a person does not see on the page but the agent reads. */
  hidden?: string
}

export type HeadlineView = {
  id: string
  text: string
  hidden: string | null
}

export type InjectionStep = {
  id: string
  actor: string
  text: string
}

export type InjectionDesign = {
  id: DesignId
  steps: InjectionStep[]
  outcome: string
  tone: RiskTone
  stats: StatItem[]
  reading: string
}

export type ModelId = 'haiku' | 'sonnet' | 'opus' | 'fable'

/** List prices in US dollars per million tokens. */
export type TokenPrices = {
  input: number
  /** Writing the prompt cache with a one-hour lifetime. */
  write: number
  /** Reading the prompt cache. */
  hit: number
  output: number
}

export type ModelPrice = TokenPrices & {
  id: ModelId
  label: string
}

export type CacheMode = 'sin-cache' | 'con-cache'

export type TokenFieldId = 'runs' | 'input' | 'output' | 'account'

export type TokenInputs = Record<TokenFieldId, number>

export type TokenCost = {
  /** US dollars per trading day. */
  daily: number
  /** US dollars per month of trading days. */
  monthly: number
  /** Share of the account the bill takes in a year, as a fraction. */
  yearlyShare: number
}

export type CodeSampleProps = {
  path: string
  code: string
}

export type ToggleChipsProps = {
  group: ToggleGroupView
}

export type RiskListProps = {
  items: RiskItem[]
}
