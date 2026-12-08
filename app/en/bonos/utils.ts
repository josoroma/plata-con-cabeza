import {
  BCCR_RATES,
  BOND_2022,
  BOND_FUNDS,
  BONDS_2022,
  CDP_NET_BY_GROUP,
  CDP_RATES,
  COUPONS_PER_YEAR,
  CR_INFLATION,
  CREDIT_SPREADS,
  DOLLAR_FALL_2026,
  EMB_BB_SHARE,
  EXAMPLE_BOND,
  FACE_VALUE,
  FACTS_AS_OF,
  FAILURES_2024,
  FED_FUNDS,
  FGD_CAP,
  INVESTMENT_GRADE_FLOOR,
  LATEST_CURVE,
  PENSION_PUBLIC_SHARE,
  PRICE_STAT_TONES,
  RATE_TOLERANCE,
  RATINGS_AS_OF,
  REAL_YIELDS,
  SEESAW_ARM,
  SEESAW_FULL_GAP,
  SEESAW_LABEL_GAP,
  SEESAW_MAX_TILT,
  SEESAW_PIVOT_X,
  SEESAW_PIVOT_Y,
  SHOCK_BAR_YEARS,
  SHORT_BOND_YEARS,
  TIP_REAL_YIELD,
  TUDES_REAL_YIELD,
  WITHHOLDING_RATE,
} from '@/app/(es)/bonos/constants'
import type {
  AfterTaxInputs,
  AfterTaxView,
  BondTerms,
  CurveId,
  CurveShape,
  CurveView,
  InflationInputs,
  InflationView,
  InterestResult,
  PriceInputs,
  PriceLabView,
  PriceTone,
  RatedNotch,
  RatingDetail,
  RatingNotch,
  RatingRow,
  RatingTier,
  SeesawGeometry,
  ShockInputs,
  ShockMaturity,
  ShockMaturityOption,
  ShockView,
  StaticChart,
  TaxScenario,
  TaxScenarioOption,
  YieldCurve,
} from '@/app/(es)/bonos/types'
import {
  bondPrice,
  breakEvenAmount,
  changeTone,
  curveShape,
  curveSlope,
  durationEstimate,
  durationFundList,
  feasibleShift,
  interestAfterTax,
  modifiedDuration,
  parBond,
  priceTone,
  ratingOf,
  ratingsAt,
  repriceChange,
  stockFallYears,
  wireRoundTrip,
} from '@/app/(es)/bonos/utils'
import {
  CASHFLOW_SERIES,
  COUNT_WORDS,
  CURVE_POINTS,
  CURVE_SHAPE_LABELS,
  FUND_SERIES,
  GRADE_LABELS,
  RATING_TIERS,
  SHOCK_MATURITIES,
  STOCK_FALL_SERIES,
  TAX_SCENARIOS,
  YIELD_CURVES,
} from '@/app/en/bonos/constants'
import { CHART_COLORS } from '@/lib/charts/constants'
import { signFill } from '@/lib/charts/utils'
import { ANNUAL_RETURNS, RETURNS_LAST_YEAR } from '@/lib/data/constants'
import {
  formatColones,
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatPrice,
  formatSignedPercent,
} from '@/lib/format-en/utils'

// The English text of the lesson. Bond prices, durations and the after-tax
// maths come from the Spanish route's utils, so both editions show the same
// numbers.

/* ── formatting ── */

/** A rate published in percent (5.08) printed as "5.08%". */
const formatRate = (percent: number, digits = 2) =>
  formatPercent(percent / 100, digits)

/** Percentage points: "2.36 points". */
const formatPoints = (points: number, digits = 2) =>
  `${formatNumber(points, digits)} points`

/** Durations in years with one decimal by default: "7.8 years". */
const formatDuration = (years: number, digits = 1) =>
  `${formatNumber(years, digits)} years`

const formatSignedPoints = (points: number) =>
  `${points > 0 ? '+' : ''}${formatPoints(points)}`

/** Signed percent that prints float noise around zero as a plain zero. */
const signedChange = (value: number, digits = 1) =>
  formatSignedPercent(Math.abs(value) < 10 ** -(digits + 3) ? 0 : value, digits)

