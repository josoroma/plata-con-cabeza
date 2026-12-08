import {
  BEHAVIOUR_FACTS,
  CONCENTRATION_FACTS,
  CORRELATION_BASE,
  COST_LEVELS,
  COST_PLAN,
  CREDIT_IN_DOLLARS,
  CRISIS_FACTS,
  DIAL_STEPS,
  DRIFT_AMOUNT,
  DRIFT_STARTS,
  ENTRY_AMOUNT,
  ENTRY_ASSETS,
  ENTRY_EXAMPLE,
  ENTRY_FACTS,
  ENTRY_TAIL,
  EQUITY_OPTIONS,
  EXCHANGE_FACTS,
  FIRST_YEAR,
  LAST_YEAR,
  LENS_AMOUNT,
  LENS_YEARS,
  LONG_RUN_FACTS,
  MIRROR_CUTS,
  MIRROR_DIMENSIONS,
  MIRROR_HINTS,
  MIRROR_LEVELS,
  MIRROR_QUESTIONS,
  MIRROR_TEXTS,
  MIRROR_UNTESTED,
  MIX_EXAMPLE,
  MIX_PRESETS,
  PERIODS,
  ROP_FACTS,
  SHORT_LABELS,
  VOLUNTARY_FACTS,
} from '@/app/(es)/portafolio/constants'
import type {
  AllocationFacts,
  BalanceFacts,
  BehaviourFacts,
  BuilderView,
  ContributionFacts,
  CorrelationView,
  CurrencyInput,
  CurrencyView,
  DialView,
  DiversificationFacts,
  DriftInput,
  DriftRun,
  DriftView,
  EntryAssetId,
  EntryInput,
  EntryRecord,
  EntryRun,
  EntryView,
  EquityId,
  GoalsFacts,
  MirrorAnswers,
  MirrorDimension,
  MirrorLevel,
  MirrorQuestionView,
  MirrorReading,
  MixStats,
  PresetChip,
  RebalanceFacts,
  SliderFieldView,
  Weights,
  YearValue,
} from '@/app/(es)/portafolio/types'
import { CHART_COLORS } from '@/lib/charts/constants'
import type { ChartDatum } from '@/lib/charts/types'
import { signFill } from '@/lib/charts/utils'
import type { SliderValue, StatItem, StatTone } from '@/lib/controls/types'
import { firstValue } from '@/lib/controls/utils'
import { COURSE_REVIEWED } from '@/lib/course/constants'
import type { CompareRow } from '@/lib/course/types'
import { ANNUAL_RETURNS, ASSETS } from '@/lib/data/constants'
import type { AnnualReturn, AssetKey } from '@/lib/data/types'
import {
  annualised,
  compound,
  deviation,
  growthPath,
  maxDrawdown,
  mean,
  realRate,
  savingsPath,
} from '@/lib/finance/utils'
import {
  formatColones,
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatSignedPercent,
  formatYear,
} from '@/lib/format/utils'

const ASSET_KEYS = ASSETS.map((asset) => asset.key)

const LEVEL_ORDER: MirrorLevel[] = ['baja', 'media', 'alta']

const sum = (values: number[]) =>
  values.reduce((total, value) => total + value, 0)

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export const last = <Item>(items: Item[]) => items[items.length - 1]

/** "US$10 000": the formatter's "$" alone does not say which dollar. */
const usd = (value: number, digits = 0) =>
  `US${formatDollars(Math.abs(value), digits)}`

const wholePercent = (points: number) => formatPercent(points / 100, 0)

/** Exchange rates carry cents: "₡597,34". */
const rateText = (colones: number) => `₡${formatNumber(colones, 2)}`

export const toneOf = (value: number): StatTone =>
  value > 0 ? 'good' : value < 0 ? 'bad' : 'default'

/** "2,1 puntos más" or "2,1 puntos menos"; tiny gaps read as a tie. */
const pointsApart = (gap: number, more: string, less: string) =>
  Math.abs(gap) < 0.0005
    ? 'casi lo mismo'
    : `${formatNumber(Math.abs(gap) * 100, 1)} puntos ${gap > 0 ? more : less}`

/* ── the record: a mix rebalanced every January ── */

/** Rows of the bundled table from `from` to `to`, both included. */
export const rowsBetween = (from: number, to: number = LAST_YEAR) =>
  ANNUAL_RETURNS.filter((row) => row.year >= from && row.year <= to)

/**
 * Yearly returns, in percent, of a mix put back on its weights every January.
 * Weights are whole percentages; assets left out count as zero.
 */
export const mixReturns = (
  weights: Partial<Weights>,
  rows: AnnualReturn[] = ANNUAL_RETURNS,
) =>
  rows.map((row) =>
    sum(ASSET_KEYS.map((key) => ((weights[key] ?? 0) / 100) * row[key])),
  )

const extremeYear = (
  returns: number[],
  rows: AnnualReturn[],
  direction: 1 | -1,
): YearValue =>
  returns.reduce<YearValue>(
    (found, value, index) =>
      (value - found.value) * direction > 0
        ? { year: rows[index].year, value }
        : found,
    { year: rows[0].year, value: returns[0] },
  )

/** Sums up a run of yearly returns (percent); `rows` gives years and inflation. */
export const mixStats = (
  returns: number[],
  rows: AnnualReturn[] = ANNUAL_RETURNS,
): MixStats => {
  const path = growthPath(returns)
  const growth = last(path)
  const nominal = annualised(growth, returns.length)
  const inflation = annualised(
    compound(rows.map((row) => row.cpi)),
    rows.length,
  )
  const fall = maxDrawdown(path)

  return {
    years: returns.length,
    annualised: nominal,
    real: realRate(nominal, inflation),
    volatility: deviation(returns) / 100,
    best: extremeYear(returns, rows, 1),
    worst: extremeYear(returns, rows, -1),
    // path[0] is the start, so path[i] is the close of rows[i - 1].
    fall:
      fall.depth < 0
        ? {
            depth: fall.depth,
            from: rows[fall.peak].year,
            to: rows[fall.trough - 1].year,
          }
        : { depth: 0, from: null, to: null },
    growth,
    negativeYears: returns.filter((value) => value < 0).length,
  }
}

