import type {
  AfterTaxFieldId,
  BondFund,
  BondFundId,
  BondTerms,
  CurveId,
  CurvePoint,
  CurveShape,
  ExampleBond,
  InflationFieldId,
  PriceFieldId,
  PriceStatTones,
  PriceTone,
  RatingGrade,
  RatingTier,
  ShockFieldId,
  ShockMaturity,
  ShockMaturityOption,
  SovereignRating,
  TaxScenario,
  TaxScenarioOption,
  YieldCurve,
} from '@/app/(es)/bonos/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import { RETURN_SOURCES } from '@/lib/data/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'bonos'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'bono', title: 'Un bono es un préstamo con calendario' },
  { id: 'precio', title: 'Cuando la tasa sube, el precio baja' },
  { id: 'duracion', title: 'La duración mide cuánto se mueve el precio' },
  {
    id: 'curva',
    title: 'El banco central fija la tasa corta; el mercado, las demás',
  },
  { id: 'credito', title: 'La calificación estima si le van a pagar' },
  { id: 'inflacion', title: 'El bono común no protege de la inflación' },
  { id: 'opciones', title: 'La tasa anunciada no es lo que le queda' },
  { id: 'repaso', title: 'Repaso' },
]

/* ── bond maths ── */

/** Prices are quoted per 100 of face value. */
export const FACE_VALUE = 100
/** The labs assume two coupons a year. */
export const COUPONS_PER_YEAR = 2

/** The made-up bond the first section walks through, in US dollars. */
export const EXAMPLE_BOND: ExampleBond = { face: 1000, coupon: 0.05, years: 5 }

export const CASHFLOW_SERIES: ChartSeries[] = [
  { key: 'coupon', label: 'Cupón', color: 'signal' },
  { key: 'principal', label: 'Devolución del principal', color: 'bull' },
]

/* ── price and yield lab ── */

export const PRICE_FIELDS: SliderDefinition<PriceFieldId>[] = [
  {
    id: 'coupon',
    label: 'Cupón del bono',
    min: 0,
    max: 0.1,
    step: 0.0025,
    initial: 0.04,
    format: 'percent-fine',
  },
  {
    id: 'years',
    label: 'Años al vencimiento',
    min: 1,
    max: 30,
    step: 1,
    initial: 10,
    format: 'years',
  },
  {
    id: 'marketYield',
    label: 'Rendimiento que pide hoy el mercado',
    min: 0,
    max: 0.12,
    step: 0.0025,
    initial: 0.05,
    format: 'percent-fine',
  },
]

/** The seesaw drawing, in SVG units. */
export const SEESAW_WIDTH = 300
export const SEESAW_HEIGHT = 190
export const SEESAW_PIVOT_X = 150
export const SEESAW_PIVOT_Y = 112
export const SEESAW_ARM = 100
/** Steepest tilt, in radians, and the rate gap that produces it. */
export const SEESAW_MAX_TILT = 0.32
export const SEESAW_FULL_GAP = 0.05
/** How far above each end its label sits. */
export const SEESAW_LABEL_GAP = 22
/** Radius of the weights at both ends of the beam. */
export const SEESAW_END_RADIUS = 11
/** The fixed parts of the drawing: fulcrum, ground and coupon label. */
export const SEESAW_FULCRUM = '150,112 128,160 172,160'
export const SEESAW_GROUND = { x1: 36, x2: 264, y: 160 }
export const SEESAW_PIVOT_TEXT_Y = 180
/** Coupon and yield closer than this count as equal (slider steps add float noise). */
export const RATE_TOLERANCE = 0.000001

export const PRICE_TONE_STYLES: Record<PriceTone, string> = {
  descuento: 'fill-bear',
  par: 'fill-muted-foreground',
  prima: 'fill-bull',
}

export const PRICE_STAT_TONES: PriceStatTones = {
  descuento: 'bad',
  par: 'default',
  prima: 'good',
}

/* ── duration shock ── */

export const SHOCK_MATURITIES: ShockMaturityOption[] = [
  { value: 'y5', label: '5 años', years: 5 },
  { value: 'y10', label: '10 años', years: 10 },
  { value: 'y20', label: '20 años', years: 20 },
  { value: 'y30', label: '30 años', years: 30 },
]

export const INITIAL_MATURITY: ShockMaturity = 'y10'

/**
 * Defaults echo 2022: a bond bought near the 1.52% the 10-year Treasury
 * yielded on 31 Dec 2021, and the 2.36-point rise to 3.88% a year later.
 */
export const SHOCK_FIELDS: SliderDefinition<ShockFieldId>[] = [
  {
    id: 'rate',
    label: 'Rendimiento del bono al comprarlo',
    min: 0.005,
    max: 0.08,
    step: 0.0025,
    initial: 0.015,
    format: 'percent-fine',
  },
  {
    id: 'shift',
    label: 'Cambio de la tasa, en puntos porcentuales',
    min: -3,
    max: 3,
    step: 0.01,
    initial: 2.36,
    format: 'decimal',
  },
]

/** Maturities drawn as bars, and the one used as the short bond. */
export const SHOCK_BAR_YEARS = [1, 2, 5, 10, 20, 30]
export const SHORT_BOND_YEARS = 2

export const SHOCK_SERIES: ChartSeries[] = [
  { key: 'change', label: 'Cambio de precio', color: 'signal' },
]

/**
 * 2022 replayed: a 10-year bond bought at par with a 1.5% coupon at the end
 * of 2021 had nine years left a year later, when the market asked 3.88%.
 */
export const BOND_2022: BondTerms = {
  coupon: 0.015,
  years: 9,
  marketYield: 0.0388,
}

/* ── US Treasury curve (FRED, constant maturity, percent) ── */

export const CURVE_POINTS: CurvePoint[] = [
  { key: 'm3', label: '3 meses' },
  { key: 'y2', label: '2 años' },
  { key: 'y5', label: '5 años' },
  { key: 'y10', label: '10 años' },
  { key: 'y30', label: '30 años' },
]

export const YIELD_CURVES: YieldCurve[] = [
  {
    value: 'd2021',
    label: '2021',
    date: '2021-12-31',
    yields: { m3: 0.06, y2: 0.73, y5: 1.26, y10: 1.52, y30: 1.9 },
    fedLow: 0,
    fedHigh: 0.25,
    note: 'Faltaban menos de tres meses para la primera alza de la Reserva Federal, que tenía su tasa casi en cero.',
  },
  {
    value: 'd2022',
    label: '2022',
    date: '2022-12-30',
    yields: { m3: 4.42, y2: 4.41, y5: 3.99, y10: 3.88, y30: 3.97 },
    fedLow: 4.25,
    fedHigh: 4.5,
    note: 'La Reserva Federal había subido su tasa siete veces en el año, y los plazos cortos pasaron a rendir más que los largos.',
  },
  {
    value: 'd2023',
    label: '2023',
    date: '2023-12-29',
    yields: { m3: 5.4, y2: 4.23, y5: 3.84, y10: 3.88, y30: 4.03 },
    fedLow: 5.25,
    fedHigh: 5.5,
    note: 'La tasa de la Reserva Federal estaba en el punto más alto del ciclo, y los plazos largos rendían bastante menos que los cortos.',
  },
  {
    value: 'd2024',
    label: '2024',
    date: '2024-12-31',
    yields: { m3: 4.37, y2: 4.25, y5: 4.38, y10: 4.58, y30: 4.78 },
    fedLow: 4.25,
    fedHigh: 4.5,
    note: 'Tres recortes desde setiembre habían bajado la tasa corta un punto porcentual. De 3 meses a 5 años, todo rendía casi lo mismo.',
  },
  {
    value: 'd2025',
    label: '2025',
    date: '2025-12-31',
    yields: { m3: 3.67, y2: 3.47, y5: 3.73, y10: 4.18, y30: 4.84 },
    fedLow: 3.5,
    fedHigh: 3.75,
    note: 'Otros tres recortes en 2025 bajaron los plazos cortos. El bono a 30 años casi no se movió.',
  },
  {
    value: 'd2026',
    label: '3 dic 2026',
    date: '2026-12-03',
    yields: { m3: 4.34, y2: 4.86, y5: 4.92, y10: 5.08, y30: 5.42 },
    fedLow: 3.75,
    fedHigh: 4,
    note: 'La Reserva Federal volvió a subir su tasa en setiembre de 2026, y todos los plazos rendían más que al cierre de 2025.',
  },
]