const countWord = (count: number) => COUNT_WORDS[count] ?? formatNumber(count)

const joinList = (items: string[]) =>
  items.length < 2
    ? items.join('')
    : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

const signColor = (value: number) =>
  value >= 0 ? CHART_COLORS.bull : CHART_COLORS.bear

/* ── bond helpers (the Spanish route keeps these private) ── */

/** The beam tilts with the gap between the market yield and the coupon. */
export const seesawGeometry = (inputs: PriceInputs): SeesawGeometry => {
  const gap = (inputs.marketYield - inputs.coupon) / SEESAW_FULL_GAP
  const tilt = Math.max(-1, Math.min(1, gap)) * SEESAW_MAX_TILT
  const dx = SEESAW_ARM * Math.cos(tilt)
  const dy = SEESAW_ARM * Math.sin(tilt)
  return {
    tone: priceTone(inputs),
    rateX: SEESAW_PIVOT_X - dx,
    rateY: SEESAW_PIVOT_Y - dy,
    priceX: SEESAW_PIVOT_X + dx,
    priceY: SEESAW_PIVOT_Y + dy,
    rateLabelY: SEESAW_PIVOT_Y - dy - SEESAW_LABEL_GAP,
    priceLabelY: SEESAW_PIVOT_Y + dy - SEESAW_LABEL_GAP,
    rateText: `Rate ${formatPercent(inputs.marketYield, 2)}`,
    priceText: `Price ${formatPrice(bondPrice(inputs))}`,
    pivotText: `Coupon ${formatPercent(inputs.coupon, 2)}`,
  }
}

const seesawLabel = (geometry: SeesawGeometry) => {
  const rate = geometry.rateText.toLowerCase()
  const price = geometry.priceText.toLowerCase()
  if (geometry.tone === 'par')
    return `Level seesaw: ${rate} and ${price}, equal to face value.`
  const rateSide = geometry.tone === 'descuento' ? 'high' : 'low'
  const priceSide = geometry.tone === 'descuento' ? 'low' : 'high'
  return `Tilted seesaw: the ${rate} sits ${rateSide} and the ${price} sits ${priceSide}.`
}

const priceReading = (inputs: PriceInputs, price: number, tone: PriceTone) => {
  const coupon = formatPercent(inputs.coupon, 2)
  const marketYield = formatPercent(inputs.marketYield, 2)
  const gap = formatPrice(Math.abs(price - FACE_VALUE))
  const promise = `if you hold it to the end and the issuer pays, you get ${marketYield} a year.`
  if (tone === 'par')
    return `The coupon and the market rate match at ${marketYield}, so the bond is worth 100: the same as the issuer repays at maturity.`
  if (tone === 'descuento')
    return `The bond pays ${coupon} and the market asks ${marketYield}, so nobody buys it at 100. At ${formatPrice(price)}, a buyer collects the coupons and also gains ${gap} at maturity: ${promise}`
  return `The bond pays ${coupon} and the market asks only ${marketYield}, so buyers pay more than 100. At ${formatPrice(price)}, the premium of ${gap} is lost between now and maturity, when the issuer repays 100: ${promise}`
}

export const priceLabView = (inputs: PriceInputs): PriceLabView => {
  const price = bondPrice(inputs)
  const geometry = seesawGeometry(inputs)
  return {
    geometry,
    label: seesawLabel(geometry),
    stats: [
      {
        id: 'precio',
        label: 'Price per 100',
        value: formatPrice(price),
        tone: PRICE_STAT_TONES[geometry.tone],
      },
      {
        id: 'frente',
        label: 'Against face value',
        value: signedChange(price / FACE_VALUE - 1),
      },
      {
        id: 'alza',
        label: 'If the rate rises 1 more point',
        value: signedChange(repriceChange(inputs, 0.01)),
      },
      {
        id: 'duracion',
        label: 'Modified duration',
        value: formatDuration(modifiedDuration(inputs)),
      },
    ],
    reading: priceReading(inputs, price, geometry.tone),
  }
}

/* ── duration shock ── */

