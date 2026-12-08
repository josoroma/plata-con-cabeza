import type {
  AfterTaxFieldId,
  CurvePoint,
  CurveShape,
  InflationFieldId,
  PriceFieldId,
  RatingGrade,
  RatingTier,
  ShockFieldId,
  ShockMaturityOption,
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
import { RETURN_SOURCES_EN } from '@/lib/data/constants'
import { SHARED_TERMS_EN } from '@/lib/glossary/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import { SHARED_SOURCES_EN } from '@/lib/sources/constants'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'bonos'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'bono', title: 'A bond is a loan with a schedule' },
  { id: 'precio', title: 'When the rate goes up, the price goes down' },
  { id: 'duracion', title: 'Duration measures how far the price moves' },
  {
    id: 'curva',
    title: 'The central bank sets the short rate; the market sets the rest',
  },
  { id: 'credito', title: 'The rating estimates whether you will be paid' },
  {
    id: 'inflacion',
    title: 'An ordinary bond does not protect you from inflation',
  },
  { id: 'opciones', title: 'The advertised rate is not what you keep' },
  { id: 'repaso', title: 'Review' },
]

/* ── bond maths ── */

export const CASHFLOW_SERIES: ChartSeries[] = [
  { key: 'coupon', label: 'Coupon', color: 'signal' },
  { key: 'principal', label: 'Principal repayment', color: 'bull' },
]

/* ── price and yield lab ── */

export const PRICE_FIELDS: SliderDefinition<PriceFieldId>[] = [
  {
    id: 'coupon',
    label: 'Bond coupon',
    min: 0,
    max: 0.1,
    step: 0.0025,
    initial: 0.04,
    format: 'percent-fine',
  },
  {
    id: 'years',
    label: 'Years to maturity',
    min: 1,
    max: 30,
    step: 1,
    initial: 10,
    format: 'years',
  },
  {
    id: 'marketYield',
    label: 'Yield the market asks for today',
    min: 0,
    max: 0.12,
    step: 0.0025,
    initial: 0.05,
    format: 'percent-fine',
  },
]

/* ── duration shock ── */

export const SHOCK_MATURITIES: ShockMaturityOption[] = [
  { value: 'y5', label: '5 years', years: 5 },
  { value: 'y10', label: '10 years', years: 10 },
  { value: 'y20', label: '20 years', years: 20 },
  { value: 'y30', label: '30 years', years: 30 },
]

/**
 * Defaults echo 2022: a bond bought near the 1.52% the 10-year Treasury
 * yielded on 31 Dec 2021, and the 2.36-point rise to 3.88% a year later.
 */
export const SHOCK_FIELDS: SliderDefinition<ShockFieldId>[] = [
  {
    id: 'rate',
    label: 'Bond yield when you bought it',
    min: 0.005,
    max: 0.08,
    step: 0.0025,
    initial: 0.015,
    format: 'percent-fine',
  },
  {
    id: 'shift',
    label: 'Change in the rate, in percentage points',
    min: -3,
    max: 3,
    step: 0.01,
    initial: 2.36,
    format: 'decimal',
  },
]

export const SHOCK_SERIES: ChartSeries[] = [
  { key: 'change', label: 'Price change', color: 'signal' },
]

/* ── US Treasury curve (FRED, constant maturity, percent) ── */

export const CURVE_POINTS: CurvePoint[] = [
  { key: 'm3', label: '3 months' },
  { key: 'y2', label: '2 years' },
  { key: 'y5', label: '5 years' },
  { key: 'y10', label: '10 years' },
  { key: 'y30', label: '30 years' },
]