/** The reading the explorer opens on. */
export const LATEST_CURVE: CurveId = 'd2026'

/** Within this many points, 3 months and 10 years count as a flat curve. */
export const CURVE_FLAT_BAND = 0.25

export const CURVE_SERIES: ChartSeries[] = [
  { key: 'yield', label: 'Rendimiento', color: 'signal' },
]

export const CURVE_SHAPE_LABELS: Record<CurveShape, string> = {
  normal: 'Normal',
  plana: 'Casi plana',
  invertida: 'Invertida',
}

/** Federal funds target range, percent (Federal Reserve). */
export const FED_FUNDS = {
  low: 3.75,
  high: 4,
  since: '2026-09-17',
  peakLow: 5.25,
  peakHigh: 5.5,
  troughLow: 3.5,
  troughHigh: 3.75,
}

/** Banco Central de Costa Rica reference rates, percent. */
export const BCCR_RATES = {
  tpm: 2.75,
  tpmBefore: 3,
  tpmStart2021: 0.75,
  tpmPeak: 9,
  tbp: 3.58,
  inflationTarget: 3,
}

/* ── 2022 and the funds that show duration at work ── */

/** Treasury yields at the end of 2021, 2022 and 2025, and 2022 losses, percent. */
export const BONDS_2022 = {
  tenYearStart: 1.52,
  tenYearEnd: 3.88,
  twoYearStart: 0.73,
  twoYearEnd: 4.41,
  tenYearReturn: -17.83,
  aggregateReturn: -13.01,
  aggregate1994: -2.92,
  fundFall: -17.28,
  tenYearEnd2025: 4.18,
  tenYearLatest: 5.08,
}

/** iShares fund pages: figures as of 3 December 2026, percent and years. */
export const BOND_FUNDS: Record<BondFundId, BondFund> = {
  SGOV: {
    ticker: 'SGOV',
    duration: 0.11,
    yieldToMaturity: 4.13,
    yearToDate: 3.42,
    fee: 0.09,
  },
  SHY: {
    ticker: 'SHY',
    duration: 1.83,
    yieldToMaturity: 4.86,
    yearToDate: 1.18,
    fee: 0.15,
  },
  AGG: {
    ticker: 'AGG',
    duration: 5.72,
    yieldToMaturity: 5.44,
    yearToDate: -1.05,
    fee: 0.03,
  },
  IEF: {
    ticker: 'IEF',
    duration: 6.92,
    yieldToMaturity: 5.05,
    yearToDate: -2.48,
    fee: 0.15,
  },
  TLT: {
    ticker: 'TLT',
    duration: 14.88,
    yieldToMaturity: 5.48,
    yearToDate: -4.45,
    fee: 0.15,
  },
  TIP: {
    ticker: 'TIP',
    duration: 6.21,
    yieldToMaturity: 5,
    yearToDate: -1.39,
    fee: 0.18,
  },
  EMB: {
    ticker: 'EMB',
    duration: 6.27,
    yieldToMaturity: 7.42,
    yearToDate: -2.16,
    fee: 0.39,
  },
}

/** The Treasury and aggregate funds, from shortest to longest duration. */
export const DURATION_FUNDS: BondFundId[] = ['SGOV', 'SHY', 'AGG', 'IEF', 'TLT']

export const FUND_SERIES: ChartSeries[] = [
  {
    key: 'ytd',
    label: 'Rendimiento en 2026 al 3 de diciembre',
    color: 'signal',
  },
]

/** EMB's speculative-grade slice and TIP's real yield, 3 December 2026. */
export const EMB_BB_SHARE = 25.53
export const TIP_REAL_YIELD = 3.01

export const STOCK_FALL_SERIES: ChartSeries[] = [
  { key: 'sp500', label: 'S&P 500', color: 'bear' },
  { key: 'usAgg', label: 'Bonos de EE. UU.', color: 'signal' },
]

/** Share of pension-system assets invested in the public sector, end of 2025. */
export const PENSION_PUBLIC_SHARE = 66.7

/* ── credit ── */

export const RATING_TIERS: RatingTier[] = [
  {
    id: 'aaa',
    name: 'Calidad máxima',
    grade: 'inversion',
    bucket: 'AAA',
    defaultRate: 0,
    notches: [{ id: 'aaa', sp: 'AAA', moodys: 'Aaa' }],
  },
  {
    id: 'aa',
    name: 'Calidad alta',
    grade: 'inversion',
    bucket: 'AA',
    defaultRate: 0.02,
    notches: [
      { id: 'aa-plus', sp: 'AA+', moodys: 'Aa1' },
      { id: 'aa', sp: 'AA', moodys: 'Aa2' },
      { id: 'aa-minus', sp: 'AA-', moodys: 'Aa3' },
    ],
  },
  {
    id: 'a',
    name: 'Calidad media alta',
    grade: 'inversion',
    bucket: 'A',
    defaultRate: 0.06,
    notches: [
      { id: 'a-plus', sp: 'A+', moodys: 'A1' },
      { id: 'a', sp: 'A', moodys: 'A2' },
      { id: 'a-minus', sp: 'A-', moodys: 'A3' },
    ],
  },
  {
    id: 'bbb',
    name: 'Calidad media baja',
    grade: 'inversion',
    bucket: 'BBB',
    defaultRate: 0.28,
    notches: [
      { id: 'bbb-plus', sp: 'BBB+', moodys: 'Baa1' },
      { id: 'bbb', sp: 'BBB', moodys: 'Baa2' },
      { id: 'bbb-minus', sp: 'BBB-', moodys: 'Baa3' },
    ],
  },
  {
    id: 'bb',
    name: 'Especulativo',
    grade: 'especulativo',
    bucket: 'BB',
    defaultRate: 0.89,
    notches: [
      { id: 'bb-plus', sp: 'BB+', moodys: 'Ba1' },
      { id: 'bb', sp: 'BB', moodys: 'Ba2' },
      { id: 'bb-minus', sp: 'BB-', moodys: 'Ba3' },
    ],
  },
  {
    id: 'b',
    name: 'Muy especulativo',
    grade: 'especulativo',
    bucket: 'B',
    defaultRate: 7.28,
    notches: [
      { id: 'b-plus', sp: 'B+', moodys: 'B1' },
      { id: 'b', sp: 'B', moodys: 'B2' },
      { id: 'b-minus', sp: 'B-', moodys: 'B3' },
    ],
  },
  {
    id: 'ccc',
    name: 'Riesgo alto o cerca del impago',
    grade: 'especulativo',
    bucket: 'CCC a C',
    defaultRate: 22.67,
    notches: [
      { id: 'ccc-plus', sp: 'CCC+', moodys: 'Caa1' },
      { id: 'ccc', sp: 'CCC', moodys: 'Caa2' },
      { id: 'ccc-minus', sp: 'CCC-', moodys: 'Caa3' },
      { id: 'cc', sp: 'CC', moodys: 'Ca' },
      { id: 'c', sp: 'C', moodys: 'C' },
    ],
  },
  {
    id: 'd',
    name: 'Impago',
    grade: 'impago',
    bucket: 'D',
    defaultRate: null,
    notches: [{ id: 'd', sp: 'D', moodys: null }],
  },
]

/** The lowest investment-grade notch. */
export const INVESTMENT_GRADE_FLOOR = 'bbb-minus'

/** The day the press summed up the three agencies' current ratings. */
export const RATINGS_AS_OF = '2026-12-02'

/** Costa Rica's long-term ratings as reported on 2 December 2026. */
export const COSTA_RICA_RATINGS: SovereignRating[] = [
  { agency: 'Fitch', notchId: 'bb-plus', symbol: 'BB+', since: '2026-11-18' },
  { agency: 'S&P', notchId: 'bb', symbol: 'BB', since: '2025-10-22' },
  { agency: 'Moody’s', notchId: 'bb', symbol: 'Ba2', since: '2025-09-24' },
]

/** The notch the ladder opens on: Fitch's rating for Costa Rica. */
export const INITIAL_RATING = 'bb-plus'

