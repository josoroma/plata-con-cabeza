import {
  BPS_FIELDS,
  CACHE_PREFIX_TOKENS,
  CACHE_WRITES_PER_DAY,
  DOLLAR_SELL_RATE,
  EDGE_COST_STEPS,
  HAIKU_LONG_PROMPT_PRICES,
  LONG_PROMPT_TOKENS,
  MODEL_PRICES,
  PLAN_PRICES,
  TRADING_DAYS_PER_MONTH,
} from '@/app/(es)/ia-y-agentes/constants'
import type {
  CacheMode,
  CutoffSetup,
  DesignId,
  DisplayField,
  DrillScore,
  EdgeInputs,
  EdgeResult,
  FeedView,
  HarnessConfig,
  HarnessFile,
  HarnessNoteId,
  HarnessToggleId,
  HeadlineView,
  InjectionDesign,
  ModelId,
  RiskItem,
  TokenCost,
  TokenInputs,
  TokenPrices,
  ToggleGroupView,
  Verdict,
  VerdictView,
} from '@/app/(es)/ia-y-agentes/types'
import {
  edgeResult,
  harnessNotes as spanishHarnessNotes,
  toColones,
} from '@/app/(es)/ia-y-agentes/utils'
import {
  CUTOFF_SETUPS,
  HARNESS_GROUPS,
  HARNESS_NOTES,
  HARNESS_TOGGLES,
  HEADLINES,
  INJECTION_DESIGNS,
  VERDICT_OPTIONS,
} from '@/app/en/ia-y-agentes/constants'
import type { ChartDatum } from '@/lib/charts/types'
import { signFill } from '@/lib/charts/utils'
import type { StatItem } from '@/lib/controls/types'
import type { CompareRow } from '@/lib/course/types'
import {
  formatColones,
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatSignedPercent,
} from '@/lib/format-en/utils'

// The English text of the lesson. The maths, the harness files and the
// choice of which notes apply come from the Spanish route's utils.

/** Whole dollars print without cents; anything else with two decimals. */
const price = (value: number) =>
  formatDollars(value, Number.isInteger(value) ? 0 : 2)

/* Edge versus cost. */

export const formatBps = (value: number, digits = 0) =>
  `${formatNumber(value, digits)} bp`

/** Shows the basis-point sliders as "34 bp" instead of a bare number. */
export const withBpsDisplay = <Field extends DisplayField>(
  fields: Field[],
): Field[] =>
  fields.map((field) =>
    BPS_FIELDS.includes(field.id)
      ? { ...field, display: formatBps(field.value) }
      : field,
  )

export const edgeBars = (edge: number, days: number): ChartDatum[] =>
  signFill(
    EDGE_COST_STEPS.map((cost) => ({
      costo: formatBps(cost),
      neto: edgeResult({ edge, cost, days }).annualNet,
    })),
    'neto',
  )

export const edgeStats = (result: EdgeResult): StatItem[] => {
  const tone = result.dailyNet > 0 ? 'good' : 'bad'

  return [
    {
      id: 'costo',
      label: 'Cost per day',
      value: formatBps(result.dailyCost, 1),
      hint: 'Round-trip cost × 1.9',
    },
    {
      id: 'neto',
      label: 'Net edge per day',
      value: formatBps(result.dailyNet, 1),
      tone,
    },
    {
      id: 'anual',
      label: 'Result for the year',
      value: formatSignedPercent(result.annualNet),
      hint: 'Simple sum, no reinvesting',
      tone,
    },
    {
      id: 'equilibrio',
      label: 'Break-even cost',
      value: formatBps(result.breakEven, 1),
      hint: 'Per round trip',
    },
  ]
}

export const edgeReading = (inputs: EdgeInputs, result: EdgeResult) => {
  if (inputs.edge === 0)
    return 'With no gross edge there is nothing to share out: any cost leaves the result negative.'
  if (Math.abs(result.dailyNet) < 1e-9)
    return `At ${formatBps(inputs.cost)} per round trip, costs eat the whole edge: the strategy neither gains nor loses.`
  if (result.dailyNet > 0)
    return `With an edge of ${formatBps(inputs.edge)} and ${formatBps(inputs.cost)} per round trip, ${formatBps(result.dailyNet, 1)} is left each day after costs. The margin disappears if the cost reaches ${formatBps(result.breakEven, 1)}.`
  return `At ${formatBps(inputs.cost)} per round trip, the strategy pays ${formatBps(result.dailyCost, 1)} a day and loses ${formatBps(-result.dailyNet, 1)} net. To make money, the cost would have to fall below ${formatBps(result.breakEven, 1)}.`
}

