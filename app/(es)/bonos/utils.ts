import {
  BCCR_RATES,
  BOND_2022,
  BOND_FUNDS,
  BONDS_2022,
  CASHFLOW_SERIES,
  CDP_NET_BY_GROUP,
  CDP_RATES,
  COSTA_RICA_RATINGS,
  COUNT_WORDS,
  COUPONS_PER_YEAR,
  CR_INFLATION,
  CREDIT_SPREADS,
  CURVE_FLAT_BAND,
  CURVE_POINTS,
  CURVE_SHAPE_LABELS,
  DOLLAR_FALL_2026,
  DURATION_FUNDS,
  EMB_BB_SHARE,
  EXAMPLE_BOND,
  FACE_VALUE,
  FACTS_AS_OF,
  FAILURES_2024,
  FED_FUNDS,
  FGD_CAP,
  FUND_SERIES,
  GRADE_LABELS,
  INVESTMENT_GRADE_FLOOR,
  LATEST_CURVE,
  PENSION_PUBLIC_SHARE,
  PRICE_STAT_TONES,
  RATE_TOLERANCE,
  RATING_TIERS,
  RATINGS_AS_OF,
  REAL_YIELDS,
  SEESAW_ARM,
  SEESAW_FULL_GAP,
  SEESAW_LABEL_GAP,
  SEESAW_MAX_TILT,
  SEESAW_PIVOT_X,
  SEESAW_PIVOT_Y,
  SHOCK_BAR_YEARS,
  SHOCK_MATURITIES,
  SHORT_BOND_YEARS,
  STOCK_FALL_SERIES,
  TAX_SCENARIOS,
  TIP_REAL_YIELD,
  TUDES_REAL_YIELD,
  WIRE_TARIFF,
  WITHHOLDING_RATE,
  YIELD_CURVES,
} from '@/app/(es)/bonos/constants'
import type {
  AfterTaxInputs,
  AfterTaxView,
  BondCashflow,
  BondTerms,
  CurveId,
  CurveShape,
  CurveView,
  InflationInputs,
  InflationView,
  InterestInputs,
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
import { CHART_COLORS } from '@/lib/charts/constants'
import { signFill } from '@/lib/charts/utils'
import type { StatTone } from '@/lib/controls/types'
import { ANNUAL_RETURNS, RETURNS_LAST_YEAR } from '@/lib/data/constants'
import {
  formatColones,
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatPrice,
  formatSignedPercent,
} from '@/lib/format/utils'

/* ── formatting ── */

/**
 * Engines disagree on the es-CR name of the ninth month. Pin the Costa Rican
 * spelling so the server and the browser print the same text.
 */
export const crDate = (iso: string) =>
  formatDate(iso).replace('septiembre', 'setiembre')

/** A rate published in percent (5.08) printed as "5,08%". */
export const formatRate = (percent: number, digits = 2) =>
  formatPercent(percent / 100, digits)

/** Percentage points: "2,36 puntos". */
export const formatPoints = (points: number, digits = 2) =>
  `${formatNumber(points, digits)} puntos`

/** Durations in years with one decimal by default: "7,8 años". */
export const formatDuration = (years: number, digits = 1) =>
  `${formatNumber(years, digits)} años`

const formatSignedPoints = (points: number) =>
  `${points > 0 ? '+' : ''}${formatPoints(points)}`

/** Signed percent that prints float noise around zero as a plain zero. */
const signedChange = (value: number, digits = 1) =>
  formatSignedPercent(Math.abs(value) < 10 ** -(digits + 3) ? 0 : value, digits)

/** Dollar amounts in prose carry the US prefix: "US$1 000". */
const usd = (value: number, digits = 0) => `US${formatDollars(value, digits)}`

const countWord = (count: number) => COUNT_WORDS[count] ?? formatNumber(count)

const joinList = (items: string[]) =>
  items.length < 2
    ? items.join('')
    : `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`

export const changeTone = (change: number): StatTone => {
  if (change < -RATE_TOLERANCE) return 'bad'
  return change > RATE_TOLERANCE ? 'good' : 'default'
}

const signColor = (value: number) =>
  value >= 0 ? CHART_COLORS.bull : CHART_COLORS.bear

/* ── bond maths (two coupons a year, prices per 100 of face value) ── */

const cashflows = ({ coupon, years }: BondTerms): BondCashflow[] => {
  const periods = Math.max(1, Math.round(years * COUPONS_PER_YEAR))
  const payment = (FACE_VALUE * coupon) / COUPONS_PER_YEAR
  return Array.from({ length: periods }, (_, index) => ({
    time: (index + 1) / COUPONS_PER_YEAR,
    amount: payment + (index === periods - 1 ? FACE_VALUE : 0),
  }))
}

const discount = (marketYield: number, time: number) =>
  (1 + marketYield / COUPONS_PER_YEAR) ** (-time * COUPONS_PER_YEAR)

/** Price per 100 of face value: every payment left, discounted at the yield. */
export const bondPrice = (terms: BondTerms) =>
  cashflows(terms).reduce(
    (sum, flow) => sum + flow.amount * discount(terms.marketYield, flow.time),
    0,
  )

/** Value-weighted average wait, in years, until the payments arrive. */
export const macaulayDuration = (terms: BondTerms) => {
  const weighted = cashflows(terms).reduce(
    (sum, flow) =>
      sum + flow.time * flow.amount * discount(terms.marketYield, flow.time),
    0,
  )
  return weighted / bondPrice(terms)
}

/** Share of the price lost per unit rise in the yield, for small moves. */
export const modifiedDuration = (terms: BondTerms) =>
  macaulayDuration(terms) / (1 + terms.marketYield / COUPONS_PER_YEAR)

/** The part of a yield move that can happen: yields stop at zero. */
export const feasibleShift = (terms: BondTerms, shift: number) =>
  Math.max(shift, -terms.marketYield)

/** Exact change in price, as a fraction, when the yield moves by `shift`. */
export const repriceChange = (terms: BondTerms, shift: number) =>
  bondPrice({
    ...terms,
    marketYield: terms.marketYield + feasibleShift(terms, shift),
  }) /
    bondPrice(terms) -
  1

/** The duration rule of thumb for the same move. */
export const durationEstimate = (terms: BondTerms, shift: number) =>
  -modifiedDuration(terms) * feasibleShift(terms, shift)

/** A bond bought at par: its coupon equals the yield of the day. */
export const parBond = (rate: number, years: number): BondTerms => ({
  coupon: rate,
  years,
  marketYield: rate,
})

/* ── price and yield lab ── */

export const priceTone = ({ coupon, marketYield }: PriceInputs): PriceTone => {
  if (Math.abs(coupon - marketYield) < RATE_TOLERANCE) return 'par'
  return coupon < marketYield ? 'descuento' : 'prima'
}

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
    rateText: `Tasa ${formatPercent(inputs.marketYield, 2)}`,
    priceText: `Precio ${formatPrice(bondPrice(inputs))}`,
    pivotText: `Cupón ${formatPercent(inputs.coupon, 2)}`,
  }
}