export const findMaturity = (id: ShockMaturity) =>
  SHOCK_MATURITIES.find((option) => option.value === id) ?? SHOCK_MATURITIES[0]

const shockReading = (
  inputs: ShockInputs,
  maturity: ShockMaturityOption,
  bond: BondTerms,
) => {
  const shift = feasibleShift(bond, inputs.shift / 100)
  if (Math.abs(shift) < RATE_TOLERANCE)
    return 'With the rate unchanged, no price changes. Move the rate change up or down.'
  const rises = shift > 0
  const change = repriceChange(bond, shift)
  const short = repriceChange(parBond(inputs.rate, SHORT_BOND_YEARS), shift)
  const estimate = durationEstimate(bond, shift)
  const lead = `If the rate ${rises ? 'rises' : 'falls'} ${formatPoints(Math.abs(shift) * 100)} at once, the ${maturity.years}-year bond ${rises ? 'loses' : 'gains'} ${formatPercent(Math.abs(change))} of its price, and the ${SHORT_BOND_YEARS}-year bond ${formatPercent(Math.abs(short))}.`
  const rule = `The duration rule predicted ${formatPercent(Math.abs(estimate))}: ${rises ? 'it overstates the losses a little' : 'it falls short on the gains'}.`
  const floor =
    shift > inputs.shift / 100 + RATE_TOLERANCE
      ? ' In this lab the rate does not go below 0%.'
      : ''
  return `${lead} ${rule}${floor}`
}

export const shockView = (
  inputs: ShockInputs,
  maturity: ShockMaturityOption,
): ShockView => {
  const shift = inputs.shift / 100
  const bond = parBond(inputs.rate, maturity.years)
  const change = repriceChange(bond, shift)
  const short = repriceChange(parBond(inputs.rate, SHORT_BOND_YEARS), shift)
  const bars = SHOCK_BAR_YEARS.map((years) => {
    const value = repriceChange(parBond(inputs.rate, years), shift)
    return {
      maturity: String(years),
      change: value,
      fill: years === maturity.years ? CHART_COLORS.signal : signColor(value),
    }
  })
  return {
    bars,
    label: `Price change of bonds bought at par at ${formatPercent(inputs.rate, 2)}, by the years they have left: ${bars.map((bar) => `${bar.maturity} ${bar.maturity === '1' ? 'year' : 'years'}, ${signedChange(bar.change)}`).join('; ')}.`,
    stats: [
      {
        id: 'tasa',
        label: 'New rate',
        value: formatPercent(inputs.rate + feasibleShift(bond, shift), 2),
      },
      {
        id: 'elegido',
        label: `${maturity.years}-year price`,
        value: signedChange(change),
        tone: changeTone(change),
      },
      {
        id: 'regla',
        label: 'What duration estimates',
        value: signedChange(durationEstimate(bond, shift)),
      },
      {
        id: 'corto',
        label: `${SHORT_BOND_YEARS}-year price`,
        value: signedChange(short),
        tone: changeTone(short),
      },
    ],
    reading: shockReading(inputs, maturity, bond),
  }
}

/* ── yield curve explorer ── */

export const findCurve = (id: CurveId) =>
  YIELD_CURVES.find((curve) => curve.value === id) ??
  YIELD_CURVES[YIELD_CURVES.length - 1]

/** The newest reading; the real yields and fund figures share its date. */
const latestCurve = () => findCurve(LATEST_CURVE)

const shapeSentence = (curve: YieldCurve, shape: CurveShape) => {
  const date = formatDate(curve.date)
  const bill = formatRate(curve.yields.m3)
  const bond = formatRate(curve.yields.y10)
  const gap = formatPoints(Math.abs(curveSlope(curve)))
  if (shape === 'normal')
    return `As of ${date}, the curve was normal: the 10-year bond yielded ${bond}, ${gap} more than the 3-month bill (${bill}).`
  if (shape === 'invertida')
    return `As of ${date}, the curve was inverted: the 3-month bill yielded ${bill}, ${gap} more than the 10-year bond (${bond}).`
  return `As of ${date}, the curve was almost flat: the 3-month bill yielded ${bill} and the 10-year bond ${bond}, a gap of just ${gap}.`
}