/* Contaminated backtests. */

export const setupAt = (turn: number): CutoffSetup =>
  CUTOFF_SETUPS[turn % CUTOFF_SETUPS.length]

const verdictLabel = (id: Verdict) =>
  VERDICT_OPTIONS.find((option) => option.id === id)?.label ?? id

export const verdictOptions = (
  setup: CutoffSetup,
  picked: Verdict | null,
  onPick: (id: Verdict) => void,
): VerdictView[] =>
  VERDICT_OPTIONS.map((option) => ({
    ...option,
    state:
      picked === null
        ? 'idle'
        : option.id === setup.answer
          ? 'correct'
          : option.id === picked
            ? 'wrong'
            : 'idle',
    isDisabled: picked !== null,
    onSelect: () => onPick(option.id),
  }))

export const verdictFeedback = (setup: CutoffSetup, picked: Verdict | null) => {
  if (picked === null) return ''
  const verdict =
    picked === setup.answer
      ? 'Correct.'
      : `It was “${verdictLabel(setup.answer)}.”`
  return `${verdict} ${setup.explanation}`
}

export const drillStats = (score: DrillScore, turn: number): StatItem[] => [
  {
    id: 'aciertos',
    label: 'Correct',
    value: `${score.right} of ${score.total}`,
    tone: score.total > 0 && score.right === score.total ? 'good' : 'default',
  },
  {
    id: 'ronda',
    label: 'Case',
    value: `${(turn % CUTOFF_SETUPS.length) + 1} of ${CUTOFF_SETUPS.length}`,
  },
]

/* Harness designer. */

export const toggleGroups = (
  config: HarnessConfig,
  onToggle: (id: HarnessToggleId) => void,
): ToggleGroupView[] =>
  HARNESS_GROUPS.map((group) => ({
    ...group,
    toggles: HARNESS_TOGGLES.filter((toggle) => toggle.group === group.id).map(
      (toggle) => ({
        ...toggle,
        isActive: config[toggle.id],
        onSelect: () => onToggle(toggle.id),
      }),
    ),
  }))

const isNoteId = (id: string): id is HarnessNoteId => id in HARNESS_NOTES

/** The notes the Spanish route picks for this configuration, in English. */
export const harnessNotes = (config: HarnessConfig): RiskItem[] =>
  spanishHarnessNotes(config).map((note) =>
    isNoteId(note.id) ? { id: note.id, ...HARNESS_NOTES[note.id] } : note,
  )

const decider = (config: HarnessConfig): StatItem => {
  const stat = { id: 'decide', label: 'Who sends an order' }
  if (config.broker === 'off')
    return { ...stat, value: 'Nobody: no broker', tone: 'good' }
  if (config.deny) return { ...stat, value: 'You, at the broker', tone: 'good' }
  if (config.run === 'headless')
    return { ...stat, value: 'Nobody: dontAsk denies it', tone: 'good' }
  if (config.ask)
    return { ...stat, value: 'You, when you approve', tone: 'good' }
  if (config.hook)
    return { ...stat, value: 'You, if the hook runs', tone: 'accent' }
  return {
    ...stat,
    value:
      config.broker === 'live' ? 'The agent, with real money' : 'The agent',
    tone: 'bad',
  }
}

export const harnessStats = (
  config: HarnessConfig,
  files: HarnessFile[],
  notes: RiskItem[],
): StatItem[] => {
  const alerts = notes.filter(
    (note) => note.tone === 'danger' || note.tone === 'warn',
  ).length

  return [
    decider(config),
    {
      id: 'alertas',
      label: 'Alerts',
      value: formatNumber(alerts),
      tone: notes.some((note) => note.tone === 'danger')
        ? 'bad'
        : alerts > 0
          ? 'accent'
          : 'good',
    },
    { id: 'archivos', label: 'Files', value: formatNumber(files.length) },
  ]
}