export const statsOfMix = (
  weights: Partial<Weights>,
  rows: AnnualReturn[] = ANNUAL_RETURNS,
) => mixStats(mixReturns(weights, rows), rows)

/** Compounded return of one series over the calendar years given, as a fraction. */
export const totalReturn = (key: AssetKey, from: number, to: number) =>
  compound(rowsBetween(from, to).map((row) => row[key])) - 1

/** First year-end at which a series closed back above its close of `base`. */
export const regainYear = (key: AssetKey, base: number) => {
  const rows = rowsBetween(base + 1)
  const index = growthPath(rows.map((row) => row[key])).findIndex(
    (value, step) => step > 0 && value >= 1,
  )
  return index > 0 ? rows[index - 1].year : null
}

/** Pearson correlation of two runs of returns; 0 when either one is flat. */
export const correlation = (first: number[], second: number[]) => {
  const size = Math.min(first.length, second.length)
  if (size < 2) return 0
  const a = first.slice(0, size)
  const b = second.slice(0, size)
  const meanA = mean(a)
  const meanB = mean(b)
  const cross = sum(
    a.map((value, index) => (value - meanA) * (b[index] - meanB)),
  )
  const spreadA = sum(a.map((value) => (value - meanA) ** 2))
  const spreadB = sum(b.map((value) => (value - meanB) ** 2))
  return spreadA > 0 && spreadB > 0 ? cross / Math.sqrt(spreadA * spreadB) : 0
}

export const assetCorrelation = (first: AssetKey, second: AssetKey) =>
  correlation(
    ANNUAL_RETURNS.map((row) => row[first]),
    ANNUAL_RETURNS.map((row) => row[second]),
  )

/** One bar per asset: how closely its years tracked the S&P 500's. */
export const correlationBars = (): ChartDatum[] =>
  ASSETS.filter((asset) => asset.key !== CORRELATION_BASE).map((asset) => ({
    activo: SHORT_LABELS[asset.key],
    correlacion: assetCorrelation(CORRELATION_BASE, asset.key),
  }))

export const correlationView = (): CorrelationView => {
  const bars = correlationBars()
  const values = bars
    .map((bar) => `${bar.activo} ${formatNumber(Number(bar.correlacion), 2)}`)
    .join(', ')

  return {
    bars,
    label: `Correlación de los rendimientos anuales de cada activo con los del S&P 500, de ${FIRST_YEAR} a ${LAST_YEAR}: ${values}.`,
  }
}

/* ── slider helpers ── */

/** Replaces the printed value of the sliders named in `displays`. */
export const withDisplays = <Field extends SliderFieldView>(
  fields: Field[],
  displays: Partial<Record<string, (value: number) => string>>,
): Field[] =>
  fields.map((field) => {
    const show = displays[field.id]
    return show ? { ...field, display: show(field.value) } : field
  })

/** Sliders that hold whole percentages print them as "60%". */
export const percentText = (points: number) => wholePercent(points)

/* ── allocation builder ── */

/** Rounds to whole numbers that still add up to `total`, largest remainders first. */
export const roundToTotal = (values: number[], total: number) => {
  const floors = values.map((value) => Math.floor(value))
  const missing = clamp(Math.round(total - sum(floors)), 0, values.length)
  const bumped = values
    .map((value, index) => ({ index, rest: value - floors[index] }))
    .sort((a, b) => b.rest - a.rest || a.index - b.index)
    .slice(0, missing)
    .map((item) => item.index)
  return floors.map((value, index) => value + (bumped.includes(index) ? 1 : 0))
}

export const totalWeight = (weights: Weights) =>
  sum(ASSET_KEYS.map((key) => weights[key]))

/**
 * Sets one asset to `next` percent and scales the others so the total stays
 * at 100. When nothing else is held, the freed share is split evenly.
 */
export const setWeight = (
  weights: Weights,
  key: AssetKey,
  next: number,
): Weights => {
  const target = clamp(Math.round(next), 0, 100)
  const others = ASSET_KEYS.filter((item) => item !== key)
  const room = 100 - target
  const held = sum(others.map((item) => weights[item]))
  const shares = roundToTotal(
    others.map((item) =>
      held > 0 ? (weights[item] / held) * room : room / others.length,
    ),
    room,
  )
  return others.reduce<Weights>(
    (result, item, index) => ({ ...result, [item]: shares[index] }),
    { ...weights, [key]: target },
  )
}

export const sameWeights = (first: Weights, second: Weights) =>
  ASSET_KEYS.every((key) => first[key] === second[key])

/** One slider per asset, each bound to the handler that keeps the total at 100. */
export const weightFields = (
  weights: Weights,
  onChange: (key: AssetKey, value: number) => void,
) =>
  ASSETS.map((asset) => ({
    id: asset.key,
    label: asset.label,
    min: 0,
    max: 100,
    step: 1,
    value: weights[asset.key],
    display: wholePercent(weights[asset.key]),
    onChange: (next: SliderValue) => onChange(asset.key, firstValue(next)),
  }))

export const presetChips = (
  weights: Weights,
  onPick: (weights: Weights) => void,
): PresetChip[] =>
  MIX_PRESETS.map((preset) => ({
    id: preset.id,
    label: preset.label,
    isActive: sameWeights(preset.weights, weights),
    onSelect: () => onPick(preset.weights),
  }))

const fallHint = ({ from, to }: MixStats['fall']) =>
  from === null || to === null
    ? 'Ningún cierre de año bajo un máximo'
    : from === to
      ? `En ${formatYear(from)}, con cierres de año`
      : `De ${formatYear(from)} a ${formatYear(to)}, con cierres de año`