export const curveView = (curve: YieldCurve): CurveView => {
  const shape = curveShape(curve)
  return {
    data: CURVE_POINTS.map((point) => ({
      maturity: point.label,
      yield: curve.yields[point.key] / 100,
    })),
    reference: curve.fedHigh / 100,
    label: `US Treasury yield curve as of ${formatDate(curve.date)}: ${CURVE_POINTS.map((point) => `${point.label}, ${formatRate(curve.yields[point.key])}`).join('; ')}. The dotted line marks ${formatRate(curve.fedHigh)}, the top of the Federal Reserve’s range.`,
    stats: [
      {
        id: 'forma',
        label: 'Shape of the curve',
        value: CURVE_SHAPE_LABELS[shape],
        tone: shape === 'invertida' ? 'bad' : 'default',
      },
      {
        id: 'pendiente',
        label: '10 years minus 3 months',
        value: formatSignedPoints(curveSlope(curve)),
      },
      {
        id: 'diez',
        label: '10-year bond',
        value: formatRate(curve.yields.y10),
      },
      {
        id: 'fed',
        label: 'Federal Reserve range',
        value: `${formatRate(curve.fedLow)} to ${formatRate(curve.fedHigh)}`,
      },
    ],
    reading: `${shapeSentence(curve, shape)} ${curve.note}`,
  }
}

/* ── ratings ladder ── */

const ladder = (): RatedNotch[] =>
  RATING_TIERS.flatMap((tier) =>
    tier.notches.map((notch) => ({ ...notch, tier })),
  )

const chipLabel = (notch: RatingNotch, agencies: string[]) => {
  const moodys = notch.moodys
    ? `, ${notch.moodys} on Moody’s scale`
    : ', no symbol on Moody’s scale'
  const country =
    agencies.length > 0
      ? `. Costa Rica, according to ${joinList(agencies)}`
      : ''
  return `${notch.sp}${moodys}${country}`
}

export const ratingRows = (
  activeId: string,
  onSelect: (id: string) => void,
): RatingRow[] =>
  RATING_TIERS.map((tier) => ({
    id: tier.id,
    name: tier.name,
    isBoundary: tier.notches.some(
      (notch) => notch.id === INVESTMENT_GRADE_FLOOR,
    ),
    chips: tier.notches.map((notch) => {
      const agencies = ratingsAt(notch.id).map((rating) => rating.agency)
      return {
        id: notch.id,
        label: notch.sp,
        secondary: notch.moodys ?? '',
        marker: agencies.length > 0,
        ariaLabel: chipLabel(notch, agencies),
        isActive: notch.id === activeId,
        onSelect: () => onSelect(notch.id),
      }
    }),
  }))

const notchSteps = (count: number) =>
  count === 1 ? 'one notch' : `${countWord(count)} notches`

const distanceSentence = (notch: RatedNotch, steps: number) => {
  if (notch.tier.grade === 'impago')
    return `${notch.sp} is default: the issuer has already stopped paying what it owed.`
  if (steps > 0)
    return `${notch.sp} is ${notchSteps(steps)} below investment grade.`
  if (steps === 0) return `${notch.sp} is the lowest notch of investment grade.`
  return `${notch.sp} is ${notchSteps(-steps)} above the lowest notch of investment grade.`
}

const historySentence = (tier: RatingTier) => {
  if (tier.defaultRate === null) return ''
  if (tier.defaultRate === 0)
    return `Between 1981 and 2008, no company rated ${tier.bucket} by S&P defaulted in the following year.`
  return `Between 1981 and 2008, on average ${formatRate(tier.defaultRate)} of companies rated ${tier.bucket} by S&P defaulted in the following year.`
}

const countrySentence = (notchId: string) => {
  const ratings = ratingsAt(notchId)
  if (ratings.length === 0) return ''
  const list = joinList(
    ratings.map(
      (rating) =>
        `${rating.agency} (${rating.symbol}, since ${formatDate(rating.since)})`,
    ),
  )
  return `As of ${formatDate(RATINGS_AS_OF)}, ${list} placed Costa Rica here.`
}