/** The Spanish edition's curves with English labels and notes. */
export const YIELD_CURVES: YieldCurve[] = [
  {
    value: 'd2021',
    label: '2021',
    date: '2021-12-31',
    yields: { m3: 0.06, y2: 0.73, y5: 1.26, y10: 1.52, y30: 1.9 },
    fedLow: 0,
    fedHigh: 0.25,
    note: 'The Federal Reserve’s first rate rise was less than three months away, and its rate was close to zero.',
  },
  {
    value: 'd2022',
    label: '2022',
    date: '2022-12-30',
    yields: { m3: 4.42, y2: 4.41, y5: 3.99, y10: 3.88, y30: 3.97 },
    fedLow: 4.25,
    fedHigh: 4.5,
    note: 'The Federal Reserve had raised its rate seven times that year, and short maturities had come to yield more than long ones.',
  },
  {
    value: 'd2023',
    label: '2023',
    date: '2023-12-29',
    yields: { m3: 5.4, y2: 4.23, y5: 3.84, y10: 3.88, y30: 4.03 },
    fedLow: 5.25,
    fedHigh: 5.5,
    note: 'The Federal Reserve’s rate was at the highest point of the cycle, and long maturities yielded quite a bit less than short ones.',
  },
  {
    value: 'd2024',
    label: '2024',
    date: '2024-12-31',
    yields: { m3: 4.37, y2: 4.25, y5: 4.38, y10: 4.58, y30: 4.78 },
    fedLow: 4.25,
    fedHigh: 4.5,
    note: 'Three cuts since September had lowered the short rate by one percentage point. From 3 months to 5 years, everything yielded almost the same.',
  },
  {
    value: 'd2025',
    label: '2025',
    date: '2025-12-31',
    yields: { m3: 3.67, y2: 3.47, y5: 3.73, y10: 4.18, y30: 4.84 },
    fedLow: 3.5,
    fedHigh: 3.75,
    note: 'Three more cuts in 2025 brought short maturities down. The 30-year bond barely moved.',
  },
  {
    value: 'd2026',
    label: 'Dec 3, 2026',
    date: '2026-12-03',
    yields: { m3: 4.34, y2: 4.86, y5: 4.92, y10: 5.08, y30: 5.42 },
    fedLow: 3.75,
    fedHigh: 4,
    note: 'The Federal Reserve raised its rate again in September 2026, and every maturity yielded more than at the end of 2025.',
  },
]

export const CURVE_SERIES: ChartSeries[] = [
  { key: 'yield', label: 'Yield', color: 'signal' },
]

/** Stat text for each curve shape; the ids stay as in the Spanish edition. */
export const CURVE_SHAPE_LABELS: Record<CurveShape, string> = {
  normal: 'Normal',
  plana: 'Almost flat',
  invertida: 'Inverted',
}

/* ── 2022 and the funds that show duration at work ── */

export const FUND_SERIES: ChartSeries[] = [
  {
    key: 'ytd',
    label: '2026 return through December 3',
    color: 'signal',
  },
]

export const STOCK_FALL_SERIES: ChartSeries[] = [
  { key: 'sp500', label: 'S&P 500', color: 'bear' },
  { key: 'usAgg', label: 'US bonds', color: 'signal' },
]

/* ── credit ── */

/** The Spanish edition's rating scale with English tier names. */
export const RATING_TIERS: RatingTier[] = [
  {
    id: 'aaa',
    name: 'Highest quality',
    grade: 'inversion',
    bucket: 'AAA',
    defaultRate: 0,
    notches: [{ id: 'aaa', sp: 'AAA', moodys: 'Aaa' }],
  },
  {
    id: 'aa',
    name: 'High quality',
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
    name: 'Upper medium quality',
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
    name: 'Lower medium quality',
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
    name: 'Speculative',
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
    name: 'Highly speculative',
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
    name: 'High risk or close to default',
    grade: 'especulativo',
    bucket: 'CCC to C',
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
    name: 'Default',
    grade: 'impago',
    bucket: 'D',
    defaultRate: null,
    notches: [{ id: 'd', sp: 'D', moodys: null }],
  },
]

/** Stat text for each grade; the ids stay as in the Spanish edition. */
export const GRADE_LABELS: Record<RatingGrade, string> = {
  inversion: 'Investment grade',
  especulativo: 'Speculative grade',
  impago: 'Default',
}

/* ── inflation ── */

export const INFLATION_FIELDS: SliderDefinition<InflationFieldId>[] = [
  {
    id: 'inflation',
    label: 'Average US inflation over the next 10 years (assumption)',
    min: 0,
    max: 0.08,
    step: 0.0025,
    initial: 0.03,
    format: 'percent-fine',
  },
]

/* ── the local and foreign menu ── */

export const LOCAL_MENU_COLUMNS: CompareColumn[] = [
  { id: 'cdp', label: 'CDP' },
  { id: 'tesoro', label: 'Tesoro Directo' },
  { id: 'dinero', label: 'Money market fund' },
  { id: 'puesto', label: 'Bonds through a puesto de bolsa' },
]