const mixStatItems = (stats: MixStats): StatItem[] => [
  {
    id: 'anualizado',
    label: 'Rendimiento anualizado',
    value: formatPercent(stats.annualised),
    hint: 'Nominal, en dólares',
  },
  {
    id: 'real',
    label: 'Rendimiento real',
    value: formatPercent(stats.real),
    hint: 'Descontada la inflación de EE. UU.',
    tone: toneOf(stats.real),
  },
  {
    id: 'volatilidad',
    label: 'Volatilidad',
    value: formatPercent(stats.volatility),
    hint: 'Desviación de los rendimientos anuales',
  },
  {
    id: 'peor',
    label: 'Peor año',
    value: formatSignedPercent(stats.worst.value / 100),
    hint: formatYear(stats.worst.year),
    tone: toneOf(stats.worst.value),
  },
  {
    id: 'caida',
    label: 'Caída más honda',
    value: formatPercent(stats.fall.depth),
    hint: fallHint(stats.fall),
    tone: toneOf(stats.fall.depth),
  },
  {
    id: 'crecimiento',
    label: 'US$1 terminó en',
    value: formatDollars(stats.growth, 2),
    hint: `De enero de ${FIRST_YEAR} a diciembre de ${LAST_YEAR}`,
  },
]

const mixReading = (weights: Weights, stats: MixStats) => {
  const alone = statsOfMix({ sp500: 100 })
  const summary = `De ${FIRST_YEAR} a ${LAST_YEAR} esta mezcla rindió ${formatPercent(stats.annualised)} anual en dólares, ${formatPercent(stats.real)} después de la inflación de Estados Unidos. Su peor año fue ${stats.worst.year}, con ${formatSignedPercent(stats.worst.value / 100)}, y cerró en rojo ${stats.negativeYears} de ${stats.years} años.`
  if (weights.sp500 === 100)
    return `${summary} Es el S&P 500 solo, la referencia contra la que se comparan las demás mezclas.`
  const returnGap = pointsApart(
    stats.annualised - alone.annualised,
    'más',
    'menos',
  )
  const worstGap = pointsApart(
    (stats.worst.value - alone.worst.value) / 100,
    'menos hondo',
    'más hondo',
  )
  return `${summary} Frente al S&P 500 solo, rindió ${returnGap} al año y su peor año fue ${worstGap}.`
}

const describeWeights = (weights: Weights) =>
  ASSETS.filter((asset) => weights[asset.key] > 0)
    .map((asset) => `${wholePercent(weights[asset.key])} ${asset.label}`)
    .join(', ')

/** Everything the allocation builder draws for a set of weights. */
export const buildMix = (weights: Weights): BuilderView => {
  const returns = mixReturns(weights)
  const stats = mixStats(returns)
  const prices = growthPath(ANNUAL_RETURNS.map((row) => row.cpi))

  return {
    slices: ASSETS.filter((asset) => weights[asset.key] > 0).map((asset) => ({
      id: asset.key,
      label: asset.label,
      value: weights[asset.key] / 100,
      color: asset.color,
    })),
    growth: growthPath(returns).map((value, index) => ({
      year: FIRST_YEAR - 1 + index,
      mezcla: value,
      inflacion: prices[index],
    })),
    stats: mixStatItems(stats),
    reading: mixReading(weights, stats),
    donutLabel: `Reparto de la mezcla: ${describeWeights(weights)}.`,
    chartLabel: `Crecimiento de un dólar invertido en la mezcla desde el cierre de ${FIRST_YEAR - 1} hasta el cierre de ${LAST_YEAR}: terminó en ${usd(stats.growth, 2)}, frente a ${usd(last(prices), 2)} que hacían falta para compensar la inflación.`,
  }
}

/* ── shares and bonds dial ── */

export const dialWeights = (
  shares: number,
  equity: EquityId,
): Partial<Weights> => ({ usAgg: 100 - shares, [equity]: shares })

const equityLabel = (equity: EquityId) =>
  EQUITY_OPTIONS.find((option) => option.value === equity)?.label ?? equity

const dialName = (shares: number, equity: EquityId) =>
  shares <= 0
    ? 'solo bonos de Estados Unidos'
    : shares >= 100
      ? `solo el ${equityLabel(equity)}`
      : `${wholePercent(shares)} en el ${equityLabel(equity)} y ${wholePercent(100 - shares)} en bonos de Estados Unidos`

const worstText = ({ worst }: MixStats) =>
  `${formatSignedPercent(worst.value / 100)} en ${formatYear(worst.year)}`

/** The dial: every step of the shares slider, with the chosen one highlighted. */
export const buildDial = (sharesValue: number, equity: EquityId): DialView => {
  const shares = clamp(Math.round(sharesValue), 0, 100)
  const ladder = DIAL_STEPS.map((step) => ({
    step,
    stats: statsOfMix(dialWeights(step, equity)),
  }))
  const chosen = statsOfMix(dialWeights(shares, equity))
  const bonds = ladder[0].stats
  const stocks = last(ladder).stats
  const name = dialName(shares, equity)

  return {
    returns: ladder.map(({ step, stats }) => ({
      mezcla: wholePercent(step),
      rendimiento: stats.annualised,
      fill: step === shares ? CHART_COLORS.bull : CHART_COLORS.muted,
    })),
    falls: ladder.map(({ step, stats }) => ({
      mezcla: wholePercent(step),
      peor: stats.worst.value / 100,
      fill: step === shares ? CHART_COLORS.bear : CHART_COLORS.muted,
    })),
    stats: mixStatItems(chosen).filter((item) =>
      ['anualizado', 'real', 'peor', 'caida'].includes(item.id),
    ),
    reading: `Con ${name}, la mezcla rindió ${formatPercent(chosen.annualised)} anual de ${FIRST_YEAR} a ${LAST_YEAR} y su peor año fue de ${worstText(chosen)}. En los extremos: solo bonos, ${formatPercent(bonds.annualised)} anual y ${worstText(bonds)}; solo acciones, ${formatPercent(stocks.annualised)} anual y ${worstText(stocks)}.`,
    returnsLabel: `Rendimiento anualizado de ${FIRST_YEAR} a ${LAST_YEAR} según el porcentaje en acciones: de ${formatPercent(bonds.annualised)} con solo bonos a ${formatPercent(stocks.annualised)} con solo acciones. La mezcla elegida, ${name}, rindió ${formatPercent(chosen.annualised)}.`,
    fallsLabel: `Peor año calendario según el porcentaje en acciones: de ${worstText(bonds)} con solo bonos a ${worstText(stocks)} con solo acciones. La mezcla elegida tuvo ${worstText(chosen)}.`,
  }
}