export const GRADE_LABELS: Record<RatingGrade, string> = {
  inversion: 'Grado de inversión',
  especulativo: 'Grado especulativo',
  impago: 'Impago',
}

/** Option-adjusted spreads over Treasuries (ICE BofA via FRED), points. */
export const CREDIT_SPREADS = {
  investmentGrade: 0.93,
  highYield: 3.48,
  highYieldApril2025: 4.57,
}

/** Deposit guarantee cap per person and entity, colones (BCCR, December 2026). */
export const FGD_CAP = 6_000_000

/** Net deposit rates in colones by kind of entity, end of July 2026, percent. */
export const CDP_NET_BY_GROUP = {
  cooperatives: 4.76,
  banks: 3.77,
}

/** How the two 2024 failures ended for savers, percent. */
export const FAILURES_2024 = {
  coopeFullyCovered: 97,
  coopeExcessRecovered: 63.44,
  desyfinFirstPayment: 48.97,
}

/* ── inflation ── */

/** 10-year real yield and breakeven inflation (FRED), percent. */
export const REAL_YIELDS = {
  tips: 2.95,
  breakeven: 2.13,
  nominal: 5.08,
  tipsEnd2021: -1.04,
  tipsEnd2022: 1.58,
}

/** Hacienda's inflation-linked bond: average real yield, August 2026. */
export const TUDES_REAL_YIELD = 6.25

/** Costa Rican consumer prices, year on year, October 2026, percent. */
export const CR_INFLATION = 0.55

export const INFLATION_FIELDS: SliderDefinition<InflationFieldId>[] = [
  {
    id: 'inflation',
    label:
      'Inflación promedio de Estados Unidos en los próximos 10 años (supuesto)',
    min: 0,
    max: 0.08,
    step: 0.0025,
    initial: 0.03,
    format: 'percent-fine',
  },
]

/* ── the local and foreign menu ── */

/** BCCR average negotiated deposit rates, all entities, September 2026. */
export const CDP_RATES = {
  colones12: 5.7,
  dollars12: 4.7,
  dollars3: 2.8,
}

/** Ley 9635: the general withholding on interest. */
export const WITHHOLDING_RATE = 0.15

/** MONEX: how far the dollar fell from 2 January to 2 December 2026. */
export const DOLLAR_FALL_2026 = 10.9

export const LOCAL_MENU_COLUMNS: CompareColumn[] = [
  { id: 'cdp', label: 'CDP' },
  { id: 'tesoro', label: 'Tesoro Directo' },
  { id: 'dinero', label: 'Fondo de mercado de dinero' },
  { id: 'puesto', label: 'Bonos por puesto de bolsa' },
]

export const LOCAL_MENU_ROWS: CompareRow[] = [
  {
    id: 'rendimiento',
    label: 'Rendimiento y fecha',
    cells: {
      cdp: 'Promedio a 12 meses en setiembre de 2026: 5,7% en colones y 4,7% en dólares, antes del impuesto.',
      tesoro:
        'Tasa fija de 360 a 1 079 días al 31 de agosto de 2026: 5,63% en colones y 5,21% en dólares, antes del impuesto.',
      dinero:
        'Un fondo de ejemplo, últimos 12 meses al 4 de mayo de 2026: 2,26% en colones y 2,52% en dólares.',
      puesto:
        'Subasta de Hacienda en colones, última semana de abril de 2026: 6,23% a 5 años y 6,55% a 7 años.',
    },
  },
  {
    id: 'impuesto',
    label: 'Impuesto',
    cells: {
      cdp: 'La entidad retiene 15% de los intereses.',
      tesoro: 'Hacienda retiene 15% de los intereses.',
      dinero:
        'El fondo paga el impuesto por dentro; usted no lo paga otra vez sobre esa parte.',
      puesto:
        'Quien paga los intereses retiene 15%. La ganancia al vender también paga 15%.',
    },
  },
  {
    id: 'liquidez',
    label: 'Salida antes del plazo',
    cells: {
      cdp: 'Depende de la entidad: unas no lo permiten y otras cobran una penalidad.',
      tesoro:
        'No se negocia en bolsa. El retiro anticipado queda a criterio del emisor.',
      dinero: 'Devuelve la plata en un máximo de dos días.',
      puesto:
        'Se puede vender en la Bolsa Nacional de Valores, al precio que ofrezca un comprador ese día.',
    },
  },
  {
    id: 'minimo',
    label: 'Mínimo',
    cells: {
      cdp: 'Desde ₡10 000 o US$100, según la entidad (agosto de 2026).',
      tesoro: '₡250 000 o US$1 000, y firma digital.',
      dinero: 'US$100 en ese fondo; desde US$1 en algunas aplicaciones.',
      puesto:
        'La Bolsa Nacional de Valores habla de unos US$150 000 para invertir por medio de un puesto.',
    },
  },
  {
    id: 'moneda',
    label: 'Moneda',
    cells: {
      cdp: 'Colones o dólares.',
      tesoro: 'Colones o dólares.',
      dinero: 'Colones o dólares, según el fondo.',
      puesto: 'Sobre todo colones y dólares.',
    },
  },
  {
    id: 'emisor',
    label: 'Quién le debe',
    cells: {
      cdp: 'El banco, la cooperativa, la financiera o la mutual. El FGD cubre hasta ₡6 000 000 de principal por persona y entidad, salvo en las mutuales; los bancos del Estado tienen además la garantía del Estado.',
      tesoro: 'El Ministerio de Hacienda.',
      dinero:
        'Los emisores de los títulos que compra el fondo. El FGD no lo cubre.',
      puesto:
        'Sobre todo el sector público: 92,8% de lo negociado en la bolsa en setiembre de 2026. El FGD no cubre valores.',
    },
  },
]

export const FOREIGN_MENU_COLUMNS: CompareColumn[] = [
  { id: 'tesoro', label: 'Bonos del Tesoro de EE. UU., en directo' },
  { id: 'letras', label: 'ETF de letras del Tesoro (SGOV)' },
  { id: 'agregado', label: 'ETF agregado de bonos (AGG)' },
]

export const FOREIGN_MENU_ROWS: CompareRow[] = [
  {
    id: 'rendimiento',
    label: 'Rendimiento y fecha',
    cells: {
      tesoro:
        'Al 3 de diciembre de 2026: letra a 3 meses 4,34%; bono a 10 años 5,08%.',
      letras:
        'Rendimiento al vencimiento de 4,13% al 3 de diciembre de 2026. Costo de 0,09% al año.',
      agregado:
        'Rendimiento al vencimiento de 5,44% al 3 de diciembre de 2026. Costo de 0,03% al año.',
    },
  },
  {
    id: 'impuesto',
    label: 'Impuesto en EE. UU.',
    cells: {
      tesoro:
        'Sin retención para un no residente que entregó el formulario W-8BEN, por la exención de intereses de cartera.',
      letras:
        'El corredor retiene 30% de la parte de cada distribución que el fondo no designe como dividendo de intereses.',
      agregado:
        'El corredor retiene 30% de la parte de cada distribución que el fondo no designe como dividendo de intereses.',
    },
  },
  {
    id: 'costa-rica',
    label: 'Impuesto en Costa Rica',
    cells: {
      tesoro:
        'Con la ley vigente, una persona no paga sobre intereses de fuente extranjera. El expediente 25.796 lo cambiaría.',
      letras: 'Igual que los bonos en directo.',
      agregado: 'Igual que los bonos en directo.',
    },
  },
  {
    id: 'sucesion',
    label: 'Herencia en EE. UU.',
    cells: {
      tesoro:
        'No cuentan como bienes en Estados Unidos para ese impuesto, porque sus intereses califican como intereses de cartera.',
      letras:
        'Cuentan como bienes en Estados Unidos: si al morir pasan de US$60 000, el albacea tiene que presentar allá la declaración del impuesto sucesorio.',
      agregado:
        'Cuentan como bienes en Estados Unidos: si al morir pasan de US$60 000, el albacea tiene que presentar allá la declaración del impuesto sucesorio.',
    },
  },
  {
    id: 'liquidez',
    label: 'Salida antes del plazo',
    cells: {
      tesoro: 'Se puede vender antes del vencimiento, al precio de ese día.',
      letras:
        'Se vende en bolsa cualquier día hábil. Con una duración de 0,11 años, su precio casi no se mueve.',
      agregado:
        'Se vende en bolsa cualquier día hábil. Con una duración de 5,72 años, su precio sí se mueve con las tasas.',
    },
  },
  {
    id: 'acceso',
    label: 'Acceso',
    cells: {
      tesoro:
        'Una cuenta con un corredor en el exterior o una plataforma local que los ofrezca. Enviar la plata afuera tiene costo.',
      letras: 'Una cuenta con un corredor en el exterior.',
      agregado: 'Una cuenta con un corredor en el exterior.',
    },
  },
  {
    id: 'emisor',
    label: 'Quién le debe',
    cells: {
      tesoro: 'El gobierno de Estados Unidos, en dólares.',
      letras: 'El gobierno de Estados Unidos, en dólares.',
      agregado:
        '13 478 bonos con grado de inversión, 46,64% del Tesoro, en dólares.',
    },
  },
]