export const LOCAL_MENU_ROWS: CompareRow[] = [
  {
    id: 'rendimiento',
    label: 'Yield and date',
    cells: {
      cdp: '12-month average in September 2026: 5.7% in colones and 4.7% in dollars, before tax.',
      tesoro:
        'Fixed rate from 360 to 1,079 days as of August 31, 2026: 5.63% in colones and 5.21% in dollars, before tax.',
      dinero:
        'One example fund, last 12 months to May 4, 2026: 2.26% in colones and 2.52% in dollars.',
      puesto:
        'Hacienda auction in colones, last week of April 2026: 6.23% at 5 years and 6.55% at 7 years.',
    },
  },
  {
    id: 'impuesto',
    label: 'Tax',
    cells: {
      cdp: 'The entity withholds 15% of the interest.',
      tesoro: 'Hacienda withholds 15% of the interest.',
      dinero:
        'The fund pays the tax internally; you do not pay it again on that part.',
      puesto:
        'Whoever pays the interest withholds 15%. A gain when you sell also pays 15%.',
    },
  },
  {
    id: 'liquidez',
    label: 'Getting out before the term',
    cells: {
      cdp: 'Depends on the entity: some do not allow it and others charge a penalty.',
      tesoro:
        'It is not traded on the exchange. Early withdrawal is at the issuer’s discretion.',
      dinero: 'Pays the money back within two days at most.',
      puesto:
        'It can be sold on the Bolsa Nacional de Valores (Costa Rica’s stock exchange), at the price a buyer offers that day.',
    },
  },
  {
    id: 'minimo',
    label: 'Minimum',
    cells: {
      cdp: 'From ₡10,000 or $100, depending on the entity (August 2026).',
      tesoro: '₡250,000 or $1,000, plus a firma digital (digital signature).',
      dinero: '$100 in that fund; from $1 in some apps.',
      puesto:
        'The Bolsa Nacional de Valores mentions about $150,000 to invest through a puesto de bolsa.',
    },
  },
  {
    id: 'moneda',
    label: 'Currency',
    cells: {
      cdp: 'Colones or dollars.',
      tesoro: 'Colones or dollars.',
      dinero: 'Colones or dollars, depending on the fund.',
      puesto: 'Mostly colones and dollars.',
    },
  },
  {
    id: 'emisor',
    label: 'Who owes you',
    cells: {
      cdp: 'The bank, cooperative, finance company or mutual. The FGD covers up to ₡6,000,000 of principal per person and entity, except at mutuals; state-owned banks also carry the state’s guarantee.',
      tesoro: 'The Ministerio de Hacienda.',
      dinero:
        'The issuers of the securities the fund buys. The FGD does not cover it.',
      puesto:
        'Mostly the public sector: 92.8% of what traded on the exchange in September 2026. The FGD does not cover securities.',
    },
  },
]

export const FOREIGN_MENU_COLUMNS: CompareColumn[] = [
  { id: 'tesoro', label: 'US Treasury bonds, held directly' },
  { id: 'letras', label: 'Treasury bill ETF (SGOV)' },
  { id: 'agregado', label: 'Aggregate bond ETF (AGG)' },
]