/* ── currency lens ── */

/** Return in colones of a dollar holding bought and sold at two exchange rates. */
export const colonReturn = ({
  dollarReturn,
  buyRate,
  sellRate,
}: CurrencyInput) =>
  buyRate > 0 ? (1 + dollarReturn) * (sellRate / buyRate) - 1 : 0

const currencyReading = (
  dollars: number,
  rate: number,
  colones: number,
): string => {
  const earned = `En dólares, el portafolio ${dollars >= 0 ? 'ganó' : 'perdió'} ${formatPercent(Math.abs(dollars), 0)}.`
  if (Math.abs(rate) < 0.0005)
    return `${earned} El tipo de cambio no se movió, así que en colones el resultado es el mismo.`
  const moved = `El dólar se ${rate < 0 ? 'abarató' : 'encareció'} ${formatPercent(Math.abs(rate), 0)} frente al colón y, medido en colones, el resultado fue de ${formatSignedPercent(colones, 0)}.`
  const flipped =
    dollars * colones < 0
      ? ' El tipo de cambio le dio vuelta al resultado.'
      : ''
  return `${earned} ${moved}${flipped}`
}

/** The real case behind the lens's starting values, in one sentence. */
const currencyCase = () => {
  const recent = totalReturn('sp500', LENS_YEARS.from, LENS_YEARS.to)
  return `Los valores iniciales repiten un caso real, redondeado: el S&P 500 con dividendos ganó ${formatPercent(recent, 0)} en dólares de ${LENS_YEARS.from} a ${LENS_YEARS.to}, con dólares comprados a ${rateText(EXCHANGE_FACTS.end2022)} al cierre de 2022 y vendidos a ${rateText(EXCHANGE_FACTS.start2026)} el ${formatDate(EXCHANGE_FACTS.start2026Date)}.`
}

export const buildCurrencyLens = (input: CurrencyInput): CurrencyView => {
  const rate = input.buyRate > 0 ? input.sellRate / input.buyRate - 1 : 0
  const colones = colonReturn(input)

  return {
    bars: signFill(
      [
        { medida: 'En dólares', valor: input.dollarReturn },
        { medida: 'Tipo de cambio', valor: rate },
        { medida: 'En colones', valor: colones },
      ],
      'valor',
    ),
    chartLabel: `Tres barras: el portafolio rindió ${formatSignedPercent(input.dollarReturn)} en dólares, el dólar varió ${formatSignedPercent(rate)} frente al colón y el resultado en colones fue de ${formatSignedPercent(colones)}.`,
    stats: [
      {
        id: 'dolares',
        label: 'En dólares',
        value: formatSignedPercent(input.dollarReturn),
        tone: toneOf(input.dollarReturn),
      },
      {
        id: 'tipo',
        label: 'El dólar frente al colón',
        value: formatSignedPercent(rate),
        hint: 'Entre la compra y la venta',
      },
      {
        id: 'colones',
        label: 'En colones',
        value: formatSignedPercent(colones),
        tone: toneOf(colones),
      },
      {
        id: 'saldo',
        label: `${formatColones(LENS_AMOUNT)} terminaron en`,
        value: formatColones(LENS_AMOUNT * (1 + colones)),
      },
    ],
    reading: currencyReading(input.dollarReturn, rate, colones),
    caseNote: currencyCase(),
  }
}

/* ── rebalancing ── */

/** A two-asset mix left alone, next to the same mix rebalanced every January. */
export const driftRun = ({ target, equity, start }: DriftInput): DriftRun => {
  const rows = rowsBetween(clamp(Math.round(start), FIRST_YEAR, LAST_YEAR))
  const share = clamp(target, 0, 100) / 100
  const sleeves = rows.reduce(
    (path, row) => {
      const before = last(path)
      return [
        ...path,
        {
          stocks: before.stocks * (1 + row[equity] / 100),
          bonds: before.bonds * (1 + row.usAgg / 100),
        },
      ]
    },
    [{ stocks: share, bonds: 1 - share }],
  )
  const totals = sleeves.map((item) => item.stocks + item.bonds)
  const shares = sleeves.map((item, index) => item.stocks / totals[index])
  const untouchedReturns = rows.map(
    (_, index) => (totals[index + 1] / totals[index] - 1) * 100,
  )
  const rebalancedReturns = mixReturns(dialWeights(target, equity), rows)
  const rebalancedPath = growthPath(rebalancedReturns)
  const closes = shares.map((value, index) => ({
    year: rows[0].year - 1 + index,
    value,
  }))
  const pick = (direction: 1 | -1) =>
    closes.reduce((found, item) =>
      (item.value - found.value) * direction > 0 ? item : found,
    )

  return {
    start: rows[0].year,
    weights: closes.map((item) => ({
      year: item.year,
      sinTocar: item.value,
      objetivo: share,
    })),
    balances: totals.map((value, index) => ({
      year: closes[index].year,
      sinTocar: value * DRIFT_AMOUNT,
      rebalanceado: rebalancedPath[index] * DRIFT_AMOUNT,
    })),
    finalWeight: last(shares),
    peakWeight: pick(1),
    lowWeight: pick(-1),
    untouched: mixStats(untouchedReturns, rows),
    rebalanced: mixStats(rebalancedReturns, rows),
  }
}

const driftReading = (target: number, run: DriftRun) => {
  const drifted = `Sin tocar, la mezcla que arrancó en ${formatYear(run.start)} con ${wholePercent(target)} en acciones cerró ${LAST_YEAR} con ${formatPercent(run.finalWeight, 0)}.`
  const money = `Los ${usd(DRIFT_AMOUNT)} llegaron a ${usd(run.untouched.growth * DRIFT_AMOUNT)} sin tocar y a ${usd(run.rebalanced.growth * DRIFT_AMOUNT)} rebalanceando cada enero.`
  const risk = `El peor año fue de ${worstText(run.untouched)} sin tocar y de ${worstText(run.rebalanced)} rebalanceando.`
  return `${drifted} ${money} ${risk}`
}