/* ── CDP versus Treasury after tax ── */

/**
 * Defaults: the average 3-month dollar CDP in September 2026 (2.8%) and the
 * 3-month Treasury bill on 3 December 2026 (4.34%). The cost is an assumption.
 */
export const AFTER_TAX_FIELDS: SliderDefinition<AfterTaxFieldId>[] = [
  {
    id: 'amount',
    label: 'Monto en dólares',
    min: 1000,
    max: 100_000,
    step: 1000,
    initial: 10_000,
    format: 'dollars',
  },
  {
    id: 'months',
    label: 'Plazo en meses',
    min: 1,
    max: 24,
    step: 1,
    initial: 3,
    format: 'number',
  },
  {
    id: 'cdpRate',
    label: 'Tasa anual del CDP en dólares',
    min: 0.004,
    max: 0.08,
    step: 0.0002,
    initial: 0.028,
    format: 'percent-fine',
  },
  {
    id: 'treasuryRate',
    label: 'Tasa anual del Tesoro al mismo plazo',
    min: 0.004,
    max: 0.08,
    step: 0.0002,
    initial: 0.0434,
    format: 'percent-fine',
  },
  {
    id: 'withholding',
    label: 'Retención sobre los intereses del CDP',
    min: 0,
    max: 0.15,
    step: 0.01,
    initial: 0.15,
    format: 'percent',
  },
  {
    id: 'costs',
    label: 'Transferencias y comisiones para invertir afuera (supuesto)',
    min: 0,
    max: 200,
    step: 5,
    initial: 60,
    format: 'dollars',
  },
]

export const TAX_SCENARIOS: TaxScenarioOption[] = [
  {
    value: 'vigente',
    label: 'Ley vigente',
    foreignTax: 0,
    note: 'Con la ley vigente al 6 de diciembre de 2026, Costa Rica no grava los intereses de fuente extranjera de una persona.',
  },
  {
    value: 'proyecto',
    label: 'Si se aprobara el expediente 25.796',
    foreignTax: 0.15,
    note: 'Escenario hipotético: el expediente 25.796 gravaría esos intereses con 15%. Al 6 de diciembre de 2026 seguía en comisión, sin dictamen.',
  },
]

export const INITIAL_SCENARIO: TaxScenario = 'vigente'

export const AFTER_TAX_SERIES: ChartSeries[] = [
  {
    key: 'gross',
    label: 'Interés antes de impuestos y costos',
    color: 'muted',
  },
  { key: 'net', label: 'Lo que le queda', color: 'signal' },
]

/** Bank wire tariff used to size the default cost, US dollars (October 2024). */
export const WIRE_TARIFF = {
  outPercent: 0.35,
  outFixed: 7,
  outMin: 22,
  outMax: 85,
  incoming: 17,
}

/** The day the tax rules, rates and ratings in the prose were checked. */
export const FACTS_AS_OF = '2026-12-06'

/** Small counts written out in prose; index 1 is the form used before a noun. */
export const COUNT_WORDS = [
  'cero',
  'un',
  'dos',
  'tres',
  'cuatro',
  'cinco',
  'seis',
  'siete',
  'ocho',
  'nueve',
  'diez',
]

/* ── review ── */

export const KEY_POINTS = [
  'Un bono es un préstamo con emisor, principal, cupón y vencimiento. El CDP es su pariente local, aunque por lo general hay que esperar al vencimiento para recuperar la plata.',
  'El precio y el rendimiento se mueven en sentidos opuestos, y la duración estima cuánto: cerca de 1% de precio por cada punto de tasa y por cada año de duración. Un bono que se conserva hasta el vencimiento devuelve su valor facial si el emisor paga; un fondo de bonos no vence nunca.',
  'El banco central fija la tasa de muy corto plazo y el mercado fija las demás. Cuando la inflación sube, como en 2022, las tasas suben y el bono común pierde precio y poder de compra; un bono indexado como el TIPS o el TUDES ajusta su principal con la inflación.',
  'La calificación estima el riesgo de impago. Al 6 de diciembre de 2026, las tres agencias ubicaban a Costa Rica en grado especulativo, a uno o dos escalones del grado de inversión.',
  'Para comparar opciones, use el rendimiento después de impuestos y costos, y después mire lo que esa cifra no dice: quién le debe, en qué moneda le paga y si puede salir antes del plazo.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'tasa-sube',
    prompt:
      'Usted tiene un bono con cupón de 4% y las tasas de mercado para bonos parecidos suben a 6%. ¿Qué pasa con el precio de su bono?',
    options: [
      { id: 'a', text: 'Sube, porque ahora el mercado paga más.' },
      {
        id: 'b',
        text: 'Baja, hasta que un comprador nuevo gane con él cerca de 6%.',
      },
      { id: 'c', text: 'No cambia, porque el cupón es fijo.' },
      { id: 'd', text: 'Cae a cero.' },
    ],
    answer: 'b',
    explanation:
      'El cupón no cambia, así que lo único que puede ajustarse es el precio. Baja hasta que los cupones de 4% más la ganancia de comprar por debajo de 100 le den al comprador el rendimiento que ofrece el mercado.',
  },
  {
    id: 'duracion-regla',
    prompt:
      'Un fondo de bonos tiene una duración de 6 años. Si las tasas suben un punto porcentual de golpe, lo esperable es que su precio…',
    options: [
      { id: 'a', text: 'Baje cerca de 6%.' },
      { id: 'b', text: 'Suba cerca de 6%.' },
      { id: 'c', text: 'Baje cerca de 1%.' },
      { id: 'd', text: 'No se mueva si los bonos son del Tesoro.' },
    ],
    answer: 'a',
    explanation:
      'La regla práctica multiplica la duración por el cambio de tasa: 6 por 1 punto da cerca de 6% de caída. Que el emisor sea el Tesoro hace muy probable el pago, pero no fija el precio.',
  },
  {
    id: 'curva-invertida',
    prompt: '¿Qué muestra una curva de rendimientos invertida?',
    options: [
      { id: 'a', text: 'Que los bonos rinden menos que la inflación.' },
      { id: 'b', text: 'Que el emisor perdió el grado de inversión.' },
      {
        id: 'c',
        text: 'Que los plazos cortos rinden más que los largos.',
      },
      { id: 'd', text: 'Que el banco central dejó de fijar su tasa.' },
    ],
    answer: 'c',
    explanation:
      'La curva compara plazos de un mismo emisor. Está invertida cuando prestar a tres meses paga más que prestar a diez años, como pasó con los bonos del Tesoro al cierre de 2022 y de 2023.',
  },
  {
    id: 'grado-especulativo',
    prompt:
      'En noviembre de 2026, Fitch subió la calificación de Costa Rica a BB+. Eso significa que el país…',
    options: [
      { id: 'a', text: 'Tiene grado de inversión por un escalón.' },
      { id: 'b', text: 'Está en impago.' },
      {
        id: 'c',
        text: 'Tiene el mismo riesgo de impago que el Tesoro de Estados Unidos.',
      },
      {
        id: 'd',
        text: 'Está un escalón por debajo del grado de inversión.',
      },
    ],
    answer: 'd',
    explanation:
      'El grado de inversión termina en BBB-. BB+ es el primer escalón del grado especulativo: la agencia ve más riesgo de impago, y el emisor suele pagar más por endeudarse.',
  },
  {
    id: 'cdp-neto',
    prompt:
      'Un CDP en dólares anuncia 4,7% anual y la entidad retiene 15% de los intereses. ¿Cuánto queda después del impuesto y qué deja por fuera esa cifra?',
    options: [
      { id: 'a', text: 'Queda 4,7%; el impuesto ya viene incluido.' },
      {
        id: 'b',
        text: 'Queda cerca de 4,0%, y faltan el riesgo del emisor, la moneda y la posibilidad de salir antes.',
      },
      { id: 'c', text: 'Queda 4,7% menos 15 puntos: la tasa es negativa.' },
      {
        id: 'd',
        text: 'Queda cerca de 4,0%, y con eso la comparación está completa.',
      },
    ],
    answer: 'b',
    explanation:
      'La retención se lleva 15% de los intereses, no 15 puntos: 4,7% por 0,85 da cerca de 4,0%. Esa tasa neta todavía no dice quién le debe, en qué moneda le pagan ni si puede salir antes del plazo.',
  },
]