export const ratingDetail = (activeId: string): RatingDetail => {
  const notches = ladder()
  const index = Math.max(
    0,
    notches.findIndex((notch) => notch.id === activeId),
  )
  const floor = notches.findIndex(
    (notch) => notch.id === INVESTMENT_GRADE_FLOOR,
  )
  const notch = notches[index]
  const { grade, defaultRate, bucket } = notch.tier
  return {
    stats: [
      { id: 'sp', label: 'S&P and Fitch', value: notch.sp },
      { id: 'moodys', label: 'Moody’s', value: notch.moodys ?? 'No symbol' },
      {
        id: 'categoria',
        label: 'Category',
        value: GRADE_LABELS[grade],
        tone: grade === 'inversion' ? 'good' : 'bad',
      },
      {
        id: 'impago',
        label: `Default within a year, ${bucket}`,
        value:
          defaultRate === null ? 'Already happened' : formatRate(defaultRate),
      },
    ],
    reading: [
      distanceSentence(notch, index - floor),
      historySentence(notch.tier),
      countrySentence(notch.id),
    ]
      .filter(Boolean)
      .join(' '),
  }
}

/* ── inflation face-off ── */

export const inflationView = ({
  inflation,
}: InflationInputs): InflationView => {
  const nominal = REAL_YIELDS.nominal / 100
  const real = REAL_YIELDS.tips / 100
  const indexed = real + inflation
  const gap = indexed - nominal
  const breakeven = formatRate(REAL_YIELDS.breakeven)
  const assumed = formatPercent(inflation, 2)
  const lead =
    Math.abs(gap) < 0.0005
      ? `With average inflation of ${assumed}, both bonds yield almost the same.`
      : `If US inflation averaged ${assumed} a year, ${gap > 0 ? 'the TIPS' : 'the ordinary bond'} would yield ${formatPoints(Math.abs(gap) * 100)} more than ${gap > 0 ? 'the ordinary bond' : 'the TIPS'}.`
  return {
    stats: [
      {
        id: 'corriente',
        label: 'Ordinary 10-year bond',
        value: formatPercent(nominal, 2),
        hint: 'Fixed, whatever happens',
      },
      {
        id: 'tips',
        label: '10-year TIPS',
        value: formatPercent(indexed, 2),
        hint: `${formatPercent(real, 2)} plus inflation`,
      },
      {
        id: 'real',
        label: 'Ordinary bond, after inflation',
        value: signedChange(nominal - inflation, 2),
      },
      {
        id: 'diferencia',
        label: 'TIPS minus ordinary bond',
        value: formatSignedPoints(gap * 100),
      },
    ],
    reading: `${lead} The dividing line is ${breakeven}, the breakeven inflation on ${formatDate(latestCurve().date)}: above it the TIPS comes out ahead, and below it the ordinary bond.`,
  }
}

/* ── CDP versus Treasury after tax ── */

export const findScenario = (id: TaxScenario): TaxScenarioOption =>
  TAX_SCENARIOS.find((option) => option.value === id) ?? TAX_SCENARIOS[0]

const monthsText = (months: number) =>
  months === 1 ? '1 month' : `${formatNumber(months)} months`

const netText = (net: number) =>
  net >= 0 ? formatDollars(net, 2) : `a loss of ${formatDollars(-net, 2)}`

const afterTaxReading = (
  inputs: AfterTaxInputs,
  cdp: InterestResult,
  bill: InterestResult,
  breakEven: number | null,
) => {
  const lead = `With ${formatDollars(inputs.amount)} for ${monthsText(inputs.months)}, the CDP leaves you ${netText(cdp.net)} and the Treasury bill ${netText(bill.net)}.`
  if (breakEven === null)
    return `${lead} At these rates and taxes, the bill does not leave more than the CDP at any amount.`
  if (breakEven <= 0)
    return `${lead} With no costs to invest abroad, the bill leaves more at any amount.`
  if (inputs.amount < breakEven)
    return `${lead} The ${formatDollars(inputs.costs)} in transfers and fees outweighs the difference in rates: at this term, the bill starts to leave more from about ${formatDollars(breakEven)}.`
  return `${lead} At this term, the difference in rates covers the ${formatDollars(inputs.costs)} in transfers and fees from about ${formatDollars(breakEven)}.`
}