export const buildDrift = (input: DriftInput): DriftView => {
  const run = driftRun(input)
  const target = wholePercent(input.target)

  return {
    weights: run.weights,
    balances: run.balances,
    stats: [
      {
        id: 'peso-final',
        label: 'Acciones al final, sin tocar',
        value: formatPercent(run.finalWeight, 0),
        hint: `Arrancó en ${target}`,
        tone: 'accent',
      },
      {
        id: 'peso-maximo',
        label: 'Lo más que llegaron a pesar',
        value: formatPercent(run.peakWeight.value, 0),
        hint: `Al cierre de ${formatYear(run.peakWeight.year)}`,
      },
      {
        id: 'saldo-libre',
        label: 'Saldo final sin tocar',
        value: formatDollars(run.untouched.growth * DRIFT_AMOUNT),
        hint: `${formatPercent(run.untouched.annualised)} anual`,
      },
      {
        id: 'saldo-rebalanceado',
        label: 'Saldo final rebalanceado',
        value: formatDollars(run.rebalanced.growth * DRIFT_AMOUNT),
        hint: `${formatPercent(run.rebalanced.annualised)} anual`,
      },
      {
        id: 'peor-libre',
        label: 'Peor año sin tocar',
        value: formatSignedPercent(run.untouched.worst.value / 100),
        hint: formatYear(run.untouched.worst.year),
        tone: toneOf(run.untouched.worst.value),
      },
      {
        id: 'peor-rebalanceado',
        label: 'Peor año rebalanceado',
        value: formatSignedPercent(run.rebalanced.worst.value / 100),
        hint: formatYear(run.rebalanced.worst.year),
        tone: toneOf(run.rebalanced.worst.value),
      },
    ],
    reading: driftReading(input.target, run),
    setup: `${usd(DRIFT_AMOUNT)} repartidos al inicio del año escogido entre un índice de acciones y bonos de EE. UU. La mezcla rebalanceada vuelve a su reparto cada enero; el cálculo no descuenta costos ni impuestos por vender.`,
    weightsLabel: `Peso de las acciones al cierre de cada año en una mezcla que nadie tocó desde ${formatYear(run.start)}: pasó de ${target} a ${formatPercent(run.finalWeight, 0)}, frente a la línea fija de la mezcla rebalanceada.`,
    balancesLabel: `Saldo en dólares de las dos mezclas al cierre de ${LAST_YEAR}: ${usd(run.untouched.growth * DRIFT_AMOUNT)} sin tocar y ${usd(run.rebalanced.growth * DRIFT_AMOUNT)} con rebalanceo cada enero.`,
  }
}

/* ── lump sum or instalments ── */

/** Latest start year that still leaves room for every instalment. */
export const lastStart = (parts: number) => LAST_YEAR - Math.round(parts) + 1

/** Keeps the start-year slider inside the years the chosen plan can use. */
export const entryFields = <Field extends SliderFieldView>(
  fields: Field[],
  parts: number,
): Field[] =>
  fields.map((field) => {
    if (field.id !== 'start') return field
    const max = lastStart(parts)
    const value = Math.min(field.value, max)
    return { ...field, max, value, display: formatYear(value) }
  })

/**
 * Puts the same amount to work in two ways from January of `start`: all at
 * once, or in yearly parts while the rest waits in Treasury bills. Each
 * January an equal share of what is still waiting goes in, so the last part
 * takes the interest with it and both ways end fully invested.
 */
export const entryRun = ({ asset, start, parts }: EntryInput): EntryRun => {
  const count = Math.max(1, Math.round(parts))
  const first = clamp(Math.round(start), FIRST_YEAR, lastStart(count))
  const rows = rowsBetween(first, first + count - 1 + ENTRY_TAIL)
  const states = rows.reduce(
    (path, row, index) => {
      const before = last(path)
      const moved = index < count ? before.waiting / (count - index) : 0
      return [
        ...path,
        {
          lump: before.lump * (1 + row[asset] / 100),
          invested: (before.invested + moved) * (1 + row[asset] / 100),
          waiting: (before.waiting - moved) * (1 + row.tbill / 100),
        },
      ]
    },
    [{ lump: ENTRY_AMOUNT, invested: 0, waiting: ENTRY_AMOUNT }],
  )
  const decision = states[count]
  const split = decision.invested + decision.waiting

  return {
    path: states.map((state, index) => ({
      year: first - 1 + index,
      unico: state.lump,
      partes: state.invested + state.waiting,
    })),
    decisionYear: first + count - 1,
    lump: decision.lump,
    split,
    edge: decision.lump / split - 1,
  }
}

/** The same comparison from every start year the table allows. */
export const entryRecord = (
  asset: EntryAssetId,
  parts: number,
): EntryRecord => {
  const edges: YearValue[] = rowsBetween(FIRST_YEAR, lastStart(parts)).map(
    (row) => ({
      year: row.year,
      value: entryRun({ asset, start: row.year, parts }).edge,
    }),
  )
  const pick = (direction: 1 | -1) =>
    edges.reduce((found, item) =>
      (item.value - found.value) * direction > 0 ? item : found,
    )

  return {
    bars: signFill(
      edges.map((item) => ({ inicio: item.year, ventaja: item.value })),
      'ventaja',
    ),
    starts: edges.length,
    lumpWins: edges.filter((item) => item.value > 0).length,
    worstEdge: pick(-1),
    bestEdge: pick(1),
  }
}

const entryAssetLabel = (asset: EntryAssetId) =>
  ENTRY_ASSETS.find((option) => option.value === asset)?.label ?? asset

const entryReading = (
  input: EntryInput,
  run: EntryRun,
  record: EntryRecord,
) => {
  const winner =
    run.edge > 0
      ? `El monto único terminó ${formatPercent(run.edge)} adelante: en los años en que parte de la plata esperaba, el índice rindió más que las letras del Tesoro.`
      : `Entrar por partes terminó ${formatPercent(1 / (1 + run.edge) - 1)} adelante: en los años en que parte de la plata esperaba, el índice rindió menos que las letras del Tesoro.`
  const tally = `Con este índice y ${input.parts} partes, el monto único ganó en ${record.lumpWins} de ${record.starts} años de inicio posibles (${formatPercent(record.lumpWins / record.starts, 0)}).`
  return `Quien puso ${usd(ENTRY_AMOUNT)} completos en el ${entryAssetLabel(input.asset)} en enero de ${input.start} tenía ${usd(run.lump)} al cierre de ${run.decisionYear}. Quien entró en ${input.parts} partes anuales tenía ${usd(run.split)}. ${winner} ${tally}`
}