export const SOURCES = {
  FRED_TREASURY: {
    id: 'fred-rendimientos-tesoro',
    short: 'FRED, Tesoro',
    title:
      'Rendimientos del Tesoro a vencimiento constante (DGS3MO, DGS2, DGS10, DGS30) y rango objetivo de fondos federales (DFEDTARU, DFEDTARL)',
    publisher: 'Federal Reserve Bank of St. Louis',
    url: 'https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS3MO,DGS2,DGS10,DGS30,DFEDTARU,DFEDTARL',
    published: '2026-12-04',
    accessed: '2026-12-06',
    note: 'Series diarias con datos hasta el 3 de diciembre de 2026. La fuente original es la curva diaria del Tesoro de Estados Unidos.',
  },
  FRED_REAL_AND_CREDIT: {
    id: 'fred-tasas-reales-diferenciales',
    short: 'FRED, tasas reales y crédito',
    title:
      'Rendimiento del Tesoro a 5 años (DGS5), tasa real a 10 años (DFII10), inflación de equilibrio (T10YIE) y diferenciales ICE BofA (BAMLC0A0CM, BAMLH0A0HYM2)',
    publisher: 'Federal Reserve Bank of St. Louis',
    url: 'https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS3MO,DGS5,DFII10,T10YIE,BAMLC0A0CM,BAMLH0A0HYM2,BAMLEMHBHYCRPIOAS&cosd=2019-12-01&coed=2026-12-06',
    published: '2026-12-04',
    accessed: '2026-12-06',
    note: 'Series diarias con datos hasta el 3 de diciembre de 2026.',
  },
  FED_OPEN_MARKET: {
    id: 'fed-operaciones-mercado-abierto',
    short: 'Reserva Federal',
    title: 'Open Market Operations: cambios del rango de fondos federales',
    publisher: 'Board of Governors of the Federal Reserve System',
    url: 'https://www.federalreserve.gov/monetarypolicy/openmarket.htm',
    published: '2026-09-17',
    accessed: '2026-12-06',
    note: 'Las fechas son las de entrada en vigencia, el día siguiente a cada decisión.',
  },
  FOMC_OCT_2026: {
    id: 'fomc-2026-10-28',
    short: 'FOMC',
    title: 'Federal Reserve issues FOMC statement',
    publisher: 'Board of Governors of the Federal Reserve System',
    url: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm',
    published: '2026-10-28',
    accessed: '2026-12-06',
  },
  BCCR_TPM: {
    id: 'bccr-tpm-2026-11',
    short: 'BCCR, política monetaria',
    title:
      'Por unanimidad, la Junta Directiva del BCCR acordó reducir la Tasa de Política Monetaria en 25 puntos base para ubicarla en 2,75% anual',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/cr/es/noticias/comunicados-de-prensa/por-unanimidad-la-junta-directiva-del-bccr-acordo-reducir-la-tasa-de-politica-monetaria-en-25-puntos-base-para-ubicarla-en-2,75-porciento-anual.html',
    published: '2026-11-26',
    accessed: '2026-12-06',
    note: 'Meta de inflación de 3%.',
  },
  NACION_TPM_2024: {
    id: 'la-nacion-tpm-2024-03',
    short: 'La Nación',
    title: 'Banco Central reduce Tasa de Política Monetaria',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/politica-economica/banco-central-reduce-tasa-de-politica-monetaria-a/RM2AAOIGANGDTFV3EGC4DF56SA/story/',
    published: '2024-03-21',
    accessed: '2026-12-06',
    note: 'Repasa el ciclo de alzas: de 0,75% en diciembre de 2021 al máximo de 9,00% en octubre de 2022.',
  },
  DELFINO_TPM_NOV_2026: {
    id: 'delfino-tpm-2026-11',
    short: 'Delfino.cr',
    title: 'BCCR reduce la Tasa de Política Monetaria a 2,75%',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2026/11/bccr-reduce-la-tasa-de-politica-monetaria-a-2-75',
    published: '2026-11-26',
    accessed: '2026-12-06',
    note: 'Rezago de unos seis meses entre la TPM y la Tasa Básica Pasiva.',
  },
  BCCR_IMCE: {
    id: 'bccr-imce-2026-10',
    short: 'BCCR, coyuntura',
    title: 'Informe mensual de coyuntura económica para octubre del 2026',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/content/dam/bccr/publicaciones/politica-monetaria-e-inflacion/informe-mensual-de-coyuntura-economica/informe-mensual-de-coyuntura-economica-para-octubre-del-2026.pdf',
    published: '2026-10',
    accessed: '2026-12-06',
    note: 'Riqueza financiera del sector privado (páginas 30 y 34), negociación en la Bolsa Nacional de Valores (páginas 38 y 43), Tasa Básica Pasiva y tasas activas y pasivas negociadas a setiembre de 2026 (páginas 45 y 47), premio por ahorrar en colones (página 48), y tasas de Tesoro Directo y TUDES (página 53).',
  },
  DELFINO_SUBASTA_2026: {
    id: 'delfino-subasta-hacienda-2026-04',
    short: 'Delfino.cr',
    title:
      'Gobierno alcanza un 73% de su meta de captación en el mercado local',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2026/04/gobierno-alcanza-un-73-de-su-meta-de-captacion-en-el-mercado-local',
    published: '2026-04-30',
    accessed: '2026-12-06',
    note: 'Rendimientos de la subasta de la última semana de abril de 2026.',
  },
  ISHARES_SGOV: {
    id: 'ishares-sgov',
    short: 'iShares SGOV',
    title: 'iShares 0-3 Month Treasury Bond ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/314116/ishares-0-3-month-treasury-bond-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
  },
  ISHARES_SHY: {
    id: 'ishares-shy',
    short: 'iShares SHY',
    title: 'iShares 1-3 Year Treasury Bond ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239452/ishares-13-year-treasury-bond-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
  },
  ISHARES_AGG: {
    id: 'ishares-agg',
    short: 'iShares AGG',
    title: 'iShares Core U.S. Aggregate Bond ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239458/ishares-core-total-us-bond-market-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
  },
  ISHARES_IEF: {
    id: 'ishares-ief',
    short: 'iShares IEF',
    title: 'iShares 7-10 Year Treasury Bond ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239456/ishares-710-year-treasury-bond-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
  },
  ISHARES_TLT: {
    id: 'ishares-tlt',
    short: 'iShares TLT',
    title: 'iShares 20+ Year Treasury Bond ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239454/ishares-20-year-treasury-bond-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
  },
  ISHARES_TIP: {
    id: 'ishares-tip',
    short: 'iShares TIP',
    title: 'iShares TIPS Bond ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239467/ishares-tips-bond-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
  },
  ISHARES_EMB: {
    id: 'ishares-emb',
    short: 'iShares EMB',
    title: 'iShares J.P. Morgan USD Emerging Markets Bond ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239572/ishares-jp-morgan-usd-emerging-markets-bond-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
  },
  NOVEL_INVESTOR: RETURN_SOURCES.NOVEL_INVESTOR,
  DAMODARAN: RETURN_SOURCES.DAMODARAN,
  SP500_TR: RETURN_SOURCES.SP500_TR,
  FRED_CPI: RETURN_SOURCES.FRED_CPI,
  LAZY_BND: {
    id: 'lazyportfolio-bnd',
    short: 'Lazy Portfolio (BND)',
    title:
      'Vanguard Total Bond Market ETF (BND): rendimientos y caídas históricas',
    publisher: 'Lazy Portfolio ETF',
    url: 'https://www.lazyportfolioetf.com/etf/vanguard-total-bond-market-bnd/',
    published: '2026-11-30',
    accessed: '2026-12-06',
    note: 'Agregador de datos. Rendimiento total a fin de mes, en dólares.',
  },
  WIKIPEDIA_DURATION: {
    id: 'wikipedia-duracion',
    short: 'Wikipedia',
    title: 'Duration (finance)',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Duration_(finance)',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Definiciones de duración de Macaulay y duración modificada.',
  },
  WIKIPEDIA_RATINGS: {
    id: 'wikipedia-calificacion-de-bonos',
    short: 'Wikipedia',
    title: 'Bond credit rating',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Bond_credit_rating',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Equivalencia entre escalas y tasas de impago a un año de emisores corporativos calificados por S&P, promedio de 1981 a 2008.',
  },
  FINANCIERO_GRADO_INVERSION: {
    id: 'el-financiero-grado-de-inversion-2026-12',
    short: 'El Financiero',
    title: 'Grado de inversión: qué es y qué le falta a Costa Rica',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/grado-de-inversion-que-es-que-le-falta-a-costa/EEENRY5TNVB6PPQJDROYWNOAHY/story/',
    published: '2026-12-02',
    accessed: '2026-12-06',
    note: 'Calificaciones vigentes de las tres agencias e historia desde 2010.',
  },
  OBSERVADOR_FITCH: {
    id: 'el-observador-fitch-2026-11',
    short: 'El Observador',
    title:
      'Fitch mejora calificación de Costa Rica a BB+ pero advierte presión sobre la deuda',
    publisher: 'El Observador',
    url: 'https://observador.cr/fitch-mejora-calificacion-de-costa-rica-a-bb-pero-advierte-presion-sobre-la-deuda/',
    published: '2026-11-19',
    accessed: '2026-12-06',
    note: 'La mejora se anunció el 18 de noviembre de 2026.',
  },
  OBSERVADOR_SP: {
    id: 'el-observador-sp-2025-10',
    short: 'El Observador',
    title:
      'Calificadora S&P Global mejora la nota de Costa Rica a BB por resultados fiscales y dinamismo exportador',
    publisher: 'El Observador',
    url: 'https://observador.cr/calificadora-sp-global-mejora-la-nota-de-costa-rica-a-bb-por-resultados-fiscales-y-dinamismo-exportador/',
    published: '2025-10',
    accessed: '2026-12-06',
    note: 'La mejora es del 22 de octubre de 2025.',
  },
  DELFINO_SP_2026: {
    id: 'delfino-sp-2026-07',
    short: 'Delfino.cr',
    title: 'S&P mantiene sin cambios la calificación de deuda de Costa Rica',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2026/07/sp-mantiene-sin-cambios-la-calificacion-de-deuda-de-costa-rica',
    published: '2026-07',
    accessed: '2026-12-06',
    note: 'Confirmación del 16 de julio de 2026.',
  },
  OBSERVADOR_MOODYS: {
    id: 'el-observador-moodys-2025-09',
    short: 'El Observador',
    title:
      'Moody’s mejora calificación de Costa Rica a Ba2 y cambia perspectiva a estable',
    publisher: 'El Observador',
    url: 'https://observador.cr/moodys-mejora-calificacion-de-costa-rica-a-ba2-y-cambia-perspectiva-a-estable/',
    published: '2025-09-24',
    accessed: '2026-12-06',
  },
  TC_DELFINO_2018: {
    id: 'delfino-tipo-de-cambio-2018',
    short: 'Delfino.cr',
    title:
      'Colón se depreció casi 7% durante el 2018, tendencia podría continuar durante 2019',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2018/12/colon-se-deprecio-casi-7-durante-el-2018-tendencia-podria-continuar-durante-2019/',
    published: '2018-12-31',
    accessed: '2026-12-06',
  },
  CDP_EL_FINANCIERO: {
    id: 'el-financiero-cdp-colones-2026-08',
    short: 'El Financiero',
    title: 'CDP en colones a agosto: esto pagan 14 entidades',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/cdp-en-colones-a-agosto-esto-pagan-14-entidades/QKZ4IOUXJJHZXOCI2PIXGZ4M4Q/story/',
    published: '2026-08-18',
    accessed: '2026-12-06',
    note: 'Tasa pasiva negociada neta por grupo de entidades al cierre de julio de 2026.',
  },
  CDP_DOLARES_EL_FINANCIERO: {
    id: 'el-financiero-cdp-dolares-2026-08',
    short: 'El Financiero',
    title: 'CDP en dólares a agosto: esto pagan 14 entidades',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/cdp-en-dolares-a-agosto-esto-pagan-14-entidades/FC2MA4U2TRB5LOTERIP27DMYKE/story/',
    published: '2026-08-20',
    accessed: '2026-12-06',
    note: 'Solo se usan los montos mínimos por entidad.',
  },
  CDP_LA_NACION: {
    id: 'la-nacion-cdp-colones-2026-05',
    short: 'La Nación',
    title: 'CDP en colones: conozca cuánto pagan 13 entidades',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/cdp-en-colones-conozca-cuanto-pagan-13-entidades/TDMUZXH7GNDFTL7M6AETHLUAEI/story/',
    published: '2026-05-05',
    accessed: '2026-12-06',
    note: 'La cancelación anticipada depende de cada entidad.',
  },
  BAC_CDP: {
    id: 'bac-cdp',
    short: 'BAC',
    title: 'Certificado de depósito a plazo',
    publisher: 'BAC Credomatic',
    url: 'https://www.baccredomatic.com/es-cr/personas/landing/certificado-de-deposito-plazo',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Plazos, pago de intereses y cancelación anticipada.',
  },
  HACIENDA_TESORO_DIRECTO: {
    id: 'hacienda-tesoro-directo',
    short: 'Hacienda',
    title: 'Tesoro Directo',
    publisher: 'Ministerio de Hacienda',
    url: 'https://www.hacienda.go.cr/docs/TesoroDirecto.pdf',
    published: '2025-09-04',
    accessed: '2026-12-06',
    note: 'Ficha con requisitos, mínimos y condiciones. La fecha es la de las tasas que muestra el documento.',
  },
  BCCR_CENTRAL_DIRECTO: {
    id: 'bccr-central-directo-guia-2026',
    short: 'BCCR, Central Directo',
    title: 'Guía general Central Directo: invertir',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.centraldirecto.fi.cr/Sitio/CentralDirecto/Guias/Guia_del_Inversionista.pdf',
    published: '2026',
    accessed: '2026-12-06',
  },
  SUGEVAL_FONDOS: {
    id: 'sugeval-en-que-invertir',
    short: 'SUGEVAL',
    title: '¿En qué invertir?',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/cr/es/informacion-inversionistas/en-que-invertir.html',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Plazo de reembolso de los fondos de mercado de dinero.',
  },
  POPULAR_SAFI_DIARIO: {
    id: 'popular-safi-rendimientos-2026-05-04',
    short: 'Popular SAFI',
    title: 'Información diaria de fondos de inversión, 4 de mayo de 2026',
    publisher: 'Popular Sociedad de Fondos de Inversión',
    url: 'https://www.bancopopular.fi.cr/wp-content/uploads/2026/05/RENDIMIENTOS-DIARIOS-04-05-2026.pdf',
    published: '2026-05-04',
    accessed: '2026-12-06',
  },
  POPULAR_SAFI_TRIMESTRAL: {
    id: 'popular-safi-informe-2025-t4',
    short: 'Popular SAFI',
    title:
      'Fondo de Inversión Mercado de Dinero Dólares: informe trimestral al 31 de diciembre de 2025',
    publisher: 'Popular Sociedad de Fondos de Inversión',
    url: 'https://www.bancopopular.fi.cr/wp-content/uploads/2026/01/02.-INFORME-TRIMESTRAL-MD.pdf',
    published: '2025-12-31',
    accessed: '2026-12-06',
  },
  BNV_PREGUNTAS: {
    id: 'bnv-preguntas-frecuentes',
    short: 'BNV',
    title: 'Preguntas frecuentes',
    publisher: 'Bolsa Nacional de Valores',
    url: 'https://www.bolsacr.com/inversionistas/preguntas-frecuentes',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026.',
  },
  FINANCIERO_APPS: {
    id: 'el-financiero-apps-para-invertir-2026-07',
    short: 'El Financiero',
    title: 'Cómo funcionan las apps para invertir en Costa Rica',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/como-funcionan-las-apps-para-invertir-en/INQADBFTMJE7FPYKLETB3Y2UQQ/story/',
    published: '2026-07-08',
    accessed: '2026-12-06',
  },
  BCCR_FGD: {
    id: 'bccr-fgd',
    short: 'BCCR, FGD',
    title: 'Fondo de Garantía de Depósitos',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/cr/es/fondo-garantia-depositos.html',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación; el tope y las entidades cubiertas son los que mostraba en diciembre de 2026.',
  },
  FGD_EL_FINANCIERO_2024: {
    id: 'el-financiero-fgd-2024',
    short: 'El Financiero',
    title: '¿Qué es el Fondo de Garantía de Depósitos y cómo…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/que-es-el-fondo-de-garantia-de-depositos-y-como/SDSPBR2EDVDE7KTFPFXMTVAY2A/story/',
    published: '2024-05-22',
    accessed: '2026-12-06',
    note: 'Garantía estatal de los bancos comerciales del Estado.',
  },
  FGD_OBSERVADOR_2021: {
    id: 'el-observador-fgd-2021',
    short: 'El Observador',
    title:
      'Ahorros de costarricenses estarán protegidos hasta ₡6 millones en 41 entidades financieras de Costa Rica',
    publisher: 'El Observador',
    url: 'https://observador.cr/ahorros-de-costarricenses-estaran-protegidos-hasta-6-millones-en-41-entidades-financieras-de-costa-rica/',
    published: '2021-09-30',
    accessed: '2026-12-06',
    note: 'Inicio de la cobertura en 2021; los valores y los fondos de inversión quedan fuera.',
  },
  COOPESERVIDORES_2025: {
    id: 'semanario-coopeservidores-2025',
    short: 'Semanario Universidad',
    title:
      'Resolución de Coopeservidores cerró con una pérdida total de ₡158 mil millones para 5.500 ahorrantes',
    publisher: 'Semanario Universidad',
    url: 'https://semanariouniversidad.com/pais/resolucion-de-coopeservidores-cerro-con-una-perdida-total-de-%c2%a2158-mil-millones-para-5-500-ahorrantes/',
    published: '2025-06-20',
    accessed: '2026-12-06',
  },
  COOPESERVIDORES_2024: {
    id: 'el-financiero-coopeservidores-2024',
    short: 'El Financiero',
    title: 'Coopeservidores: 13 respuestas para entender qué ha…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/coopeservidores-13-respuestas-para-entender-que-ha/GDAAPQZWAREUVD76SAEVK4S524/story/',
    published: '2024-08-08',
    accessed: '2026-12-06',
    note: 'Fechas de la intervención y de los reembolsos; el capital social no está cubierto.',
  },
  DESYFIN: {
    id: 'el-financiero-desyfin-2025',
    short: 'El Financiero',
    title: 'Caso Desyfin: vea cuánto dinero se le devolverá a…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/caso-desyfin-vea-cuanto-dinero-se-le-devolvera-a/F2VL2Y54SRBMFFJ5EZLLEH4NTA/story/',
    published: '2025-07-01',
    accessed: '2026-12-06',
    note: 'Plan de devolución anunciado el 1 de julio de 2025.',
  },
  INFLACION_OCT_2026: {
    id: 'revista-eyn-inflacion-2026-10',
    short: 'Revista E&N',
    title: 'Costa Rica registra una inflación interanual de 0,55% en octubre',
    publisher: 'Revista Estrategia & Negocios',
    url: 'https://www.revistaeyn.com/centroamericaymundo/costa-rica-registra-una-inflacion-interanual-de-055-en-octubre-PM32581835',
    published: '2026-11',
    accessed: '2026-12-06',
    note: 'Dato del INEC publicado el 6 de noviembre de 2026. Prensa: el sitio del INEC no se pudo leer.',
  },
  DELFINO_SUPERINTENDENCIAS: {
    id: 'delfino-superintendencias-2026-02',
    short: 'Delfino.cr',
    title:
      'Superintendencias: el sistema financiero cerró el 2025 con un balance sólido',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2026/02/superintendencias-el-sistema-financiero-cerro-el-2025-con-un-balance-solido',
    published: '2026-02-12',
    accessed: '2026-12-06',
    note: 'Composición de los activos del sistema de pensiones al cierre de 2025.',
  },
  TC_OBSERVADOR_2026: {
    id: 'el-observador-dolar-2026-12-02',
    short: 'El Observador',
    title:
      'Dólar abre diciembre con nuevo mínimo histórico y Monex registra su segundo mayor volumen negociado',
    publisher: 'El Observador',
    url: 'https://observador.cr/dolar-abre-diciembre-con-nuevo-minimo-historico-y-monex-registra-su-segundo-mayor-volumen-negociado/',
    published: '2026-12-02',
    accessed: '2026-12-06',
    note: 'Promedio de Monex del 2 de enero de 2026.',
  },
  LEY_9635: {
    id: 'ley-9635',
    short: 'Ley 9635',
    title:
      'Ley de Fortalecimiento de las Finanzas Públicas, Alcance 202 a La Gaceta',
    publisher: 'Imprenta Nacional',
    url: 'https://www.imprentanacional.go.cr/pub/2018/12/04/ALCA202_04_12_2018.pdf',
    published: '2018-12-04',
    accessed: '2026-12-06',
    note: 'Texto original del capítulo XI de la Ley del Impuesto sobre la Renta. No se revisaron reformas posteriores a esos artículos, salvo la Ley 10381.',
  },
  LEY_10381: {
    id: 'ley-10381',
    short: 'Ley 10381',
    title: 'Ley 10381: modificación a la Ley 7092 del impuesto sobre la renta',
    publisher: 'La Gaceta n.º 180, copia publicada por EY',
    url: 'https://www.ey.com/content/dam/ey-unified-site/ey-com/es-ce/technical/tax/documents/ey-publicacion-ley-10-381.pdf',
    published: '2023-10-02',
    accessed: '2026-12-06',
  },
  KPMG_25796: {
    id: 'kpmg-expediente-25796',
    short: 'KPMG',
    title:
      'Newsflash del 29 de setiembre de 2026: proyecto sobre rentas pasivas de fuente extranjera',
    publisher: 'KPMG Costa Rica',
    url: 'https://kpmg.com/cr/es/insights/2026/09/newsflash-29-sep.html',
    published: '2026-09-29',
    accessed: '2026-12-06',
    note: 'Resumen de un despacho; el texto del proyecto no se leyó.',
  },
  EXPEDIENTE_25796: {
    id: 'delfino-expediente-25796',
    short: 'Delfino.cr',
    title: 'Expediente 25.796: gravamen de rentas pasivas de fuente extranjera',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/asamblea/proyecto/25796',
    published: '2026-09-22',
    accessed: '2026-12-06',
    note: 'En la Comisión de Asuntos Hacendarios, sin dictamen.',
  },
  NACION_25796: {
    id: 'nacion-rentas-pasivas-2026',
    short: 'La Nación',
    title: 'Cómo se cobraría el impuesto a las rentas pasivas',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/como-se-cobraria-el-impuesto-a-las-rentas-pasivas/2F2BL27YZZDVRLWUQWQS5QVNBI/story/',
    published: '2026-09-24',
    accessed: '2026-12-06',
  },
  IRS_PUB_515: {
    id: 'irs-publicacion-515',
    short: 'IRS, Pub. 515',
    title:
      'Publication 515: Withholding of tax on nonresident aliens and foreign entities',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/pub/irs-prior/p515--2026.pdf',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Edición para usar en 2026.',
  },
  IRS_INTERES_EXENTO: {
    id: 'irs-intereses-exentos-no-residentes',
    short: 'IRS, intereses exentos',
    title: 'Nontaxable types of interest income for nonresident aliens',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/nontaxable-types-of-interest-income-for-nonresident-aliens',
    published: '2026-09-16',
    accessed: '2026-12-06',
  },
  IRS_NO_RESIDENTES: {
    id: 'irs-no-residentes',
    short: 'IRS, no residentes',
    title: 'Taxation of nonresident aliens',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/taxation-of-nonresident-aliens',
    published: '2026-02-17',
    accessed: '2026-12-06',
    note: 'Tasa fija de 30% sobre dividendos de fuente estadounidense, salvo tratado.',
  },
  IRS_TRATADOS: {
    id: 'irs-tratados-de-renta',
    short: 'IRS, tratados',
    title: 'United States income tax treaties, A to Z',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/businesses/international-businesses/united-states-income-tax-treaties-a-to-z',
    published: '2026-01-03',
    accessed: '2026-12-06',
    note: 'Irlanda está en la lista; Costa Rica no.',
  },
  IRS_SUCESIONES: {
    id: 'irs-sucesiones-no-residentes',
    short: 'IRS, sucesiones',
    title: 'Some nonresidents with U.S. assets must file estate tax returns',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/some-nonresidents-with-us-assets-must-file-estate-tax-returns',
    published: '2026-11-23',
    accessed: '2026-12-06',
  },
  TAXES_FOR_EXPATS: {
    id: 'taxes-for-expats-impuesto-sucesorio',
    short: 'Taxes for Expats',
    title:
      'Impuesto sucesorio de Estados Unidos para extranjeros no residentes: exención y bienes situados en el país',
    publisher: 'Taxes for Expats',
    url: 'https://www.taxesforexpats.com/articles/non-us-citizens/nonresident-alien-estate-tax-exemption-us-situs-assets.html',
    published: '2026-09-29',
    accessed: '2026-12-06',
    note: 'Firma de asesoría tributaria. Título descrito en español.',
  },
  WISE_BNCR: {
    id: 'wise-transferencias-bncr',
    short: 'Wise',
    title: 'Transferencias internacionales con el Banco Nacional de Costa Rica',
    publisher: 'Wise',
    url: 'https://wise.com/cr/blog/transferencias-internacionales-banco-nacional-costa-rica',
    published: '2024-10-11',
    accessed: '2026-12-06',
    note: 'Fuente secundaria que cita el tarifario del banco, revisado el 11 de octubre de 2024. Sirve solo como referencia del orden de magnitud.',
  },
} satisfies Record<string, Source>