export const FOREIGN_MENU_ROWS: CompareRow[] = [
  {
    id: 'rendimiento',
    label: 'Yield and date',
    cells: {
      tesoro: 'As of December 3, 2026: 3-month bill 4.34%; 10-year bond 5.08%.',
      letras:
        'Yield to maturity of 4.13% as of December 3, 2026. Cost of 0.09% a year.',
      agregado:
        'Yield to maturity of 5.44% as of December 3, 2026. Cost of 0.03% a year.',
    },
  },
  {
    id: 'impuesto',
    label: 'Tax in the US',
    cells: {
      tesoro:
        'No withholding for a nonresident who has handed in form W-8BEN, under the portfolio interest exemption.',
      letras:
        'The broker withholds 30% of the part of each distribution that the fund does not designate as interest-related dividends.',
      agregado:
        'The broker withholds 30% of the part of each distribution that the fund does not designate as interest-related dividends.',
    },
  },
  {
    id: 'costa-rica',
    label: 'Tax in Costa Rica',
    cells: {
      tesoro:
        'Under current law, an individual pays no tax on foreign-source interest. Bill 25.796 would change that.',
      letras: 'Same as bonds held directly.',
      agregado: 'Same as bonds held directly.',
    },
  },
  {
    id: 'sucesion',
    label: 'US estate tax',
    cells: {
      tesoro:
        'They do not count as US assets for that tax, because their interest qualifies as portfolio interest.',
      letras:
        'They count as US assets: if they exceed $60,000 at death, the executor has to file the estate tax return there.',
      agregado:
        'They count as US assets: if they exceed $60,000 at death, the executor has to file the estate tax return there.',
    },
  },
  {
    id: 'liquidez',
    label: 'Getting out before the term',
    cells: {
      tesoro: 'Can be sold before maturity, at that day’s price.',
      letras:
        'Sold on the exchange any business day. With a duration of 0.11 years, its price barely moves.',
      agregado:
        'Sold on the exchange any business day. With a duration of 5.72 years, its price does move with rates.',
    },
  },
  {
    id: 'acceso',
    label: 'Access',
    cells: {
      tesoro:
        'An account with a broker abroad or a local platform that offers them. Sending the money abroad has a cost.',
      letras: 'An account with a broker abroad.',
      agregado: 'An account with a broker abroad.',
    },
  },
  {
    id: 'emisor',
    label: 'Who owes you',
    cells: {
      tesoro: 'The US government, in dollars.',
      letras: 'The US government, in dollars.',
      agregado:
        '13,478 investment-grade bonds, 46.64% of them from the Treasury, in dollars.',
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
    label: 'Amount in dollars',
    min: 1000,
    max: 100_000,
    step: 1000,
    initial: 10_000,
    format: 'dollars',
  },
  {
    id: 'months',
    label: 'Term in months',
    min: 1,
    max: 24,
    step: 1,
    initial: 3,
    format: 'number',
  },
  {
    id: 'cdpRate',
    label: 'Yearly rate of the dollar CDP',
    min: 0.004,
    max: 0.08,
    step: 0.0002,
    initial: 0.028,
    format: 'percent-fine',
  },
  {
    id: 'treasuryRate',
    label: 'Yearly Treasury rate at the same term',
    min: 0.004,
    max: 0.08,
    step: 0.0002,
    initial: 0.0434,
    format: 'percent-fine',
  },
  {
    id: 'withholding',
    label: 'Withholding on the CDP interest',
    min: 0,
    max: 0.15,
    step: 0.01,
    initial: 0.15,
    format: 'percent',
  },
  {
    id: 'costs',
    label: 'Transfers and fees to invest abroad (assumption)',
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
    label: 'Current law',
    foreignTax: 0,
    note: 'Under the law in force on December 6, 2026, Costa Rica does not tax an individual’s foreign-source interest.',
  },
  {
    value: 'proyecto',
    label: 'If bill 25.796 were passed',
    foreignTax: 0.15,
    note: 'Hypothetical scenario: bill 25.796 would tax that interest at 15%. As of December 6, 2026 it was still in committee, with no committee report.',
  },
]

export const AFTER_TAX_SERIES: ChartSeries[] = [
  {
    key: 'gross',
    label: 'Interest before taxes and costs',
    color: 'muted',
  },
  { key: 'net', label: 'What you keep', color: 'signal' },
]

/** Small counts written out in prose. */
export const COUNT_WORDS = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
]

/* ── review ── */