export const afterTaxView = (
  inputs: AfterTaxInputs,
  scenario: TaxScenarioOption,
): AfterTaxView => {
  const cdp = interestAfterTax({
    amount: inputs.amount,
    rate: inputs.cdpRate,
    months: inputs.months,
    tax: inputs.withholding,
    costs: 0,
  })
  const bill = interestAfterTax({
    amount: inputs.amount,
    rate: inputs.treasuryRate,
    months: inputs.months,
    tax: scenario.foreignTax,
    costs: inputs.costs,
  })
  const breakEven = breakEvenAmount(inputs, scenario.foreignTax)
  const difference = bill.net - cdp.net
  return {
    bars: [
      { option: 'Dollar CDP', gross: cdp.gross, net: cdp.net },
      { option: 'Treasury bill', gross: bill.gross, net: bill.net },
    ],
    label: `Interest on ${formatDollars(inputs.amount)} for ${monthsText(inputs.months)}. CDP: ${formatDollars(cdp.gross, 2)} before tax; you keep ${netText(cdp.net)}. Treasury bill: ${formatDollars(bill.gross, 2)} before taxes and costs; you keep ${netText(bill.net)}.`,
    stats: [
      {
        id: 'cdp',
        label: 'CDP: you keep',
        value: formatDollars(cdp.net, 2),
      },
      {
        id: 'letra',
        label: 'Bill: you keep',
        value: formatDollars(bill.net, 2),
        tone: bill.net < 0 ? 'bad' : 'default',
      },
      {
        id: 'diferencia',
        label: 'Bill minus CDP',
        value: `${difference > 0 ? '+' : ''}${formatDollars(difference, 2)}`,
      },
      {
        id: 'equilibrio',
        label: 'The bill leaves more from',
        value:
          breakEven === null
            ? 'No amount'
            : breakEven <= 0
              ? 'Any amount'
              : formatDollars(breakEven),
      },
    ],
    reading: afterTaxReading(inputs, cdp, bill, breakEven),
  }
}

/* ── charts drawn on the server ── */

export const cashflowChart = (): StaticChart => {
  const periods = EXAMPLE_BOND.years * COUPONS_PER_YEAR
  const payment = (EXAMPLE_BOND.face * EXAMPLE_BOND.coupon) / COUPONS_PER_YEAR
  return {
    data: Array.from({ length: periods }, (_, index) => {
      const time = (index + 1) / COUPONS_PER_YEAR
      return {
        payment: formatNumber(time, Number.isInteger(time) ? 0 : 1),
        coupon: payment,
        principal: index === periods - 1 ? EXAMPLE_BOND.face : 0,
      }
    }),
    series: CASHFLOW_SERIES,
    label: `Payments of a made-up ${formatDollars(EXAMPLE_BOND.face)} bond with a ${formatPercent(EXAMPLE_BOND.coupon, 0)} coupon over ${EXAMPLE_BOND.years} years: ${formatDollars(payment)} every six months and ${formatDollars(EXAMPLE_BOND.face)} on the last day.`,
  }
}

export const fundChart = (): StaticChart => {
  const funds = durationFundList()
  return {
    data: signFill(
      funds.map((fund) => ({
        fund: fund.ticker,
        ytd: fund.yearToDate / 100,
      })),
      'ytd',
    ),
    series: FUND_SERIES,
    label: `Return in 2026, through December 3, of five bond funds ordered from shortest to longest duration: ${funds.map((fund) => `${fund.ticker}, ${signedChange(fund.yearToDate / 100, 2)} with a duration of ${formatDuration(fund.duration, 2)}`).join('; ')}.`,
  }
}