/** The study the simulator is set beside, in one sentence. */
const entryEvidence = () =>
  `En el estudio de Vanguard con el MSCI World de ${ENTRY_FACTS.from} a ${ENTRY_FACTS.to}, invertir de una vez le ganó a entrar en tres partes mensuales en ${formatPercent(ENTRY_FACTS.lumpWins, 0)} de ${formatNumber(ENTRY_FACTS.windows)} períodos de un año.`

export const buildEntry = (input: EntryInput): EntryView => {
  const parts = Math.max(1, Math.round(input.parts))
  const start = clamp(Math.round(input.start), FIRST_YEAR, lastStart(parts))
  const settled = { asset: input.asset, start, parts }
  const run = entryRun(settled)
  const record = entryRecord(input.asset, parts)
  const gap = run.lump - run.split

  return {
    path: run.path,
    bars: record.bars,
    stats: [
      {
        id: 'unico',
        label: 'Monto único',
        value: formatDollars(run.lump),
        hint: `Al cierre de ${formatYear(run.decisionYear)}`,
      },
      {
        id: 'partes',
        label: 'Por partes',
        value: formatDollars(run.split),
        hint: `${parts} aportes, uno cada enero`,
      },
      {
        id: 'diferencia',
        label:
          gap >= 0 ? 'Ventaja del monto único' : 'Ventaja de entrar por partes',
        value: formatDollars(Math.abs(gap)),
        tone: 'accent',
      },
      {
        id: 'marcador',
        label: 'Inicios que ganó el monto único',
        value: `${record.lumpWins} de ${record.starts}`,
        hint: `${formatPercent(record.lumpWins / record.starts, 0)} de los años de inicio`,
      },
    ],
    reading: entryReading(settled, run, record),
    setup: `${usd(ENTRY_AMOUNT)} disponibles en enero del año de inicio. La parte que espera gana la tasa promedio de las letras del Tesoro, y cada enero entra una parte igual de lo que queda. Las partes son anuales porque la tabla es anual.`,
    evidence: entryEvidence(),
    pathLabel: `Saldo de ${usd(ENTRY_AMOUNT)} invertidos en el ${entryAssetLabel(input.asset)} desde enero de ${start}: de una vez llegaron a ${usd(run.lump)} al cierre de ${run.decisionYear}; en ${parts} partes anuales, a ${usd(run.split)}.`,
    barsLabel: `Ventaja del monto único sobre entrar en ${parts} partes anuales, para cada año de inicio desde ${FIRST_YEAR}: ganó en ${record.lumpWins} de ${record.starts}. Su mayor ventaja fue de ${formatSignedPercent(record.bestEdge.value, 0)} empezando en ${record.bestEdge.year} y su mayor desventaja, de ${formatSignedPercent(record.worstEdge.value, 0)} empezando en ${record.worstEdge.year}.`,
  }
}

/* ── risk mirror ── */

const questionsOf = (dimension: MirrorDimension) =>
  MIRROR_QUESTIONS.filter((question) => question.dimension === dimension)

/** Points a reader's answers add up to on one dimension. */
export const mirrorScore = (
  answers: MirrorAnswers,
  dimension: MirrorDimension,
) =>
  sum(
    questionsOf(dimension).map(
      (question) =>
        question.options.find((option) => option.id === answers[question.id])
          ?.score ?? 0,
    ),
  )

export const mirrorLevel = (score: number): MirrorLevel =>
  score <= MIRROR_CUTS.low
    ? 'baja'
    : score <= MIRROR_CUTS.medium
      ? 'media'
      : 'alta'

const answeredIn = (answers: MirrorAnswers, dimension: MirrorDimension) =>
  questionsOf(dimension).filter((question) => question.id in answers).length

const mirrorStat = (
  answers: MirrorAnswers,
  dimension: MirrorDimension,
): StatItem => {
  const total = questionsOf(dimension).length
  const answered = answeredIn(answers, dimension)
  return answered < total
    ? {
        id: dimension,
        label: MIRROR_DIMENSIONS[dimension],
        value: `${answered} de ${total}`,
        hint: 'Respuestas dadas',
      }
    : {
        id: dimension,
        label: MIRROR_DIMENSIONS[dimension],
        value: MIRROR_LEVELS[mirrorLevel(mirrorScore(answers, dimension))],
        hint: MIRROR_HINTS[dimension],
      }
}

const mirrorText = (capacity: MirrorLevel, tolerance: MirrorLevel) => {
  const gap = LEVEL_ORDER.indexOf(capacity) - LEVEL_ORDER.indexOf(tolerance)
  if (gap < 0) return MIRROR_TEXTS.capacityShort
  if (gap > 0) return MIRROR_TEXTS.willingnessShort
  if (capacity === 'baja') return MIRROR_TEXTS.bothLow
  return capacity === 'media' ? MIRROR_TEXTS.bothMedium : MIRROR_TEXTS.bothHigh
}

/** Describes the trade-off the answers express. It never suggests a mix. */
export const readMirror = (answers: MirrorAnswers): MirrorReading => {
  const hasAnswers = Object.keys(answers).length > 0
  const isComplete = MIRROR_QUESTIONS.every(
    (question) => question.id in answers,
  )
  const stats = [
    mirrorStat(answers, 'capacidad'),
    mirrorStat(answers, 'tolerancia'),
  ]
  if (!isComplete)
    return { isComplete, hasAnswers, stats, text: MIRROR_TEXTS.pending }

  const capacity = mirrorLevel(mirrorScore(answers, 'capacidad'))
  const tolerance = mirrorLevel(mirrorScore(answers, 'tolerancia'))
  const lower =
    LEVEL_ORDER.indexOf(capacity) <= LEVEL_ORDER.indexOf(tolerance)
      ? capacity
      : tolerance
  const untested =
    answers[MIRROR_UNTESTED.question] === MIRROR_UNTESTED.option
      ? MIRROR_TEXTS.untested
      : ''

  return {
    isComplete,
    hasAnswers,
    stats: [
      ...stats,
      {
        id: 'manda',
        label: 'La medida que manda',
        value: MIRROR_LEVELS[lower],
        hint: 'La más baja de las dos',
        tone: 'accent',
      },
    ],
    text: `${mirrorText(capacity, tolerance)}${untested}`,
  }
}