export const TERMS = {
  BONO: {
    id: 'bono',
    term: 'Bono',
    definition:
      'Título de deuda. Quien lo compra le presta plata al emisor a cambio de intereses y de la devolución del principal en una fecha fijada.',
  },
  EMISOR: {
    id: 'emisor',
    term: 'Emisor',
    definition:
      'Gobierno, banco o empresa que pide prestado al emitir un bono y que responde por los pagos.',
  },
  VALOR_FACIAL: {
    id: 'valor-facial',
    term: 'Valor facial',
    definition:
      'Monto que el emisor devuelve al vencimiento, también llamado principal. El precio de un bono se cotiza como porcentaje de ese monto.',
  },
  CUPON: {
    id: 'cupon',
    term: 'Cupón',
    definition:
      'Interés que paga un bono, expresado como porcentaje anual del valor facial. En un bono de tasa fija no cambia desde la emisión.',
  },
  VENCIMIENTO: {
    id: 'vencimiento',
    term: 'Vencimiento',
    definition: 'Fecha en que el emisor devuelve el principal de un bono.',
  },
  RENTA_FIJA: {
    id: 'renta-fija',
    term: 'Renta fija',
    definition:
      'Inversiones con un calendario de pagos pactado de antemano, como bonos y certificados de depósito. Fijo es el pago prometido, no el precio.',
  },
  CDP: {
    id: 'cdp',
    term: 'CDP',
    definition:
      'Certificado de depósito a plazo: la entidad recibe la plata por un plazo fijo y paga un interés pactado.',
  },
  RENDIMIENTO_AL_VENCIMIENTO: {
    id: 'rendimiento-al-vencimiento',
    term: 'Rendimiento al vencimiento',
    definition:
      'Tasa anual que gana quien compra un bono al precio de hoy y lo conserva hasta el final, si el emisor paga todo. En inglés, yield to maturity.',
  },
  DURACION: {
    id: 'duracion',
    term: 'Duración',
    definition:
      'Plazo promedio, ponderado por valor, en que un bono devuelve la plata. Indica cuánto cambia su precio cuando cambian las tasas: cerca de 1% por cada punto de tasa y por cada año de duración.',
  },
  CURVA_DE_RENDIMIENTOS: {
    id: 'curva-de-rendimientos',
    term: 'Curva de rendimientos',
    definition:
      'Rendimientos de los bonos de un mismo emisor ordenados del plazo más corto al más largo.',
  },
  TPM: {
    id: 'tpm',
    term: 'Tasa de Política Monetaria (TPM)',
    definition:
      'Tasa de referencia que fija el Banco Central de Costa Rica para los préstamos a un día entre entidades financieras.',
  },
  TBP: {
    id: 'tbp',
    term: 'Tasa Básica Pasiva (TBP)',
    definition:
      'Promedio de las tasas que pagan las entidades financieras por los depósitos en colones, calculado por el Banco Central.',
  },
  RIESGO_DE_CREDITO: {
    id: 'riesgo-de-credito',
    term: 'Riesgo de crédito',
    definition:
      'Posibilidad de que el emisor de un bono no pague, pague tarde o pague menos de lo pactado.',
  },
  GRADO_DE_INVERSION: {
    id: 'grado-de-inversion',
    term: 'Grado de inversión',
    definition:
      'Calificación de BBB- o superior en la escala de S&P y Fitch, o de Baa3 o superior en la de Moody’s. Por debajo se habla de grado especulativo.',
  },
  DIFERENCIAL: {
    id: 'diferencial-de-credito',
    term: 'Diferencial de crédito',
    definition:
      'Rendimiento adicional que paga un bono sobre uno del Tesoro de plazo parecido. En inglés, spread.',
  },
  BONO_INDEXADO: {
    id: 'bono-indexado',
    term: 'Bono indexado a la inflación',
    definition:
      'Bono cuyo principal se ajusta con un índice de precios. En Estados Unidos se llaman TIPS; en Costa Rica, TUDES.',
  },
  RENDIMIENTO_REAL: {
    id: 'rendimiento-real',
    term: 'Rendimiento real',
    definition:
      'Lo que gana un ahorro o una inversión después de descontar la inflación. Sin ese descuento se llama rendimiento nominal.',
  },
  INFLACION_DE_EQUILIBRIO: {
    id: 'inflacion-de-equilibrio',
    term: 'Inflación de equilibrio',
    definition:
      'Inflación promedio con la que un bono corriente y uno indexado del mismo plazo terminan rindiendo lo mismo. En inglés, breakeven.',
  },
  MERCADO_DE_DINERO: {
    id: 'fondo-de-mercado-de-dinero',
    term: 'Fondo de mercado de dinero',
    definition:
      'Fondo de inversión abierto que compra títulos de muy corto plazo y devuelve la plata en uno o dos días.',
  },
  FGD: {
    id: 'fgd',
    term: 'Fondo de Garantía de Depósitos (FGD)',
    definition:
      'Fondo creado por la Ley 9816 y administrado por el Banco Central. Cubre, hasta un tope por persona y por entidad, los depósitos en las entidades que aportan a él: bancos, financieras, cooperativas de ahorro y crédito y la Caja de ANDE. Las mutuales y el Banhvi quedan fuera.',
  },
  LIQUIDEZ: {
    id: 'liquidez',
    term: 'Liquidez',
    definition:
      'Facilidad para convertir un activo en plata rápido y sin perder valor.',
  },
  ETF: {
    id: 'etf',
    term: 'ETF',
    definition:
      'Fondo cotizado en bolsa (exchange-traded fund): un fondo de inversión cuyas participaciones se compran y se venden en una bolsa como si fueran acciones.',
  },
} satisfies Record<string, GlossaryTerm>