export const KEY_POINTS = [
  'A bond is a loan with an issuer, a principal, a coupon and a maturity. The CDP is its local relative, although you usually have to wait until maturity to get the money back.',
  'Price and yield move in opposite directions, and duration estimates by how much: about 1% of price for each point of rate and each year of duration. A bond held to maturity returns its face value if the issuer pays; a bond fund never matures.',
  'The central bank sets the very short-term rate and the market sets the rest. When inflation rises, as in 2022, rates rise and an ordinary bond loses price and purchasing power; an inflation-linked bond such as TIPS or TUDES adjusts its principal with inflation.',
  'A rating estimates the risk of default. As of December 6, 2026, all three agencies placed Costa Rica at speculative grade, one or two notches below investment grade.',
  'To compare options, use the yield after taxes and costs, and then look at what that figure does not tell you: who owes you, in which currency you are paid and whether you can get out before the term ends.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'tasa-sube',
    prompt:
      'You hold a bond with a 4% coupon, and market rates for similar bonds rise to 6%. What happens to the price of your bond?',
    options: [
      { id: 'a', text: 'It rises, because the market now pays more.' },
      {
        id: 'b',
        text: 'It falls, until a new buyer earns close to 6% with it.',
      },
      { id: 'c', text: 'It does not change, because the coupon is fixed.' },
      { id: 'd', text: 'It falls to zero.' },
    ],
    answer: 'b',
    explanation:
      'The coupon does not change, so the only thing that can adjust is the price. It falls until the 4% coupons plus the gain from buying below 100 give the buyer the yield the market offers.',
  },
  {
    id: 'duracion-regla',
    prompt:
      'A bond fund has a duration of 6 years. If rates jump one percentage point at once, you can expect its price to…',
    options: [
      { id: 'a', text: 'Fall by about 6%.' },
      { id: 'b', text: 'Rise by about 6%.' },
      { id: 'c', text: 'Fall by about 1%.' },
      { id: 'd', text: 'Not move if the bonds are Treasuries.' },
    ],
    answer: 'a',
    explanation:
      'The rule of thumb multiplies the duration by the change in rate: 6 times 1 point gives a fall of about 6%. A Treasury issuer makes payment very likely, but it does not fix the price.',
  },
  {
    id: 'curva-invertida',
    prompt: 'What does an inverted yield curve show?',
    options: [
      { id: 'a', text: 'That bonds yield less than inflation.' },
      { id: 'b', text: 'That the issuer lost its investment grade.' },
      {
        id: 'c',
        text: 'That short maturities yield more than long ones.',
      },
      { id: 'd', text: 'That the central bank stopped setting its rate.' },
    ],
    answer: 'c',
    explanation:
      'The curve compares maturities from the same issuer. It is inverted when lending for three months pays more than lending for ten years, as happened with Treasury bonds at the end of 2022 and of 2023.',
  },
  {
    id: 'grado-especulativo',
    prompt:
      'In November 2026, Fitch raised Costa Rica’s rating to BB+. That means the country…',
    options: [
      { id: 'a', text: 'Has investment grade by one notch.' },
      { id: 'b', text: 'Is in default.' },
      {
        id: 'c',
        text: 'Has the same default risk as the US Treasury.',
      },
      {
        id: 'd',
        text: 'Is one notch below investment grade.',
      },
    ],
    answer: 'd',
    explanation:
      'Investment grade ends at BBB-. BB+ is the first notch of speculative grade: the agency sees more risk of default, and the issuer usually pays more to borrow.',
  },
  {
    id: 'cdp-neto',
    prompt:
      'A dollar CDP advertises 4.7% a year and the entity withholds 15% of the interest. How much is left after tax, and what does that figure leave out?',
    options: [
      { id: 'a', text: '4.7% is left; the tax is already included.' },
      {
        id: 'b',
        text: 'About 4.0% is left, and it leaves out the issuer’s risk, the currency and the chance to get out early.',
      },
      { id: 'c', text: '4.7% minus 15 points is left: the rate is negative.' },
      {
        id: 'd',
        text: 'About 4.0% is left, and with that the comparison is complete.',
      },
    ],
    answer: 'b',
    explanation:
      'The withholding takes 15% of the interest, not 15 points: 4.7% times 0.85 gives about 4.0%. That net rate still does not tell you who owes you, in which currency you are paid or whether you can get out before the term ends.',
  },
]