export const buildMirrorQuestions = (
  answers: MirrorAnswers,
  onPick: (questionId: string, optionId: string) => void,
): MirrorQuestionView[] =>
  MIRROR_QUESTIONS.map((question, index) => ({
    id: question.id,
    number: index + 1,
    prompt: question.prompt,
    options: question.options.map((option) => ({
      id: option.id,
      label: option.label,
      isActive: answers[question.id] === option.id,
      onSelect: () => onPick(question.id, option.id),
    })),
  }))

/* ── what a yearly cost takes ── */

export const costBalance = (fee: number) =>
  last(savingsPath({ ...COST_PLAN, monthly: 0, fee })).balance

/** Final balance of the same lump sum under each yearly cost. */
export const costRows = (): CompareRow[] =>
  COST_LEVELS.map((fee) => ({
    id: `costo-${fee}`,
    label: `${formatPercent(fee, Number.isInteger(fee * 100) ? 0 : 1)} al año`,
    cells: {
      saldo: usd(costBalance(fee)),
      merma: `${formatPercent(1 - costBalance(fee) / costBalance(0), 0)} menos`,
    },
  }))

/* ── figures for the prose, formatted once so text and charts agree ── */

const yearReturn = (key: AssetKey, year: number) =>
  formatSignedPercent(totalReturn(key, year, year))

export const goalsFacts = (): GoalsFacts => ({
  crisisFall: formatPercent(CRISIS_FACTS.fall),
  crisisMonths: formatNumber(CRISIS_FACTS.monthsToRecover),
})

export const allocationFacts = (): AllocationFacts => {
  const shares = statsOfMix({ sp500: 100 })
  const bonds = statsOfMix({ usAgg: 100 })
  const bills = statsOfMix({ tbill: 100 })
  const emerging = statsOfMix({ em: 100 })
  const mix = statsOfMix(dialWeights(MIX_EXAMPLE.shares, MIX_EXAMPLE.equity))
  const { lostDecade } = PERIODS

  return {
    firstYear: formatYear(FIRST_YEAR),
    lastYear: formatYear(LAST_YEAR),
    sharesReturn: formatPercent(shares.annualised),
    sharesReal: formatPercent(shares.real),
    sharesWorst: formatSignedPercent(shares.worst.value / 100),
    sharesWorstYear: formatYear(shares.worst.year),
    bondsReturn: formatPercent(bonds.annualised),
    bondsReal: formatPercent(bonds.real),
    bondsWorst: formatSignedPercent(bonds.worst.value / 100),
    bondsWorstYear: formatYear(bonds.worst.year),
    billsReal: formatPercent(bills.real),
    mixShares: wholePercent(MIX_EXAMPLE.shares),
    mixBonds: wholePercent(100 - MIX_EXAMPLE.shares),
    mixReturn: formatPercent(mix.annualised),
    mixWorst: formatSignedPercent(mix.worst.value / 100),
    mixWorstYear: formatYear(mix.worst.year),
    emergingAverage: formatPercent(
      mean(ANNUAL_RETURNS.map((row) => row.em)) / 100,
    ),
    emergingReturn: formatPercent(emerging.annualised),
    lostDecadeFrom: formatYear(lostDecade.from),
    lostDecadeTo: formatYear(lostDecade.to),
    sharesLostDecade: formatSignedPercent(
      totalReturn('sp500', lostDecade.from, lostDecade.to),
    ),
    longFrom: formatYear(LONG_RUN_FACTS.from),
    longTo: formatYear(LONG_RUN_FACTS.to),
    longShares: usd(LONG_RUN_FACTS.shares),
    longBonds: usd(LONG_RUN_FACTS.bonds),
    longBills: usd(LONG_RUN_FACTS.bills),
    longInflation: formatPercent(LONG_RUN_FACTS.inflation),
  }
}

export const diversificationFacts = (): DiversificationFacts => {
  const { boom, bust, bothFell } = PERIODS
  const regained = regainYear('nasdaq100', boom.to)
  const correlationWith = (key: AssetKey) =>
    formatNumber(assetCorrelation(CORRELATION_BASE, key), 2)

  return {
    firstYear: formatYear(FIRST_YEAR),
    lastYear: formatYear(LAST_YEAR),
    correlationWorld: correlationWith('world'),
    correlationEmerging: correlationWith('em'),
    correlationBonds: correlationWith('usAgg'),
    usShare: formatPercent(LONG_RUN_FACTS.usShareOfWorld, 0),
    winners: formatPercent(CONCENTRATION_FACTS.winners, 0),
    winnersFrom: formatYear(CONCENTRATION_FACTS.from),
    winnersTo: formatYear(CONCENTRATION_FACTS.to),
    bothFellYear: formatYear(bothFell),
    sharesBothFell: yearReturn('sp500', bothFell),
    bondsBothFell: yearReturn('usAgg', bothFell),
    boomFrom: formatYear(boom.from),
    boomTo: formatYear(boom.to),
    nasdaqBoom: formatPercent(
      statsOfMix({ nasdaq100: 100 }, rowsBetween(boom.from, boom.to))
        .annualised,
    ),
    bustTo: formatYear(bust.to),
    nasdaqBust: formatPercent(
      Math.abs(totalReturn('nasdaq100', bust.from, bust.to)),
    ),
    nasdaqRegained:
      regained === null
        ? `después de ${formatYear(LAST_YEAR)}`
        : `al cierre de ${formatYear(regained)}`,
  }
}

