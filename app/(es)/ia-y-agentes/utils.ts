import {
  AGENT_FILE,
  AGENT_PATH,
  BACKTEST_RULE,
  BPS_FIELDS,
  BPS_PER_UNIT,
  BROKER_READ_RULE,
  BROKER_URLS,
  CACHE_PREFIX_TOKENS,
  CACHE_WRITES_PER_DAY,
  CRON_FOOTER,
  CRON_HEADER,
  CRON_PATH,
  CUTOFF_SETUPS,
  DATA_RULE,
  DATA_SERVER_URL,
  DOLLAR_SELL_RATE,
  EDGE_COST_STEPS,
  EDGE_TURNOVER,
  FILE_LABELS,
  HAIKU_LONG_PROMPT_PRICES,
  HARNESS_GROUPS,
  HARNESS_NOTES,
  HARNESS_TOGGLES,
  HEADLINES,
  HOOK_COMMAND,
  HOOK_FILE,
  HOOK_PATH,
  INJECTION_DESIGNS,
  LONG_PROMPT_TOKENS,
  MODEL_PRICES,
  MONTHS_PER_YEAR,
  ORDER_TOOLS,
  PLAN_PRICES,
  SETTINGS_SCHEMA,
  SKILL_DATA_LINE,
  SKILL_FILES_LINE,
  SKILL_FOOTER,
  SKILL_HEADER,
  SKILL_PATH,
  TOKENS_PER_MILLION,
  TRADING_DAYS_PER_MONTH,
  VERDICT_OPTIONS,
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
  HarnessFileId,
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
import { CHART_COLORS } from '@/lib/charts/constants'
import type { ChartDatum } from '@/lib/charts/types'
import { signFill } from '@/lib/charts/utils'
import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { CompareRow } from '@/lib/course/types'
import {
  formatColones,
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatSignedPercent,
} from '@/lib/format/utils'

const usd = (value: number, digits = 0) => `US${formatDollars(value, digits)}`

/** Whole dollars print without cents; anything else with two decimals. */
const price = (value: number) => usd(value, Number.isInteger(value) ? 0 : 2)

/* Edge versus cost. */

export const formatBps = (value: number, digits = 0) =>
  `${formatNumber(value, digits)}\u00a0pb`

/** Daily edge, daily cost and the year's simple sum, all before taxes. */
export const edgeResult = ({ edge, cost, days }: EdgeInputs): EdgeResult => {
  const dailyCost = cost * EDGE_TURNOVER
  const dailyNet = edge - dailyCost

  return {
    dailyCost,
    dailyNet,
    annualNet: (dailyNet * days) / BPS_PER_UNIT,
    breakEven: edge / EDGE_TURNOVER,
  }
}

/** Shows the basis-point sliders as "34 pb" instead of a bare number. */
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
      label: 'Costo por día',
      value: formatBps(result.dailyCost, 1),
      hint: 'Costo por ida y vuelta × 1,9',
    },
    {
      id: 'neto',
      label: 'Ventaja neta por día',
      value: formatBps(result.dailyNet, 1),
      tone,
    },
    {
      id: 'anual',
      label: 'Resultado del año',
      value: formatSignedPercent(result.annualNet),
      hint: 'Suma simple, sin reinvertir',
      tone,
    },
    {
      id: 'equilibrio',
      label: 'Costo de equilibrio',
      value: formatBps(result.breakEven, 1),
      hint: 'Por ida y vuelta',
    },
  ]
}

export const edgeReading = (inputs: EdgeInputs, result: EdgeResult) => {
  if (inputs.edge === 0)
    return 'Sin ventaja bruta no hay nada que repartir: cualquier costo deja el resultado en negativo.'
  if (Math.abs(result.dailyNet) < 1e-9)
    return `Con ${formatBps(inputs.cost)} por ida y vuelta, los costos se comen toda la ventaja: la estrategia ni gana ni pierde.`
  if (result.dailyNet > 0)
    return `Con ${formatBps(inputs.edge)} de ventaja y ${formatBps(inputs.cost)} por ida y vuelta, cada día quedan ${formatBps(result.dailyNet, 1)} después de costos. El margen desaparece si el costo llega a ${formatBps(result.breakEven, 1)}.`
  return `Con ${formatBps(inputs.cost)} por ida y vuelta, la estrategia paga ${formatBps(result.dailyCost, 1)} al día y pierde ${formatBps(-result.dailyNet, 1)} netos. Para ganar, el costo tendría que bajar de ${formatBps(result.breakEven, 1)}.`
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
      ? 'Correcto.'
      : `Era «${verdictLabel(setup.answer)}».`
  return `${verdict} ${setup.explanation}`
}