const seesawLabel = (geometry: SeesawGeometry) => {
  const rate = geometry.rateText.toLowerCase()
  const price = geometry.priceText.toLowerCase()
  if (geometry.tone === 'par')
    return `Balancín nivelado: ${rate} y ${price}, igual al valor facial.`
  const rateSide = geometry.tone === 'descuento' ? 'arriba' : 'abajo'
  const priceSide = geometry.tone === 'descuento' ? 'abajo' : 'arriba'
  return `Balancín inclinado: la ${rate} queda ${rateSide} y el ${price} queda ${priceSide}.`
}

const priceReading = (inputs: PriceInputs, price: number, tone: PriceTone) => {
  const coupon = formatPercent(inputs.coupon, 2)
  const marketYield = formatPercent(inputs.marketYield, 2)
  const gap = formatPrice(Math.abs(price - FACE_VALUE))
  const promise = `si lo conserva hasta el final y el emisor paga, obtiene ${marketYield} al año.`
  if (tone === 'par')
    return `El cupón y la tasa del mercado coinciden en ${marketYield}, así que el bono vale 100: lo mismo que el emisor devuelve al vencimiento.`
  if (tone === 'descuento')
    return `El bono paga ${coupon} y el mercado pide ${marketYield}, así que nadie lo compra a 100. A ${formatPrice(price)}, quien lo compre cobra los cupones y además gana ${gap} al vencimiento: ${promise}`
  return `El bono paga ${coupon} y el mercado pide solo ${marketYield}, así que los compradores pagan más de 100. A ${formatPrice(price)}, la prima de ${gap} se pierde de aquí al vencimiento, cuando el emisor devuelve 100: ${promise}`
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
        label: 'Precio por cada 100',
        value: formatPrice(price),
        tone: PRICE_STAT_TONES[geometry.tone],
      },
      {
        id: 'frente',
        label: 'Frente al valor facial',
        value: signedChange(price / FACE_VALUE - 1),
      },
      {
        id: 'alza',
        label: 'Si la tasa sube 1 punto más',
        value: signedChange(repriceChange(inputs, 0.01)),
      },
      {
        id: 'duracion',
        label: 'Duración modificada',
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
    return 'Con la tasa quieta, ningún precio cambia. Mueva el cambio de tasa hacia arriba o hacia abajo.'
  const rises = shift > 0
  const change = repriceChange(bond, shift)
  const short = repriceChange(parBond(inputs.rate, SHORT_BOND_YEARS), shift)
  const estimate = durationEstimate(bond, shift)
  const lead = `Si la tasa ${rises ? 'sube' : 'baja'} ${formatPoints(Math.abs(shift) * 100)} de golpe, el bono a ${maturity.label} ${rises ? 'pierde' : 'gana'} ${formatPercent(Math.abs(change))} de su precio, y el de ${SHORT_BOND_YEARS} años, ${formatPercent(Math.abs(short))}.`
  const rule = `La regla de la duración anticipaba ${formatPercent(Math.abs(estimate))}: ${rises ? 'exagera un poco las pérdidas' : 'se queda corta con las ganancias'}.`
  const floor =
    shift > inputs.shift / 100 + RATE_TOLERANCE
      ? ' En este laboratorio la tasa no baja de 0%.'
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
    label: `Cambio de precio de bonos comprados a la par a ${formatPercent(inputs.rate, 2)}, según los años que les faltan: ${bars.map((bar) => `${bar.maturity} ${bar.maturity === '1' ? 'año' : 'años'}, ${signedChange(bar.change)}`).join('; ')}.`,
    stats: [
      {
        id: 'tasa',
        label: 'Tasa nueva',
        value: formatPercent(inputs.rate + feasibleShift(bond, shift), 2),
      },
      {
        id: 'elegido',
        label: `Precio a ${maturity.label}`,
        value: signedChange(change),
        tone: changeTone(change),
      },
      {
        id: 'regla',
        label: 'Lo que estima la duración',
        value: signedChange(durationEstimate(bond, shift)),
      },
      {
        id: 'corto',
        label: `Precio a ${SHORT_BOND_YEARS} años`,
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

/** 10-year yield minus 3-month yield, in points. */
export const curveSlope = (curve: YieldCurve) =>
  curve.yields.y10 - curve.yields.m3

export const curveShape = (curve: YieldCurve): CurveShape => {
  const slope = curveSlope(curve)
  if (slope > CURVE_FLAT_BAND) return 'normal'
  return slope < -CURVE_FLAT_BAND ? 'invertida' : 'plana'
}

const shapeSentence = (curve: YieldCurve, shape: CurveShape) => {
  const date = crDate(curve.date)
  const bill = formatRate(curve.yields.m3)
  const bond = formatRate(curve.yields.y10)
  const gap = formatPoints(Math.abs(curveSlope(curve)))
  if (shape === 'normal')
    return `Al ${date}, la curva era normal: el bono a 10 años rendía ${bond}, ${gap} más que la letra a 3 meses (${bill}).`
  if (shape === 'invertida')
    return `Al ${date}, la curva estaba invertida: la letra a 3 meses rendía ${bill}, ${gap} más que el bono a 10 años (${bond}).`
  return `Al ${date}, la curva estaba casi plana: la letra a 3 meses rendía ${bill} y el bono a 10 años, ${bond}, apenas ${gap} de diferencia.`
}

export const curveView = (curve: YieldCurve): CurveView => {
  const shape = curveShape(curve)
  return {
    data: CURVE_POINTS.map((point) => ({
      maturity: point.label,
      yield: curve.yields[point.key] / 100,
    })),
    reference: curve.fedHigh / 100,
    label: `Curva de rendimientos del Tesoro de Estados Unidos al ${crDate(curve.date)}: ${CURVE_POINTS.map((point) => `${point.label}, ${formatRate(curve.yields[point.key])}`).join('; ')}. La línea punteada marca ${formatRate(curve.fedHigh)}, el techo del rango de la Reserva Federal.`,
    stats: [
      {
        id: 'forma',
        label: 'Forma de la curva',
        value: CURVE_SHAPE_LABELS[shape],
        tone: shape === 'invertida' ? 'bad' : 'default',
      },
      {
        id: 'pendiente',
        label: '10 años menos 3 meses',
        value: formatSignedPoints(curveSlope(curve)),
      },
      {
        id: 'diez',
        label: 'Bono a 10 años',
        value: formatRate(curve.yields.y10),
      },
      {
        id: 'fed',
        label: 'Rango de la Reserva Federal',
        value: `${formatRate(curve.fedLow)} a ${formatRate(curve.fedHigh)}`,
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

export const ratingsAt = (notchId: string) =>
  COSTA_RICA_RATINGS.filter((rating) => rating.notchId === notchId)

const chipLabel = (notch: RatingNotch, agencies: string[]) => {
  const moodys = notch.moodys
    ? `, ${notch.moodys} en la escala de Moody’s`
    : ', sin símbolo en la escala de Moody’s'
  const country =
    agencies.length > 0 ? `. Costa Rica, según ${joinList(agencies)}` : ''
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
  count === 1 ? 'un escalón' : `${countWord(count)} escalones`

const distanceSentence = (notch: RatedNotch, steps: number) => {
  if (notch.tier.grade === 'impago')
    return `${notch.sp} es el impago: el emisor ya dejó de pagar lo que debía.`
  if (steps > 0)
    return `${notch.sp} está ${notchSteps(steps)} por debajo del grado de inversión.`
  if (steps === 0)
    return `${notch.sp} es el último escalón del grado de inversión.`
  return `${notch.sp} está ${notchSteps(-steps)} por encima del último escalón del grado de inversión.`
}

const historySentence = (tier: RatingTier) => {
  if (tier.defaultRate === null) return ''
  if (tier.defaultRate === 0)
    return `Entre 1981 y 2008, ninguna empresa con calificación ${tier.bucket} de S&P cayó en impago en el año siguiente.`
  return `Entre 1981 y 2008, en promedio ${formatRate(tier.defaultRate)} de las empresas con calificación ${tier.bucket} de S&P cayeron en impago en el año siguiente.`
}

const countrySentence = (notchId: string) => {
  const ratings = ratingsAt(notchId)
  if (ratings.length === 0) return ''
  const list = joinList(
    ratings.map(
      (rating) =>
        `${rating.agency} (${rating.symbol}, desde el ${crDate(rating.since)})`,
    ),
  )
  return `Aquí ubicaban a Costa Rica, al ${crDate(RATINGS_AS_OF)}, ${list}.`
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
      { id: 'sp', label: 'S&P y Fitch', value: notch.sp },
      { id: 'moodys', label: 'Moody’s', value: notch.moodys ?? 'Sin símbolo' },
      {
        id: 'categoria',
        label: 'Categoría',
        value: GRADE_LABELS[grade],
        tone: grade === 'inversion' ? 'good' : 'bad',
      },
      {
        id: 'impago',
        label: `Impago en un año, ${bucket}`,
        value: defaultRate === null ? 'Ya ocurrió' : formatRate(defaultRate),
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
      ? `Con una inflación promedio de ${assumed}, los dos bonos rinden casi lo mismo.`
      : `Si la inflación de Estados Unidos promediara ${assumed} al año, ${gap > 0 ? 'el TIPS' : 'el bono corriente'} rendiría ${formatPoints(Math.abs(gap) * 100)} más que ${gap > 0 ? 'el bono corriente' : 'el TIPS'}.`
  return {
    stats: [
      {
        id: 'corriente',
        label: 'Bono corriente a 10 años',
        value: formatPercent(nominal, 2),
        hint: 'Fijo, pase lo que pase',
      },
      {
        id: 'tips',
        label: 'TIPS a 10 años',
        value: formatPercent(indexed, 2),
        hint: `${formatPercent(real, 2)} más la inflación`,
      },
      {
        id: 'real',
        label: 'Bono corriente, descontada la inflación',
        value: signedChange(nominal - inflation, 2),
      },
      {
        id: 'diferencia',
        label: 'TIPS menos bono corriente',
        value: formatSignedPoints(gap * 100),
      },
    ],
    reading: `${lead} La frontera es ${breakeven}, la inflación de equilibrio del ${crDate(latestCurve().date)}: por encima gana el TIPS y por debajo, el bono corriente.`,
  }
}

/* ── CDP versus Treasury after tax ── */

export const findScenario = (id: TaxScenario): TaxScenarioOption =>
  TAX_SCENARIOS.find((option) => option.value === id) ?? TAX_SCENARIOS[0]

/** Simple interest over the term, less the tax on it and any fixed costs. */
export const interestAfterTax = ({
  amount,
  rate,
  months,
  tax,
  costs,
}: InterestInputs): InterestResult => {
  const gross = amount * rate * (months / 12)
  const taxPaid = gross * tax
  return { gross, tax: taxPaid, net: gross - taxPaid - costs }
}

/**
 * Amount from which the Treasury bill leaves more than the CDP after tax and
 * costs; null when its net rate is not higher, so no amount gets there.
 */
export const breakEvenAmount = (inputs: AfterTaxInputs, foreignTax: number) => {
  const years = inputs.months / 12
  const edge =
    years *
    (inputs.treasuryRate * (1 - foreignTax) -
      inputs.cdpRate * (1 - inputs.withholding))
  return edge > 0 ? inputs.costs / edge : null
}

const monthsText = (months: number) =>
  months === 1 ? '1 mes' : `${formatNumber(months)} meses`

const netText = (net: number) =>
  net >= 0 ? usd(net, 2) : `una pérdida de ${usd(-net, 2)}`

const afterTaxReading = (
  inputs: AfterTaxInputs,
  cdp: InterestResult,
  bill: InterestResult,
  breakEven: number | null,
) => {
  const lead = `Con ${usd(inputs.amount)} a ${monthsText(inputs.months)}, el CDP le deja ${netText(cdp.net)} y la letra del Tesoro, ${netText(bill.net)}.`
  if (breakEven === null)
    return `${lead} Con estas tasas e impuestos, la letra no deja más que el CDP con ningún monto.`
  if (breakEven <= 0)
    return `${lead} Sin costos para invertir afuera, la letra deja más con cualquier monto.`
  if (inputs.amount < breakEven)
    return `${lead} Los ${usd(inputs.costs)} de transferencias y comisiones pesan más que la diferencia de tasas: a ese plazo, la letra empieza a dejar más desde unos ${usd(breakEven)}.`
  return `${lead} A ese plazo, la diferencia de tasas cubre los ${usd(inputs.costs)} de transferencias y comisiones desde unos ${usd(breakEven)}.`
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
      { option: 'CDP en dólares', gross: cdp.gross, net: cdp.net },
      { option: 'Letra del Tesoro', gross: bill.gross, net: bill.net },
    ],
    label: `Intereses de ${usd(inputs.amount)} a ${monthsText(inputs.months)}. CDP: ${usd(cdp.gross, 2)} antes de impuestos; le queda ${netText(cdp.net)}. Letra del Tesoro: ${usd(bill.gross, 2)} antes de impuestos y costos; le queda ${netText(bill.net)}.`,
    stats: [
      {
        id: 'cdp',
        label: 'CDP: le queda',
        value: formatDollars(cdp.net, 2),
      },
      {
        id: 'letra',
        label: 'Letra: le queda',
        value: formatDollars(bill.net, 2),
        tone: bill.net < 0 ? 'bad' : 'default',
      },
      {
        id: 'diferencia',
        label: 'Letra menos CDP',
        value: `${difference > 0 ? '+' : ''}${formatDollars(difference, 2)}`,
      },
      {
        id: 'equilibrio',
        label: 'La letra deja más desde',
        value:
          breakEven === null
            ? 'Ningún monto'
            : breakEven <= 0
              ? 'Cualquier monto'
              : formatDollars(breakEven),
      },
    ],
    reading: afterTaxReading(inputs, cdp, bill, breakEven),
  }
}

/** What a bank charged to send an amount abroad and receive it back. */
export const wireRoundTrip = (amount: number) =>
  Math.min(
    WIRE_TARIFF.outMax,
    Math.max(WIRE_TARIFF.outMin, (amount * WIRE_TARIFF.outPercent) / 100),
  ) +
  WIRE_TARIFF.outFixed +
  WIRE_TARIFF.incoming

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
    label: `Pagos de un bono inventado de ${usd(EXAMPLE_BOND.face)} con cupón de ${formatPercent(EXAMPLE_BOND.coupon, 0)} a ${EXAMPLE_BOND.years} años: ${usd(payment)} cada seis meses y ${usd(EXAMPLE_BOND.face)} el último día.`,
  }
}

export const durationFundList = () => DURATION_FUNDS.map((id) => BOND_FUNDS[id])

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
    label: `Rendimiento en 2026, al 3 de diciembre, de cinco fondos de bonos ordenados de menor a mayor duración: ${funds.map((fund) => `${fund.ticker}, ${signedChange(fund.yearToDate / 100, 2)} con duración de ${formatDuration(fund.duration, 2)}`).join('; ')}.`,
  }
}

export const stockFallYears = () =>
  ANNUAL_RETURNS.filter((row) => row.sp500 < 0)

export const stockFallChart = (): StaticChart => {
  const years = stockFallYears()
  return {
    data: years.map((row) => ({
      year: String(row.year),
      sp500: row.sp500 / 100,
      usAgg: row.usAgg / 100,
    })),
    series: STOCK_FALL_SERIES,
    label: `Rendimiento del S&P 500 y de los bonos de Estados Unidos en los años en que cayó el S&P 500: ${years.map((row) => `${row.year}, ${signedChange(row.sp500 / 100, 2)} y ${signedChange(row.usAgg / 100, 2)}`).join('; ')}.`,
  }
}

/* ── figures quoted in the prose ── */

export const bondFacts = () => {
  const payment = (EXAMPLE_BOND.face * EXAMPLE_BOND.coupon) / COUPONS_PER_YEAR
  const periods = EXAMPLE_BOND.years * COUPONS_PER_YEAR
  return {
    face: usd(EXAMPLE_BOND.face),
    coupon: formatPercent(EXAMPLE_BOND.coupon, 0),
    years: formatNumber(EXAMPLE_BOND.years),
    payment: usd(payment),
    interest: usd(payment * periods),
    total: usd(payment * periods + EXAMPLE_BOND.face),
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
    yearsLeft2022: formatNumber(BOND_2022.years),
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
    fedSince: crDate(FED_FUNDS.since),
    peakLow: formatRate(FED_FUNDS.peakLow),
    peakHigh: formatRate(FED_FUNDS.peakHigh),
    troughLow: formatRate(FED_FUNDS.troughLow),
    troughHigh: formatRate(FED_FUNDS.troughHigh),
    latestDate: crDate(latest.date),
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

export const ratingOf = (agency: string) =>
  COSTA_RICA_RATINGS.find((rating) => rating.agency === agency)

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
    fitchSince: fitch ? crDate(fitch.since) : '',
    sp: sp?.symbol ?? '',
    spSince: sp ? crDate(sp.since) : '',
    moodys: moodys?.symbol ?? '',
    moodysSince: moodys ? crDate(moodys.since) : '',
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
    date: crDate(latestCurve().date),
    tipReal: formatRate(TIP_REAL_YIELD),
    tipDuration: formatDuration(BOND_FUNDS.TIP.duration, 2),
    tipLoss: formatRate(Math.abs(BOND_FUNDS.TIP.yearToDate)),
    tudes: formatRate(TUDES_REAL_YIELD),
    crInflation: formatRate(CR_INFLATION),
  }
}

export const menuFacts = () => ({
  asOf: crDate(FACTS_AS_OF),
  withholding: formatPercent(WITHHOLDING_RATE, 0),
  cdpDollars: formatRate(CDP_RATES.dollars12, 1),
  cdpDollarsNet: formatPercent(
    (CDP_RATES.dollars12 / 100) * (1 - WITHHOLDING_RATE),
    1,
  ),
  cdpShort: formatRate(CDP_RATES.dollars3, 1),
  bill: formatRate(latestCurve().yields.m3),
  billDate: crDate(latestCurve().date),
  dollarFall: formatRate(DOLLAR_FALL_2026, 1),
  wireAmount: usd(10_000),
  wireCost: usd(wireRoundTrip(10_000)),
})