export const stockFallChart = (): StaticChart => {
  const years = stockFallYears()
  return {
    data: years.map((row) => ({
      year: String(row.year),
      sp500: row.sp500 / 100,
      usAgg: row.usAgg / 100,
    })),
    series: STOCK_FALL_SERIES,
    label: `Return of the S&P 500 and of US bonds in the years the S&P 500 fell: ${years.map((row) => `${row.year}, ${signedChange(row.sp500 / 100, 2)} and ${signedChange(row.usAgg / 100, 2)}`).join('; ')}.`,
  }
}

/* ── figures quoted in the prose ── */

export const bondFacts = () => {
  const payment = (EXAMPLE_BOND.face * EXAMPLE_BOND.coupon) / COUPONS_PER_YEAR
  const periods = EXAMPLE_BOND.years * COUPONS_PER_YEAR
  return {
    face: formatDollars(EXAMPLE_BOND.face),
    coupon: formatPercent(EXAMPLE_BOND.coupon, 0),
    years: formatNumber(EXAMPLE_BOND.years),
    payment: formatDollars(payment),
    interest: formatDollars(payment * periods),
    total: formatDollars(payment * periods + EXAMPLE_BOND.face),
    cdpColones: formatRate(CDP_RATES.colones12, 1),
    cdpDollars: formatRate(CDP_RATES.dollars12, 1),
    pensionPublic: formatRate(PENSION_PUBLIC_SHARE, 1),
  }
}

export const durationFacts = () => {
  const price2022 = bondPrice(BOND_2022)
  const funds = durationFundList()
  return {
    modHigh: formatDuration(modifiedDuration(parBond(0.05, 10))),
    modLow: formatDuration(modifiedDuration(parBond(0.015, 10))),
    tenYearStart: formatRate(BONDS_2022.tenYearStart),
    tenYearEnd: formatRate(BONDS_2022.tenYearEnd),
    twoYearStart: formatRate(BONDS_2022.twoYearStart),
    twoYearEnd: formatRate(BONDS_2022.twoYearEnd),
    tenYearLoss: formatRate(Math.abs(BONDS_2022.tenYearReturn)),
    aggregateLoss: formatRate(Math.abs(BONDS_2022.aggregateReturn)),
    aggregate1994: formatRate(Math.abs(BONDS_2022.aggregate1994)),
    fundFall: formatRate(Math.abs(BONDS_2022.fundFall)),
    coupon2022: formatPercent(BOND_2022.coupon, 1),
    yearsLeft2022: `${formatNumber(BOND_2022.years)}-year`,
    price2022: formatPrice(price2022),
    priceLoss2022: formatPercent(1 - price2022 / FACE_VALUE),
    tenYearEnd2025: formatRate(BONDS_2022.tenYearEnd2025),
    tenYearLatest: formatRate(BONDS_2022.tenYearLatest),
    rise2026: formatPoints(
      BONDS_2022.tenYearLatest - BONDS_2022.tenYearEnd2025,
    ),
    durations: funds
      .map((fund) => `${fund.ticker}, ${formatDuration(fund.duration, 2)}`)
      .join('; '),
    longFund: BOND_FUNDS.TLT.ticker,
    longDuration: formatDuration(BOND_FUNDS.TLT.duration, 2),
    longRule: formatPercent(BOND_FUNDS.TLT.duration / 100, 0),
  }
}

export const curveFacts = () => {
  const latest = latestCurve()
  return {
    fedLow: formatRate(FED_FUNDS.low),
    fedHigh: formatRate(FED_FUNDS.high),
    fedSince: formatDate(FED_FUNDS.since),
    peakLow: formatRate(FED_FUNDS.peakLow),
    peakHigh: formatRate(FED_FUNDS.peakHigh),
    troughLow: formatRate(FED_FUNDS.troughLow),
    troughHigh: formatRate(FED_FUNDS.troughHigh),
    latestDate: formatDate(latest.date),
    bill: formatRate(latest.yields.m3),
    tenYear: formatRate(latest.yields.y10),
    tpm: formatRate(BCCR_RATES.tpm),
    tpmBefore: formatRate(BCCR_RATES.tpmBefore),
    tpmStart2021: formatRate(BCCR_RATES.tpmStart2021),
    tpmPeak: formatRate(BCCR_RATES.tpmPeak),
    tbp: formatRate(BCCR_RATES.tbp),
    target: formatRate(BCCR_RATES.inflationTarget, 0),
    crInflation: formatRate(CR_INFLATION),
  }
}