export const scoreAfter = (
  score: DrillScore,
  isRight: boolean,
): DrillScore => ({
  right: score.right + (isRight ? 1 : 0),
  total: score.total + 1,
})

export const drillStats = (score: DrillScore, turn: number): StatItem[] => [
  {
    id: 'aciertos',
    label: 'Aciertos',
    value: `${score.right} de ${score.total}`,
    tone: score.total > 0 && score.right === score.total ? 'good' : 'default',
  },
  {
    id: 'ronda',
    label: 'Caso',
    value: `${(turn % CUTOFF_SETUPS.length) + 1} de ${CUTOFF_SETUPS.length}`,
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

const hasBroker = (config: HarnessConfig) => config.broker !== 'off'

/** Order tools the agent can still call: a broker is connected and not denied. */
const ordersReachable = (config: HarnessConfig) =>
  hasBroker(config) && !config.deny

const allowRules = (config: HarnessConfig) => [
  ...(config.subagent ? [BACKTEST_RULE] : []),
  ...(config.data ? [DATA_RULE] : []),
  ...(hasBroker(config) ? [BROKER_READ_RULE] : []),
]

const orderRules = (config: HarnessConfig, isOn: boolean) =>
  hasBroker(config) && isOn ? ORDER_TOOLS : []

export const settingsFile = (config: HarnessConfig) => {
  const allow = allowRules(config)
  const ask = orderRules(config, config.ask)
  const deny = ['Read(./.env)', ...orderRules(config, config.deny)]

  return JSON.stringify(
    {
      $schema: SETTINGS_SCHEMA,
      permissions: {
        ...(allow.length > 0 ? { allow } : {}),
        ...(ask.length > 0 ? { ask } : {}),
        deny,
      },
      ...(config.hook
        ? {
            hooks: {
              PreToolUse: [
                {
                  matcher: ORDER_TOOLS.join('|'),
                  hooks: [
                    { type: 'command', command: HOOK_COMMAND, timeout: 30 },
                  ],
                },
              ],
            },
          }
        : {}),
    },
    null,
    2,
  )
}

export const mcpFile = (config: HarnessConfig) =>
  JSON.stringify(
    {
      mcpServers: {
        ...(config.data
          ? { marketdata: { type: 'http', url: DATA_SERVER_URL } }
          : {}),
        ...(config.broker === 'off'
          ? {}
          : { broker: { type: 'http', url: BROKER_URLS[config.broker] } }),
      },
    },
    null,
    2,
  )

export const skillFile = (config: HarnessConfig) =>
  [
    SKILL_HEADER,
    config.data ? SKILL_DATA_LINE : SKILL_FILES_LINE,
    SKILL_FOOTER,
  ].join('\n')

export const cronFile = (config: HarnessConfig) => {
  const tools = [
    'Read',
    ...(config.subagent ? ['Agent(backtester)'] : []),
    ...allowRules(config),
  ]
  const allowed = tools.map((tool) => `"${tool}"`).join(' ')

  return [CRON_HEADER, `  --allowedTools ${allowed} \\`, CRON_FOOTER].join('\n')
}

const file = (id: HarnessFileId, path: string, code: string): HarnessFile => ({
  id,
  label: FILE_LABELS[id],
  path,
  code,
})

/** The files this configuration would put in the project, settings first. */
export const harnessFiles = (config: HarnessConfig): HarnessFile[] => [
  file('settings', '.claude/settings.json', settingsFile(config)),
  ...(config.data || hasBroker(config)
    ? [file('mcp', '.mcp.json', mcpFile(config))]
    : []),
  ...(config.skill ? [file('skill', SKILL_PATH, skillFile(config))] : []),
  ...(config.subagent ? [file('agent', AGENT_PATH, AGENT_FILE)] : []),
  ...(config.hook ? [file('hook', HOOK_PATH, HOOK_FILE)] : []),
  ...(config.run === 'headless'
    ? [file('cron', CRON_PATH, cronFile(config))]
    : []),
]

export const pickFile = (files: HarnessFile[], id: HarnessFileId) =>
  files.find((item) => item.id === id) ?? files[0]

export const fileOptions = (
  files: HarnessFile[],
): ChoiceOption<HarnessFileId>[] =>
  files.map((item) => ({ value: item.id, label: item.label }))

/** The option a ChoiceField picked, or null when the reader cleared it. */
export const pickedValue = <Value extends string>(
  options: ChoiceOption<Value>[],
  next: string[],
): Value | null =>
  options.find((option) => option.value === next[0])?.value ?? null

const noteIf = (condition: boolean, id: HarnessNoteId): HarnessNoteId[] =>
  condition ? [id] : []

const noteIds = (config: HarnessConfig): HarnessNoteId[] => {
  const reachable = ordersReachable(config)
  const gated = config.ask || config.hook
  const inSession = config.run === 'session'
  const broker = hasBroker(config)

  return [
    ...noteIf(
      reachable && inSession && !gated,
      config.broker === 'live' ? 'sin-freno-vivo' : 'sin-freno-papel',
    ),
    ...noteIf(
      reachable && config.data,
      gated || !inSession ? 'triada-con-freno' : 'triada',
    ),
    ...noteIf(
      reachable && inSession && config.hook && !config.ask,
      'solo-hook',
    ),
    ...noteIf(
      reachable && config.ask,
      inSession ? 'ask-sesion' : 'ask-sin-pantalla',
    ),
    ...noteIf(reachable && !inSession, 'sin-pantalla-modo'),
    ...noteIf(
      reachable && !inSession && config.hook && !config.ask,
      'sin-pantalla-hook',
    ),
    ...noteIf(broker && config.deny, 'deny'),
    ...noteIf(broker && config.deny && gated, 'deny-gana'),
    ...noteIf(!broker, 'sin-broker'),
    ...noteIf(config.hook && !broker, 'hook-sin-ordenes'),
    ...noteIf(config.data && !reachable, 'datos-de-afuera'),
    ...noteIf(config.run === 'headless', 'sin-pantalla-mcp'),
    ...noteIf(config.skill, 'habilidad'),
    ...noteIf(config.subagent, 'subagente'),
  ]
}

/** What this configuration means for orders, most serious first. */
export const harnessNotes = (config: HarnessConfig): RiskItem[] =>
  noteIds(config).map((id) => ({ id, ...HARNESS_NOTES[id] }))

const decider = (config: HarnessConfig): StatItem => {
  const stat = { id: 'decide', label: 'Quién manda una orden' }
  if (!hasBroker(config))
    return { ...stat, value: 'Nadie: no hay bróker', tone: 'good' }
  if (config.deny)
    return { ...stat, value: 'Usted, en el bróker', tone: 'good' }
  if (config.run === 'headless')
    return { ...stat, value: 'Nadie: dontAsk la niega', tone: 'good' }
  if (config.ask) return { ...stat, value: 'Usted, al aprobar', tone: 'good' }
  if (config.hook)
    return { ...stat, value: 'Usted, si el hook corre', tone: 'accent' }
  return {
    ...stat,
    value: config.broker === 'live' ? 'El agente, con plata real' : 'El agente',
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
      label: 'Alertas',
      value: formatNumber(alerts),
      tone: notes.some((note) => note.tone === 'danger')
        ? 'bad'
        : alerts > 0
          ? 'accent'
          : 'good',
    },
    { id: 'archivos', label: 'Archivos', value: formatNumber(files.length) },
  ]
}

export const harnessReading = (config: HarnessConfig) => {
  if (!hasBroker(config))
    return 'Sin bróker, el agente solo investiga. Si usted opera, lo hace por su cuenta, en la plataforma del bróker.'
  if (config.deny)
    return 'El agente puede leer su cuenta, pero no tiene con qué mandar una orden. Las órdenes las pone usted.'
  if (config.run === 'headless')
    return 'En la corrida programada nadie aprueba nada: con dontAsk, cualquier orden se niega mientras nadie cambie ese modo.'
  if (config.ask)
    return 'Cada orden se detiene hasta que usted la apruebe, aunque el modo de permisos sea auto o bypassPermissions.'
  if (config.hook)
    return 'Cada orden pasa por usted mientras el hook corra bien. Si falla o se pasa de tiempo, no bloquea.'
  return config.broker === 'live'
    ? 'Nada obliga al agente a consultarle antes de mandar una orden con plata real.'
    : 'Las órdenes salen solas, por ahora con plata ficticia.'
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

/** The design's outcome as a one-line risk reading. */
export const designOutcome = (design: InjectionDesign): RiskItem[] => [
  { id: design.id, tone: design.tone, text: design.outcome },
]

/* Token costs. */

export const pricesFor = (model: ModelId, inputTokens: number): TokenPrices => {
  const prices =
    MODEL_PRICES.find((item) => item.id === model) ?? MODEL_PRICES[0]
  return model === 'haiku' && inputTokens > LONG_PROMPT_TOKENS
    ? HAIKU_LONG_PROMPT_PRICES
    : prices
}

/**
 * Dollars per trading day. With the cache, a stable prefix is written once an
 * hour (one-hour cache, 2× the input price) and read by the other runs.
 */
export const dailyTokenCost = (
  prices: TokenPrices,
  inputs: Pick<TokenInputs, 'runs' | 'input' | 'output'>,
  cache: CacheMode,
) => {
  const output = inputs.runs * inputs.output * prices.output
  if (cache === 'sin-cache')
    return (
      (inputs.runs * inputs.input * prices.input + output) / TOKENS_PER_MILLION
    )

  const prefix = Math.min(CACHE_PREFIX_TOKENS, inputs.input)
  const writes = Math.min(inputs.runs, CACHE_WRITES_PER_DAY)
  const reads = inputs.runs - writes
  const cached = writes * prefix * prices.write + reads * prefix * prices.hit
  const fresh = inputs.runs * (inputs.input - prefix) * prices.input

  return (cached + fresh + output) / TOKENS_PER_MILLION
}

export const tokenCost = (
  model: ModelId,
  inputs: TokenInputs,
  cache: CacheMode,
): TokenCost => {
  const daily = dailyTokenCost(pricesFor(model, inputs.input), inputs, cache)
  const monthly = daily * TRADING_DAYS_PER_MONTH

  return {
    daily,
    monthly,
    yearlyShare:
      inputs.account > 0 ? (monthly * MONTHS_PER_YEAR) / inputs.account : 0,
  }
}

/** Monthly cost of every model, with the chosen one drawn in the accent colour. */
export const tokenBars = (
  inputs: TokenInputs,
  cache: CacheMode,
  chosen: ModelId,
): ChartDatum[] =>
  MODEL_PRICES.map((model) => ({
    modelo: model.label,
    mensual: tokenCost(model.id, inputs, cache).monthly,
    fill: model.id === chosen ? CHART_COLORS.signal : CHART_COLORS.muted,
  }))

export const toColones = (dollars: number) => dollars * DOLLAR_SELL_RATE.rate

export const tokenStats = (cost: TokenCost): StatItem[] => [
  { id: 'dia', label: 'Por día de bolsa', value: usd(cost.daily, 2) },
  {
    id: 'mes',
    label: 'Por mes',
    value: usd(cost.monthly, 2),
    hint: `${TRADING_DAYS_PER_MONTH} días de bolsa`,
  },
  {
    id: 'colones',
    label: 'Por mes, en colones',
    value: formatColones(toColones(cost.monthly)),
    hint: `A ${formatColones(DOLLAR_SELL_RATE.rate)} por dólar`,
  },
  {
    id: 'cuenta',
    label: 'De la cuenta, al año',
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
  const cacheText = cache === 'con-cache' ? 'con caché' : 'sin caché'

  return `Con ${label} ${cacheText}, ${formatNumber(inputs.runs)} corridas por día cuestan ${usd(cost.monthly, 2)} al mes antes de impuestos, unos ${formatColones(toColones(cost.monthly))}. Sobre una cuenta de ${usd(inputs.account)}, son ${formatPercent(cost.yearlyShare)} al año que la estrategia tendría que ganar antes de pagar sus demás costos.`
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
        ? `${model.label}, hasta ${formatNumber(LONG_PROMPT_TOKENS)} tokens`
        : model.label,
    cells: priceCells(model),
  })),
  {
    id: 'haiku-largo',
    label: `Haiku 5.5, más de ${formatNumber(LONG_PROMPT_TOKENS)} tokens`,
    cells: priceCells(HAIKU_LONG_PROMPT_PRICES),
  },
]

/** Figures the costs section prints in its prose. */
export const costFacts = () => ({
  pro: usd(PLAN_PRICES.pro),
  proAnnual: usd(PLAN_PRICES.proAnnual),
  max: usd(PLAN_PRICES.max),
  ultra: usd(PLAN_PRICES.ultra),
  rate: formatColones(DOLLAR_SELL_RATE.rate),
  rateDate: formatDate(DOLLAR_SELL_RATE.date),
  tradingDays: formatNumber(TRADING_DAYS_PER_MONTH),
  prefix: formatNumber(CACHE_PREFIX_TOKENS),
  writes: formatNumber(CACHE_WRITES_PER_DAY),
  longPrompt: formatNumber(LONG_PROMPT_TOKENS),
})