export const balanceFacts = (): BalanceFacts => {
  const recent = totalReturn('sp500', LENS_YEARS.from, LENS_YEARS.to)

  return {
    ropContribution: formatPercent(ROP_FACTS.contribution, 2),
    ropWorker: formatPercent(ROP_FACTS.workerShare, 0),
    ropEmployer: formatPercent(ROP_FACTS.employerShare, 2),
    ropFee: formatPercent(ROP_FACTS.fee, 2),
    ropTenYears: formatPercent(ROP_FACTS.tenYearReturn, 2),
    ropAsOf: formatDate(ROP_FACTS.returnAsOf),
    popularAbroad: formatPercent(ROP_FACTS.popularAbroad, 2),
    popularLocal: formatPercent(ROP_FACTS.popularLocalPublic, 2),
    voluntaryFee: formatPercent(ROP_FACTS.voluntaryFee),
    voluntaryExempt: formatPercent(VOLUNTARY_FACTS.exemptShare, 0),
    voluntaryAge: formatNumber(VOLUNTARY_FACTS.withdrawalAge),
    voluntaryMonths: formatNumber(VOLUNTARY_FACTS.minimumMonths),
    ratePeak: rateText(EXCHANGE_FACTS.peak),
    ratePeakDate: formatDate(EXCHANGE_FACTS.peakDate),
    rateEnd2022: rateText(EXCHANGE_FACTS.end2022),
    rateStart2026: rateText(EXCHANGE_FACTS.start2026),
    rateStart2026Date: formatDate(EXCHANGE_FACTS.start2026Date),
    rateRecent: rateText(EXCHANGE_FACTS.recent),
    rateRecentDate: formatDate(EXCHANGE_FACTS.recentDate),
    rateFallFromPeak: formatPercent(
      1 - EXCHANGE_FACTS.recent / EXCHANGE_FACTS.peak,
    ),
    rate2018From: rateText(EXCHANGE_FACTS.start2018),
    rate2018To: rateText(EXCHANGE_FACTS.end2018),
    rate2018Rise: formatPercent(EXCHANGE_FACTS.rise2018, 0),
    creditInDollars: formatPercent(CREDIT_IN_DOLLARS, 0),
    lensFrom: formatYear(LENS_YEARS.from),
    lensTo: formatYear(LENS_YEARS.to),
    sharesRecent: formatPercent(recent, 0),
    sharesRecentInColones: formatPercent(
      colonReturn({
        dollarReturn: recent,
        buyRate: EXCHANGE_FACTS.end2022,
        sellRate: EXCHANGE_FACTS.start2026,
      }),
      0,
    ),
    reviewed: formatDate(COURSE_REVIEWED),
  }
}

export const contributionFacts = (): ContributionFacts => {
  const example = entryRecord(ENTRY_EXAMPLE.asset, ENTRY_EXAMPLE.parts)
  const emerging = entryRecord('em', ENTRY_EXAMPLE.parts)

  return {
    studyFrom: formatYear(ENTRY_FACTS.from),
    studyTo: formatYear(ENTRY_FACTS.to),
    windows: formatNumber(ENTRY_FACTS.windows),
    lumpWins: formatPercent(ENTRY_FACTS.lumpWins, 0),
    lumpWinsOverBills: formatPercent(ENTRY_FACTS.lumpWinsOverBills, 0),
    sixMonthsFrom: formatYear(ENTRY_FACTS.sixMonthsFrom),
    lumpWinsSixMonths: formatPercent(ENTRY_FACTS.lumpWinsSixMonthsUs),
    splitBeatsCash: formatPercent(ENTRY_FACTS.splitBeatsCash, 0),
    parts: formatNumber(ENTRY_EXAMPLE.parts),
    exampleWins: formatNumber(example.lumpWins),
    exampleStarts: formatNumber(example.starts),
    emergingWins: formatNumber(emerging.lumpWins),
    emergingStarts: formatNumber(emerging.starts),
  }
}

export const rebalanceFacts = (): RebalanceFacts => {
  const base = { target: MIX_EXAMPLE.shares, equity: MIX_EXAMPLE.equity }
  const first = driftRun({ ...base, start: DRIFT_STARTS.first })
  const later = driftRun({ ...base, start: DRIFT_STARTS.later })
  const money = (stats: MixStats) => usd(stats.growth * DRIFT_AMOUNT)

  return {
    amount: usd(DRIFT_AMOUNT),
    shares: wholePercent(MIX_EXAMPLE.shares),
    bonds: wholePercent(100 - MIX_EXAMPLE.shares),
    lastYear: formatYear(LAST_YEAR),
    first: formatYear(DRIFT_STARTS.first),
    firstWeight: formatPercent(first.finalWeight, 0),
    firstUntouched: money(first.untouched),
    firstRebalanced: money(first.rebalanced),
    firstUntouchedWorst: worstText(first.untouched),
    firstRebalancedWorst: worstText(first.rebalanced),
    later: formatYear(DRIFT_STARTS.later),
    laterLowWeight: formatPercent(later.lowWeight.value, 0),
    laterLowYear: formatYear(later.lowWeight.year),
    laterWeight: formatPercent(later.finalWeight, 0),
    laterUntouched: money(later.untouched),
    laterRebalanced: money(later.rebalanced),
    laterUntouchedWorst: worstText(later.untouched),
    laterRebalancedWorst: worstText(later.rebalanced),
  }
}

export const behaviourFacts = (): BehaviourFacts => ({
  funds: formatNumber(BEHAVIOUR_FACTS.funds),
  investorReturn: formatPercent(BEHAVIOUR_FACTS.investorReturn),
  fundReturn: formatPercent(BEHAVIOUR_FACTS.fundReturn),
  gapPoints: formatNumber(BEHAVIOUR_FACTS.gap * 100, 1),
  calmGapPoints: formatNumber(BEHAVIOUR_FACTS.calmGap * 100, 1),
  wildGapPoints: formatNumber(BEHAVIOUR_FACTS.wildGap * 100),
  bestDays: formatNumber(BEHAVIOUR_FACTS.bestDays),
  bestDaysNearWorst: formatNumber(BEHAVIOUR_FACTS.bestDaysNearWorst),
  nearDays: formatNumber(BEHAVIOUR_FACTS.nearDays),
  costAmount: usd(COST_PLAN.initial),
  costRate: formatPercent(COST_PLAN.rate, 0),
  costYears: formatNumber(COST_PLAN.years),
  crisisMonths: formatNumber(CRISIS_FACTS.monthsToRecover),
})