export const harnessReading = (config: HarnessConfig) => {
  if (config.broker === 'off')
    return 'With no broker, the agent only researches. If you trade, you do it yourself, on the broker’s platform.'
  if (config.deny)
    return 'The agent can read your account, but has nothing to send an order with. You place the orders.'
  if (config.run === 'headless')
    return 'In the scheduled run nobody approves anything: with dontAsk, any order is denied as long as nobody changes that mode.'
  if (config.ask)
    return 'Every order stops until you approve it, even if the permission mode is auto or bypassPermissions.'
  if (config.hook)
    return 'Every order goes through you as long as the hook runs properly. If it fails or times out, it does not block.'
  return config.broker === 'live'
    ? 'Nothing forces the agent to check with you before sending an order with real money.'
    : 'Orders go out on their own, for now with play money.'
}

/* Prompt injection demo. */

export const designById = (id: DesignId): InjectionDesign =>
  INJECTION_DESIGNS.find((design) => design.id === id) ?? INJECTION_DESIGNS[0]

export const headlineViews = (view: FeedView): HeadlineView[] =>
  HEADLINES.map((headline) => ({
    id: headline.id,
    text: headline.text,
    hidden: view === 'agente' ? (headline.hidden ?? null) : null,
  }))

/* Token costs. */

export const tokenStats = (cost: TokenCost): StatItem[] => [
  { id: 'dia', label: 'Per trading day', value: formatDollars(cost.daily, 2) },
  {
    id: 'mes',
    label: 'Per month',
    value: formatDollars(cost.monthly, 2),
    hint: `${TRADING_DAYS_PER_MONTH} trading days`,
  },
  {
    id: 'colones',
    label: 'Per month, in colones',
    value: formatColones(toColones(cost.monthly)),
    hint: `At ${formatColones(DOLLAR_SELL_RATE.rate)} per dollar`,
  },
  {
    id: 'cuenta',
    label: 'Of the account, per year',
    value: formatPercent(cost.yearlyShare),
    tone: 'accent',
  },
]

export const tokenReading = (
  model: ModelId,
  cache: CacheMode,
  inputs: TokenInputs,
  cost: TokenCost,
) => {
  const label = MODEL_PRICES.find((item) => item.id === model)?.label ?? model
  const cacheText =
    cache === 'con-cache' ? 'with the cache' : 'without the cache'
  const runs =
    inputs.runs === 1
      ? '1 run a day costs'
      : `${formatNumber(inputs.runs)} runs a day cost`

  return `Using ${label} ${cacheText}, ${runs} ${formatDollars(cost.monthly, 2)} a month before taxes, about ${formatColones(toColones(cost.monthly))}. On an account of ${formatDollars(inputs.account)}, that is ${formatPercent(cost.yearlyShare)} a year that the strategy would have to earn before paying its other costs.`
}

const priceCells = (prices: TokenPrices) => ({
  input: price(prices.input),
  write: price(prices.write),
  hit: price(prices.hit),
  output: price(prices.output),
})

export const priceRows = (): CompareRow[] => [
  ...MODEL_PRICES.map((model) => ({
    id: model.id,
    label:
      model.id === 'haiku'
        ? `${model.label}, up to ${formatNumber(LONG_PROMPT_TOKENS)} tokens`
        : model.label,
    cells: priceCells(model),
  })),
  {
    id: 'haiku-largo',
    label: `Haiku 5.5, over ${formatNumber(LONG_PROMPT_TOKENS)} tokens`,
    cells: priceCells(HAIKU_LONG_PROMPT_PRICES),
  },
]

/** Figures the costs section prints in its prose. */
export const costFacts = () => ({
  pro: formatDollars(PLAN_PRICES.pro),
  proAnnual: formatDollars(PLAN_PRICES.proAnnual),
  max: formatDollars(PLAN_PRICES.max),
  ultra: formatDollars(PLAN_PRICES.ultra),
  rate: formatColones(DOLLAR_SELL_RATE.rate),
  rateDate: formatDate(DOLLAR_SELL_RATE.date),
  tradingDays: formatNumber(TRADING_DAYS_PER_MONTH),
  prefix: formatNumber(CACHE_PREFIX_TOKENS),
  writes: formatNumber(CACHE_WRITES_PER_DAY),
  longPrompt: formatNumber(LONG_PROMPT_TOKENS),
})