export const SOURCES = {
  FRED_TREASURY: {
    id: 'fred-rendimientos-tesoro',
    short: 'FRED, Treasury',
    title:
      'Treasury constant maturity yields (DGS3MO, DGS2, DGS10, DGS30) and federal funds target range (DFEDTARU, DFEDTARL)',
    publisher: 'Federal Reserve Bank of St. Louis',
    url: 'https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS3MO,DGS2,DGS10,DGS30,DFEDTARU,DFEDTARL',
    published: '2026-12-04',
    accessed: '2026-12-06',
    note: 'Daily series with data through December 3, 2026. The original source is the US Treasury’s daily yield curve.',
  },
  FRED_REAL_AND_CREDIT: {
    id: 'fred-tasas-reales-diferenciales',
    short: 'FRED, real rates and credit',
    title:
      '5-year Treasury yield (DGS5), 10-year real yield (DFII10), breakeven inflation (T10YIE) and ICE BofA spreads (BAMLC0A0CM, BAMLH0A0HYM2)',
    publisher: 'Federal Reserve Bank of St. Louis',
    url: 'https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS3MO,DGS5,DFII10,T10YIE,BAMLC0A0CM,BAMLH0A0HYM2,BAMLEMHBHYCRPIOAS&cosd=2019-12-01&coed=2026-12-06',
    published: '2026-12-04',
    accessed: '2026-12-06',
    note: 'Daily series with data through December 3, 2026.',
  },
  FED_OPEN_MARKET: SHARED_SOURCES_EN.FED_OPERACIONES_MERCADO_ABIERTO,
  FOMC_OCT_2026: {
    id: 'fomc-2026-10-28',
    short: 'FOMC',
    title: 'Federal Reserve issues FOMC statement',
    publisher: 'Board of Governors of the Federal Reserve System',
    url: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm',
    published: '2026-10-28',
    accessed: '2026-12-06',
  },
  BCCR_TPM: SHARED_SOURCES_EN.BCCR_TPM_2026_11,
  NACION_TPM_2024: {
    id: 'la-nacion-tpm-2024-03',
    short: 'La Nación',
    title: 'Banco Central reduce Tasa de Política Monetaria',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/politica-economica/banco-central-reduce-tasa-de-politica-monetaria-a/RM2AAOIGANGDTFV3EGC4DF56SA/story/',
    published: '2024-03-21',
    accessed: '2026-12-06',
    note: 'Reviews the cycle of increases: from 0.75% in December 2021 to a peak of 9.00% in October 2022.',
  },
  DELFINO_TPM_NOV_2026: {
    id: 'delfino-tpm-2026-11',
    short: 'Delfino.cr',
    title: 'BCCR reduce la Tasa de Política Monetaria a 2,75%',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2026/11/bccr-reduce-la-tasa-de-politica-monetaria-a-2-75',
    published: '2026-11-26',
    accessed: '2026-12-06',
    note: 'A lag of about six months between the TPM and the Tasa Básica Pasiva.',
  },
  BCCR_IMCE: SHARED_SOURCES_EN.BCCR_IMCE_2026_10,
  DELFINO_SUBASTA_2026: {
    id: 'delfino-subasta-hacienda-2026-04',
    short: 'Delfino.cr',
    title:
      'Gobierno alcanza un 73% de su meta de captación en el mercado local',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2026/04/gobierno-alcanza-un-73-de-su-meta-de-captacion-en-el-mercado-local',
    published: '2026-04-30',
    accessed: '2026-12-06',
    note: 'Yields from the auction in the last week of April 2026.',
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
  ISHARES_AGG: SHARED_SOURCES_EN.ISHARES_AGG,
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
  NOVEL_INVESTOR: RETURN_SOURCES_EN.NOVEL_INVESTOR,
  DAMODARAN: RETURN_SOURCES_EN.DAMODARAN,
  SP500_TR: RETURN_SOURCES_EN.SP500_TR,
  FRED_CPI: RETURN_SOURCES_EN.FRED_CPI,
  LAZY_BND: SHARED_SOURCES_EN.LAZYPORTFOLIO_BND,
  WIKIPEDIA_DURATION: {
    id: 'wikipedia-duracion',
    short: 'Wikipedia',
    title: 'Duration (finance)',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Duration_(finance)',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Definitions of Macaulay duration and modified duration.',
  },
  WIKIPEDIA_RATINGS: {
    id: 'wikipedia-calificacion-de-bonos',
    short: 'Wikipedia',
    title: 'Bond credit rating',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Bond_credit_rating',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Equivalence between the scales, and one-year default rates of corporate issuers rated by S&P, averaged from 1981 to 2008.',
  },
  FINANCIERO_GRADO_INVERSION: {
    id: 'el-financiero-grado-de-inversion-2026-12',
    short: 'El Financiero',
    title: 'Grado de inversión: qué es y qué le falta a Costa Rica',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/grado-de-inversion-que-es-que-le-falta-a-costa/EEENRY5TNVB6PPQJDROYWNOAHY/story/',
    published: '2026-12-02',
    accessed: '2026-12-06',
    note: 'Current ratings from the three agencies, and their history since 2010.',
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
    note: 'The upgrade was announced on November 18, 2026.',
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
    note: 'The upgrade is dated October 22, 2025.',
  },
  DELFINO_SP_2026: {
    id: 'delfino-sp-2026-07',
    short: 'Delfino.cr',
    title: 'S&P mantiene sin cambios la calificación de deuda de Costa Rica',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2026/07/sp-mantiene-sin-cambios-la-calificacion-de-deuda-de-costa-rica',
    published: '2026-07',
    accessed: '2026-12-06',
    note: 'Affirmation of July 16, 2026.',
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
  TC_DELFINO_2018: SHARED_SOURCES_EN.DELFINO_TIPO_DE_CAMBIO_2018,
  CDP_EL_FINANCIERO: SHARED_SOURCES_EN.EL_FINANCIERO_CDP_COLONES_2026_08,
  CDP_DOLARES_EL_FINANCIERO:
    SHARED_SOURCES_EN.EL_FINANCIERO_CDP_DOLARES_2026_08,
  CDP_LA_NACION: SHARED_SOURCES_EN.LA_NACION_CDP_COLONES_2026_05,
  BAC_CDP: SHARED_SOURCES_EN.BAC_CDP,
  HACIENDA_TESORO_DIRECTO: SHARED_SOURCES_EN.HACIENDA_TESORO_DIRECTO,
  BCCR_CENTRAL_DIRECTO: SHARED_SOURCES_EN.BCCR_CENTRAL_DIRECTO_GUIA_2026,
  SUGEVAL_FONDOS: SHARED_SOURCES_EN.SUGEVAL_EN_QUE_INVERTIR,
  POPULAR_SAFI_DIARIO: {
    id: 'popular-safi-rendimientos-2026-05-04',
    short: 'Popular SAFI',
    title: 'Información diaria de fondos de inversión, 4 de mayo de 2026',
    publisher: 'Popular Sociedad de Fondos de Inversión',
    url: 'https://www.bancopopular.fi.cr/wp-content/uploads/2026/05/RENDIMIENTOS-DIARIOS-04-05-2026.pdf',
    published: '2026-05-04',
    accessed: '2026-12-06',
  },
  POPULAR_SAFI_TRIMESTRAL: SHARED_SOURCES_EN.POPULAR_SAFI_INFORME_2025_T4,
  BNV_PREGUNTAS: SHARED_SOURCES_EN.BNV_PREGUNTAS_FRECUENTES,
  FINANCIERO_APPS: SHARED_SOURCES_EN.EL_FINANCIERO_APPS_PARA_INVERTIR_2026_07,
  BCCR_FGD: SHARED_SOURCES_EN.BCCR_FGD,
  FGD_EL_FINANCIERO_2024: SHARED_SOURCES_EN.EL_FINANCIERO_FGD_2024,
  FGD_OBSERVADOR_2021: SHARED_SOURCES_EN.EL_OBSERVADOR_FGD_2021,
  COOPESERVIDORES_2025: SHARED_SOURCES_EN.SEMANARIO_COOPESERVIDORES_2025,
  COOPESERVIDORES_2024: SHARED_SOURCES_EN.EL_FINANCIERO_COOPESERVIDORES_2024,
  DESYFIN: SHARED_SOURCES_EN.EL_FINANCIERO_DESYFIN_2025,
  INFLACION_OCT_2026: SHARED_SOURCES_EN.REVISTA_EYN_INFLACION_2026_10,
  DELFINO_SUPERINTENDENCIAS: {
    id: 'delfino-superintendencias-2026-02',
    short: 'Delfino.cr',
    title:
      'Superintendencias: el sistema financiero cerró el 2025 con un balance sólido',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2026/02/superintendencias-el-sistema-financiero-cerro-el-2025-con-un-balance-solido',
    published: '2026-02-12',
    accessed: '2026-12-06',
    note: 'Composition of the pension system’s assets at the end of 2025.',
  },
  TC_OBSERVADOR_2026: SHARED_SOURCES_EN.EL_OBSERVADOR_DOLAR_2026_12_02,
  LEY_9635: SHARED_SOURCES_EN.LEY_9635,
  LEY_10381: SHARED_SOURCES_EN.LEY_10381,
  KPMG_25796: SHARED_SOURCES_EN.KPMG_EXPEDIENTE_25796,
  EXPEDIENTE_25796: SHARED_SOURCES_EN.DELFINO_EXPEDIENTE_25796,
  NACION_25796: SHARED_SOURCES_EN.NACION_RENTAS_PASIVAS_2026,
  IRS_PUB_515: SHARED_SOURCES_EN.IRS_PUBLICACION_515,
  IRS_INTERES_EXENTO: SHARED_SOURCES_EN.IRS_INTERESES_EXENTOS_NO_RESIDENTES,
  IRS_NO_RESIDENTES: SHARED_SOURCES_EN.IRS_NO_RESIDENTES,
  IRS_TRATADOS: SHARED_SOURCES_EN.IRS_TRATADOS_DE_RENTA,
  IRS_SUCESIONES: SHARED_SOURCES_EN.IRS_SUCESIONES_NO_RESIDENTES,
  TAXES_FOR_EXPATS: SHARED_SOURCES_EN.TAXES_FOR_EXPATS_IMPUESTO_SUCESORIO,
  WISE_BNCR: SHARED_SOURCES_EN.WISE_TRANSFERENCIAS_BNCR,
} satisfies Record<string, Source>

export const TERMS = {
  BONO: SHARED_TERMS_EN.BONO,
  EMISOR: {
    id: 'emisor',
    term: 'Issuer',
    definition:
      'The government, bank or company that borrows by issuing a bond and is responsible for the payments.',
  },
  VALOR_FACIAL: {
    id: 'valor-facial',
    term: 'Face value',
    definition:
      'The amount the issuer repays at maturity, also called the principal. A bond’s price is quoted as a percentage of that amount.',
  },
  CUPON: {
    id: 'cupon',
    term: 'Coupon',
    definition:
      'The interest a bond pays, stated as a yearly percentage of its face value. In a fixed-rate bond it does not change after issue.',
  },
  VENCIMIENTO: {
    id: 'vencimiento',
    term: 'Maturity',
    definition: 'The date on which the issuer repays a bond’s principal.',
  },
  RENTA_FIJA: {
    id: 'renta-fija',
    term: 'Fixed income',
    definition:
      'Investments with a payment schedule agreed in advance, such as bonds and certificates of deposit. What is fixed is the promised payment, not the price.',
  },
  CDP: SHARED_TERMS_EN.CDP,
  RENDIMIENTO_AL_VENCIMIENTO: {
    id: 'rendimiento-al-vencimiento',
    term: 'Yield to maturity',
    definition:
      'The yearly rate earned by someone who buys a bond at today’s price and holds it to the end, if the issuer pays everything.',
  },
  DURACION: {
    id: 'duracion',
    term: 'Duration',
    definition:
      'The value-weighted average time in which a bond pays the money back. It shows how much its price changes when rates change: about 1% for each point of rate and each year of duration.',
  },
  CURVA_DE_RENDIMIENTOS: {
    id: 'curva-de-rendimientos',
    term: 'Yield curve',
    definition:
      'The yields of one issuer’s bonds, ordered from the shortest maturity to the longest.',
  },
  TPM: SHARED_TERMS_EN.TPM,
  TBP: {
    id: 'tbp',
    term: 'Tasa Básica Pasiva (TBP)',
    definition:
      'The average of the rates financial entities pay on colón deposits, calculated by the Banco Central de Costa Rica.',
  },
  RIESGO_DE_CREDITO: {
    id: 'riesgo-de-credito',
    term: 'Credit risk',
    definition:
      'The chance that a bond’s issuer does not pay, pays late or pays less than agreed.',
  },
  GRADO_DE_INVERSION: {
    id: 'grado-de-inversion',
    term: 'Investment grade',
    definition:
      'A rating of BBB- or higher on the S&P and Fitch scale, or of Baa3 or higher on Moody’s. Below it is speculative grade.',
  },
  DIFERENCIAL: {
    id: 'diferencial-de-credito',
    term: 'Credit spread',
    definition:
      'The extra yield a bond pays over a Treasury bond of similar maturity.',
  },
  BONO_INDEXADO: {
    id: 'bono-indexado',
    term: 'Inflation-linked bond',
    definition:
      'A bond whose principal is adjusted with a price index. In the United States they are called TIPS; in Costa Rica, TUDES.',
  },
  RENDIMIENTO_REAL: SHARED_TERMS_EN.RENDIMIENTO_REAL,
  INFLACION_DE_EQUILIBRIO: {
    id: 'inflacion-de-equilibrio',
    term: 'Breakeven inflation',
    definition:
      'The average inflation at which an ordinary bond and an inflation-linked bond of the same maturity end up yielding the same.',
  },
  MERCADO_DE_DINERO: SHARED_TERMS_EN.FONDO_DE_MERCADO_DE_DINERO,
  FGD: SHARED_TERMS_EN.FGD,
  LIQUIDEZ: SHARED_TERMS_EN.LIQUIDEZ,
  ETF: SHARED_TERMS_EN.ETF,
} satisfies Record<string, GlossaryTerm>