export const creditFacts = () => {
  const fitch = ratingOf('Fitch')
  const sp = ratingOf('S&P')
  const moodys = ratingOf('Moody’s')
  return {
    igSpread: formatPoints(CREDIT_SPREADS.investmentGrade),
    hySpread: formatPoints(CREDIT_SPREADS.highYield),
    hyApril2025: formatPoints(CREDIT_SPREADS.highYieldApril2025),
    embYield: formatRate(BOND_FUNDS.EMB.yieldToMaturity),
    embDuration: formatDuration(BOND_FUNDS.EMB.duration, 2),
    embBB: formatRate(EMB_BB_SHARE),
    iefYield: formatRate(BOND_FUNDS.IEF.yieldToMaturity),
    iefDuration: formatDuration(BOND_FUNDS.IEF.duration, 2),
    fitch: fitch?.symbol ?? '',
    fitchSince: fitch ? formatDate(fitch.since) : '',
    sp: sp?.symbol ?? '',
    spSince: sp ? formatDate(sp.since) : '',
    moodys: moodys?.symbol ?? '',
    moodysSince: moodys ? formatDate(moodys.since) : '',
    coopRate: formatRate(CDP_NET_BY_GROUP.cooperatives),
    bankRate: formatRate(CDP_NET_BY_GROUP.banks),
    fgdCap: formatColones(FGD_CAP),
    coopeCovered: formatRate(FAILURES_2024.coopeFullyCovered, 0),
    coopeRecovered: formatRate(FAILURES_2024.coopeExcessRecovered),
    desyfinPaid: formatRate(FAILURES_2024.desyfinFirstPayment),
  }
}

export const inflationFacts = () => {
  const fallYears = stockFallYears()
  const bondsUp = fallYears.filter((row) => row.usAgg > 0)
  const flattest = bondsUp.reduce((low, row) =>
    row.usAgg < low.usAgg ? row : low,
  )
  const last = fallYears[fallYears.length - 1]
  return {
    firstYear: String(ANNUAL_RETURNS[0].year),
    lastYear: String(RETURNS_LAST_YEAR),
    fallCount: countWord(fallYears.length),
    upCount: countWord(bondsUp.length),
    flattestYear: String(flattest.year),
    flattestReturn: formatRate(flattest.usAgg),
    exceptionYear: String(last.year),
    exceptionCpi: formatRate(last.cpi),
    tips: formatRate(REAL_YIELDS.tips),
    breakeven: formatRate(REAL_YIELDS.breakeven),
    nominal: formatRate(REAL_YIELDS.nominal),
    tipsEnd2021: formatSignedPercent(REAL_YIELDS.tipsEnd2021 / 100, 2),
    tipsEnd2022: formatRate(REAL_YIELDS.tipsEnd2022),
    date: formatDate(latestCurve().date),
    tipReal: formatRate(TIP_REAL_YIELD),
    tipDuration: formatDuration(BOND_FUNDS.TIP.duration, 2),
    tipLoss: formatRate(Math.abs(BOND_FUNDS.TIP.yearToDate)),
    tudes: formatRate(TUDES_REAL_YIELD),
    crInflation: formatRate(CR_INFLATION),
  }
}

export const menuFacts = () => ({
  asOf: formatDate(FACTS_AS_OF),
  withholding: formatPercent(WITHHOLDING_RATE, 0),
  cdpDollars: formatRate(CDP_RATES.dollars12, 1),
  cdpDollarsNet: formatPercent(
    (CDP_RATES.dollars12 / 100) * (1 - WITHHOLDING_RATE),
    1,
  ),
  cdpShort: formatRate(CDP_RATES.dollars3, 1),
  bill: formatRate(latestCurve().yields.m3),
  billDate: formatDate(latestCurve().date),
  dollarFall: formatRate(DOLLAR_FALL_2026, 1),
  wireAmount: formatDollars(10_000),
  wireCost: formatDollars(wireRoundTrip(10_000)),
})
