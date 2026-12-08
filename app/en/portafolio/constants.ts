import { FIRST_YEAR, LAST_YEAR } from '@/app/(es)/portafolio/constants'
import type {
  CurrencyFieldId,
  DialFieldId,
  DriftFieldId,
  EntryAssetId,
  EntryFieldId,
  EquityOption,
  MirrorDimension,
  MirrorLevel,
  MirrorQuestion,
  MixPreset,
} from '@/app/(es)/portafolio/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import { RETURN_SOURCES_EN } from '@/lib/data/constants'
import type { AssetKey } from '@/lib/data/types'
import { SHARED_TERMS_EN } from '@/lib/glossary/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import { SHARED_SOURCES_EN } from '@/lib/sources/constants'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'portafolio'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'metas', title: 'First, what the money is for and when' },
  { id: 'reparto', title: 'The split between stocks and bonds sets the ride' },
  {
    id: 'diversificar',
    title: 'Diversifying means holding assets that do not fall alike',
  },
  {
    id: 'balance',
    title: 'You already have a portfolio, and you live in colones',
  },
  { id: 'aportes', title: 'Investing all at once won two times out of three' },
  { id: 'rebalanceo', title: 'Rebalancing puts the risk back where it was' },
  { id: 'conducta', title: 'A written plan holds back costly mistakes' },
  { id: 'repaso', title: 'Review' },
]

/** Names short enough for a chart axis on a phone. */
export const SHORT_LABELS: Record<AssetKey, string> = {
  sp500: 'S&P 500',
  nasdaq100: 'Nasdaq-100',
  world: 'World',
  eafe: 'EAFE',
  em: 'Emerging',
  usAgg: 'Bonds',
  tbill: 'T-bills',
}

/* ── risk mirror ── */

export const MIRROR_QUESTIONS: MirrorQuestion[] = [
  {
    id: 'plazo',
    dimension: 'capacidad',
    prompt: 'When do you expect to need this money?',
    options: [
      { id: 'corto', label: 'In less than 3 years', score: 0 },
      { id: 'medio', label: 'In 3 to 10 years', score: 1 },
      { id: 'largo', label: 'In more than 10 years', score: 2 },
    ],
  },
  {
    id: 'colchon',
    dimension: 'capacidad',
    prompt:
      'If you lost your income tomorrow, how many months of expenses could you cover without touching this money?',
    options: [
      { id: 'poco', label: 'Less than 3 months', score: 0 },
      { id: 'algo', label: '3 to 6 months', score: 1 },
      { id: 'bastante', label: 'More than 6 months', score: 2 },
    ],
  },
  {
    id: 'deudas',
    dimension: 'capacidad',
    prompt:
      'Do you have expensive debts, such as a card balance you carry from one month to the next or a personal loan?',
    options: [
      { id: 'varias', label: 'Yes, several', score: 0 },
      { id: 'una', label: 'One small one', score: 1 },
      { id: 'ninguna', label: 'No', score: 2 },
    ],
  },
  {
    id: 'caida',
    dimension: 'tolerancia',
    prompt:
      'You invest ₡5,000,000 and a year later the statement says ₡3,500,000. What do you do?',
    options: [
      {
        id: 'vende',
        label: 'I sell everything so I don’t lose more',
        score: 0,
      },
      { id: 'parte', label: 'I sell part of it and wait', score: 1 },
      { id: 'sigue', label: 'I don’t sell and I stick to the plan', score: 2 },
    ],
  },
  {
    id: 'experiencia',
    dimension: 'tolerancia',
    prompt:
      'Have you already been through a fall like that with your own money invested?',
    options: [
      { id: 'vendio', label: 'Yes, and I sold', score: 0 },
      { id: 'nunca', label: 'It has never happened to me', score: 1 },
      { id: 'aguanto', label: 'Yes, and I didn’t sell', score: 2 },
    ],
  },
  {
    id: 'trato',
    dimension: 'tolerancia',
    prompt: 'Which of these ten-year paths costs you the least sleep?',
    options: [
      {
        id: 'calma',
        label: 'Grow a little and see almost no years in the red',
        score: 0,
      },
      {
        id: 'medio',
        label: 'Grow somewhat more and accept a few bad years',
        score: 1,
      },
      {
        id: 'maximo',
        label: 'Aim for the most growth even if one year loses a third',
        score: 2,
      },
    ],
  },
]

export const MIRROR_LEVELS: Record<MirrorLevel, string> = {
  baja: 'Low',
  media: 'Medium',
  alta: 'High',
}

export const MIRROR_DIMENSIONS: Record<MirrorDimension, string> = {
  capacidad: 'Capacity',
  tolerancia: 'Tolerance',
}

export const MIRROR_HINTS: Record<MirrorDimension, string> = {
  capacidad: 'Time frame, cushion and debts',
  tolerancia: 'Reaction, experience and preference',
}

export const MIRROR_TEXTS = {
  pending:
    'Answer the six questions. The result only describes what you answered and does not recommend any allocation.',
  capacityShort:
    'Your nerve for sitting through falls goes beyond what your situation allows. With little time, a thin cushion or expensive debts, a fall can force you to sell at the worst moment even if you are willing to wait. When the two measures disagree, the lower one rules.',
  willingnessShort:
    'Your situation could withstand bigger falls than you say you tolerate. In practice the lower measure rules: an allocation you cannot bear to watch fall ends up sold at the worst moment. The price of taking less risk is a lower expected return over the long run.',
  bothLow:
    'Your answers describe little room to watch the money fall, both because of your situation and because of your temperament. A sharp fall in stocks could come when the money is needed or when you have nothing to wait it out with. The trade-off you express is protecting the amount before growing it.',
  bothMedium:
    'Your answers describe a middle ground: some time and some cushion, and a willingness to see a few bad years without selling. The trade-off you express is accepting moderate falls in exchange for growing more than with fixed income alone.',
  bothHigh:
    'A long time frame, a cushion and the nerve to hold on: your answers describe someone who accepts sharp falls in exchange for a higher expected return. That trade-off includes years in which the balance drops by a third or more.',
  untested:
    ' You have not yet been through a fall with your own money, so your answer about what you would do is a guess until it happens to you.',
}

/* ── shares and bonds dial ── */

export const EQUITY_OPTIONS: EquityOption[] = [
  { value: 'sp500', label: 'S&P 500' },
  { value: 'world', label: 'MSCI World' },
]

export const DIAL_FIELDS: SliderDefinition<DialFieldId>[] = [
  {
    id: 'shares',
    label: 'Stocks in the mix (the rest goes to bonds)',
    min: 0,
    max: 100,
    step: 10,
    initial: 60,
    format: 'number',
  },
]

export const DIAL_RETURN_SERIES: ChartSeries[] = [
  { key: 'rendimiento', label: 'Annualised return', color: 'bull' },
]

export const DIAL_FALL_SERIES: ChartSeries[] = [
  { key: 'peor', label: 'Worst calendar year', color: 'bear' },
]

export const DIAL_SOURCES: Source[] = [
  RETURN_SOURCES_EN.SP500_TR,
  RETURN_SOURCES_EN.MSCI_WORLD,
  RETURN_SOURCES_EN.NOVEL_INVESTOR,
  RETURN_SOURCES_EN.FRED_CPI,
]

/* ── allocation builder ── */

/** Mixes that show how the mechanics work. None is a suggestion. */
export const MIX_PRESETS: MixPreset[] = [
  {
    id: 'regiones',
    label: 'Three regions and bonds',
    weights: {
      sp500: 35,
      nasdaq100: 0,
      world: 0,
      eafe: 20,
      em: 10,
      usAgg: 30,
      tbill: 5,
    },
  },
  {
    id: 'mundo-bonos',
    label: '60% world, 40% bonds',
    weights: {
      sp500: 0,
      nasdaq100: 0,
      world: 60,
      eafe: 0,
      em: 0,
      usAgg: 40,
      tbill: 0,
    },
  },
  {
    id: 'solo-sp500',
    label: 'S&P 500 only',
    weights: {
      sp500: 100,
      nasdaq100: 0,
      world: 0,
      eafe: 0,
      em: 0,
      usAgg: 0,
      tbill: 0,
    },
  },
  {
    id: 'iguales',
    label: 'Equal parts',
    weights: {
      sp500: 15,
      nasdaq100: 15,
      world: 14,
      eafe: 14,
      em: 14,
      usAgg: 14,
      tbill: 14,
    },
  },
  {
    id: 'bonos-letras',
    label: 'Half bonds, half bills',
    weights: {
      sp500: 0,
      nasdaq100: 0,
      world: 0,
      eafe: 0,
      em: 0,
      usAgg: 50,
      tbill: 50,
    },
  },
]

export const INITIAL_PRESET = MIX_PRESETS[0]

export const BUILDER_SERIES: ChartSeries[] = [
  { key: 'mezcla', label: 'Your mix', color: 'signal', kind: 'area' },
  {
    key: 'inflacion',
    label: 'What US inflation required',
    color: 'muted',
    dashed: true,
  },
]

export const BUILDER_SOURCES: Source[] = Object.values(RETURN_SOURCES_EN)

export const CORRELATION_SERIES: ChartSeries[] = [
  {
    key: 'correlacion',
    label: 'Correlation with the S&P 500',
    color: 'signal',
  },
]

/* ── currency lens ── */

/**
 * The starting values replay a real case, rounded to the sliders' steps: the
 * S&P 500 with dividends from the end of 2022 to the end of 2025, bought at
 * the MONEX close of 2022 and valued at the rate of 2 January 2026.
 */
export const CURRENCY_FIELDS: SliderDefinition<CurrencyFieldId>[] = [
  {
    id: 'dollarReturn',
    label: 'Cumulative return in dollars',
    min: -0.6,
    max: 1.5,
    step: 0.01,
    initial: 0.86,
    format: 'signed-percent',
  },
  {
    id: 'buyRate',
    label: 'Exchange rate when buying the dollars',
    min: 400,
    max: 700,
    step: 1,
    initial: 597,
    format: 'colones',
  },
  {
    id: 'sellRate',
    label: 'Exchange rate when converting back to colones',
    min: 400,
    max: 700,
    step: 1,
    initial: 497,
    format: 'colones',
  },
]

export const CURRENCY_SERIES: ChartSeries[] = [
  { key: 'valor', label: 'Change', color: 'signal' },
]

/* ── lump sum or instalments ── */

export const ENTRY_ASSETS: ChoiceOption<EntryAssetId>[] = [
  { value: 'sp500', label: 'S&P 500' },
  { value: 'world', label: 'MSCI World' },
  { value: 'em', label: 'MSCI Emerging Markets' },
]

export const ENTRY_FIELDS: SliderDefinition<EntryFieldId>[] = [
  {
    id: 'start',
    label: 'Year the money becomes available',
    min: FIRST_YEAR,
    max: LAST_YEAR - 1,
    step: 1,
    initial: 2007,
    format: 'year',
  },
  {
    id: 'parts',
    label: 'Years over which to invest in equal parts',
    min: 2,
    max: 6,
    step: 1,
    initial: 3,
    format: 'years',
  },
]

export const ENTRY_PATH_SERIES: ChartSeries[] = [
  { key: 'unico', label: 'Lump sum', color: 'signal' },
  { key: 'partes', label: 'In instalments', color: 'alt' },
]

export const ENTRY_BAR_SERIES: ChartSeries[] = [
  { key: 'ventaja', label: 'Lump-sum advantage', color: 'signal' },
]

export const ENTRY_SOURCES: Source[] = [
  RETURN_SOURCES_EN.SP500_TR,
  RETURN_SOURCES_EN.MSCI_WORLD,
  RETURN_SOURCES_EN.MSCI_ACWI,
  RETURN_SOURCES_EN.NOVEL_INVESTOR,
  RETURN_SOURCES_EN.DAMODARAN,
]

/* ── rebalancing ── */

export const DRIFT_FIELDS: SliderDefinition<DriftFieldId>[] = [
  {
    id: 'target',
    label: 'Stocks at the start (the rest goes to bonds)',
    min: 10,
    max: 90,
    step: 5,
    initial: 60,
    format: 'number',
  },
  {
    id: 'start',
    label: 'Start year',
    min: FIRST_YEAR,
    max: LAST_YEAR - 9,
    step: 1,
    initial: FIRST_YEAR,
    format: 'year',
  },
]

export const DRIFT_WEIGHT_SERIES: ChartSeries[] = [
  { key: 'sinTocar', label: 'Left alone', color: 'signal', kind: 'area' },
  {
    key: 'objetivo',
    label: 'Rebalanced every January',
    color: 'muted',
    dashed: true,
  },
]

export const DRIFT_BALANCE_SERIES: ChartSeries[] = [
  { key: 'sinTocar', label: 'Left alone', color: 'signal' },
  { key: 'rebalanceado', label: 'Rebalanced every January', color: 'alt' },
]

export const DRIFT_SOURCES: Source[] = [
  RETURN_SOURCES_EN.SP500_TR,
  RETURN_SOURCES_EN.MSCI_WORLD,
  RETURN_SOURCES_EN.NOVEL_INVESTOR,
]

/* ── what a yearly cost takes ── */

export const COST_COLUMNS: CompareColumn[] = [
  { id: 'saldo', label: 'Balance after 30 years' },
  { id: 'merma', label: 'Compared with paying no cost' },
]

/* ── tables ── */

export const BALANCE_COLUMNS: CompareColumn[] = [
  { id: 'moneda', label: 'What currency it is in' },
  { id: 'parecido', label: 'What it resembles' },
  { id: 'aporte', label: 'What it adds to the whole' },
]

export const BALANCE_ROWS: CompareRow[] = [
  {
    id: 'rop',
    label: 'ROP',
    cells: {
      moneda: 'Colones, with part invested abroad',
      parecido: 'A mixed fund whose securities you do not pick one by one',
      aporte:
        'Costa Rican public-sector securities and a share in international markets.',
    },
  },
  {
    id: 'ivm',
    label: 'Pension from la Caja',
    cells: {
      moneda: 'Colones',
      parecido: 'An income for life',
      aporte:
        'A future income that does not rise or fall with the stock market.',
    },
  },
  {
    id: 'casa',
    label: 'Your own home',
    cells: {
      moneda: 'Colones or dollars, depending on how it is sold or rented out',
      parecido: 'A single large asset that cannot be sold in pieces',
      aporte: 'Saves the rent and concentrates a lot of wealth at one address.',
    },
  },
  {
    id: 'salario',
    label: 'Salary',
    cells: {
      moneda: 'Colones or dollars, depending on the employer',
      parecido: 'A bond that pays every month for as long as the job lasts',
      aporte: 'The more stable it is, the more falls the rest can withstand.',
    },
  },
  {
    id: 'deudas',
    label: 'Debts',
    cells: {
      moneda: 'Colones or dollars',
      parecido: 'An investment in reverse, with a certain cost',
      aporte:
        'Paying off a debt is the same as earning its interest rate with no risk. If it is in dollars and the salary is in colones, it adds currency risk.',
    },
  },
  {
    id: 'ahorros',
    label: 'Savings account and certificates of deposit',
    cells: {
      moneda: 'Colones or dollars',
      parecido: 'Cash and short-term fixed income',
      aporte: 'The emergency fund and the money with a date coming up soon.',
    },
  },
]

export const POLICY_COLUMNS: CompareColumn[] = [
  { id: 'pregunta', label: 'What it puts in writing' },
  { id: 'ejemplo', label: 'How it is worded (made-up example)' },
]

export const POLICY_ROWS: CompareRow[] = [
  {
    id: 'meta',
    label: 'Goal and currency',
    cells: {
      pregunta:
        'What the money is for, how much is needed and in which currency it will be spent.',
      ejemplo: 'Top up the pension from 2050 onward, in colones.',
    },
  },
  {
    id: 'plazo',
    label: 'Time frame',
    cells: {
      pregunta: 'When the money starts to come out.',
      ejemplo: '24 years to go. Nothing comes out before then.',
    },
  },
  {
    id: 'reparto',
    label: 'Target allocation',
    cells: {
      pregunta:
        'What percentage goes to each asset class and what counts toward the total.',
      ejemplo:
        '70% in stocks from around the world and 30% in bonds. The ROP and the house are noted separately.',
    },
  },
  {
    id: 'aportes',
    label: 'Contributions',
    cells: {
      pregunta: 'How much goes in, how often and through which channel.',
      ejemplo: '$150 on payday, every month.',
    },
  },
  {
    id: 'rebalanceo',
    label: 'Rebalancing',
    cells: {
      pregunta: 'When and how to return to the allocation.',
      ejemplo:
        'Every January, or when an asset class drifts 5 points away. First with contributions; selling comes last.',
    },
  },
  {
    id: 'caidas',
    label: 'Falls',
    cells: {
      pregunta: 'What you do if the portfolio falls 30%.',
      ejemplo:
        'I keep contributing the same amount and reread this page before touching anything.',
    },
  },
  {
    id: 'costos',
    label: 'Costs',
    cells: {
      pregunta: 'How much you accept paying in fees each year.',
      ejemplo:
        'No more than 0.3% a year, adding up fund fees and custody fees.',
    },
  },
  {
    id: 'revision',
    label: 'Review',
    cells: {
      pregunta: 'What reasons allow the plan to change.',
      ejemplo:
        'Once a year, or if the goal, the income or the family changes. A news story is not a reason.',
    },
  },
]

/* ── review ── */

export const KEY_POINTS = [
  'A portfolio starts with the goal, the time frame and the currency the money will be spent in, and it counts what you already have: the ROP, a home, a salary and debts.',
  'From 1990 to 2025, the more weight stocks had against bonds, the more the mix returned and the deeper its worst year was.',
  'Diversifying across assets, regions and currencies reduces the damage when a single one fails. It does not prevent years like 2022, when stocks and bonds fell at the same time.',
  'With the money already available, investing it all at once came out ahead about two times out of three in the Vanguard study. Putting part of your salary in every month means investing each amount as soon as it exists.',
  'Rebalancing keeps the risk you chose, and a written plan spares you from deciding in the middle of a fall.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'capacidad',
    prompt:
      'Laura is 28, has a stable job and says she could sit through a 40% fall. The money is for the down payment on a house in two years. What limits the risk that fits in that portfolio?',
    options: [
      { id: 'a', text: 'Her age.' },
      {
        id: 'b',
        text: 'The two-year time frame, which leaves no time to recover from a fall.',
      },
      { id: 'c', text: 'Her tolerance for losses.' },
      { id: 'd', text: 'The historical return of stocks.' },
    ],
    answer: 'b',
    explanation:
      'The nerve to sit through falls does not change the date the money is needed. With two years to go, capacity rules: after a sharp fall, the money may still not have recovered on the day the down payment is due.',
  },
  {
    id: 'correlacion',
    prompt:
      'Two assets have a correlation close to 1. Putting them together in a portfolio…',
    options: [
      { id: 'a', text: 'Eliminates the risk.' },
      {
        id: 'b',
        text: 'Does little to reduce falls, because they rise and fall almost at the same time.',
      },
      { id: 'c', text: 'Doubles the return.' },
      { id: 'd', text: 'Guarantees that one rises when the other falls.' },
    ],
    answer: 'b',
    explanation:
      'Correlation measures how similarly two assets move. Close to 1, they fall together and the mix diversifies little. The relief comes from assets with low correlation, and even those can fall at the same time, as stocks and bonds did in 2022.',
  },
  {
    id: 'colones',
    prompt:
      'A portfolio returned 20% in dollars while the exchange rate fell from ₡600 to ₡480. Measured in colones, the result was…',
    options: [
      { id: 'a', text: 'A 20% gain.' },
      { id: 'b', text: 'A 40% gain.' },
      { id: 'c', text: 'A 4% loss.' },
      { id: 'd', text: 'Neither a gain nor a loss.' },
    ],
    answer: 'c',
    explanation:
      'In colones what counts is the product of the two moves: 1.20 × 480 ÷ 600 = 0.96. The dollar lost 20% against the colón and took the whole gain with it. If the goal is paid in colones, that is the result that matters.',
  },
  {
    id: 'monto-unico',
    prompt:
      'According to the Vanguard study cited in this lesson, with the money already available, investing it all at once rather than spreading it over three months…',
    options: [
      { id: 'a', text: 'Lost almost every time.' },
      { id: 'b', text: 'Came out ahead about two times out of three.' },
      { id: 'c', text: 'Gave exactly the same result.' },
      { id: 'd', text: 'Always won.' },
    ],
    answer: 'b',
    explanation:
      'The lump sum won in 67% of the one-year periods, because markets rose more often than they fell and the money left waiting earned less. Investing in instalments won in the remaining third and did better in the worst cases: whoever chooses it gives up expected return in exchange for a milder worst case.',
  },
  {
    id: 'rebalanceo',
    prompt:
      'A portfolio of 60% stocks and 40% bonds has gone untouched for years, and stocks have risen a lot. Rebalancing it means…',
    options: [
      {
        id: 'a',
        text: 'Selling everything and waiting for a fall to get back in.',
      },
      {
        id: 'b',
        text: 'Selling part of what rose most, or directing contributions to what fell behind, until it is back at 60 and 40.',
      },
      { id: 'c', text: 'Buying more of what rose most.' },
      {
        id: 'd',
        text: 'Replacing the target allocation with the one the market left behind.',
      },
    ],
    answer: 'b',
    explanation:
      'Rebalancing brings the risk back to the chosen level. With the S&P 500 since 1990 it left less money than letting stocks run and, in exchange, it kept the portfolio from ending up with much more risk than planned.',
  },
]

export const SOURCES = {
  ...RETURN_SOURCES_EN,
  LAZYPORTFOLIO_SPY: SHARED_SOURCES_EN.LAZYPORTFOLIO_SPY,
  UBS_YEARBOOK_2026: {
    id: 'ubs-yearbook-2026',
    short: 'UBS',
    title: 'Global Investment Returns Yearbook 2026',
    publisher: 'UBS, with Dimson, Marsh and Staunton (press release)',
    url: 'https://www.ubs.com/global/en/media/display-page-ndp/en-20260303-global-investment-returns-yearbook-2026.html',
    published: '2026-03-03',
    accessed: '2026-12-06',
    note: 'Nominal value at the end of 2025 of one dollar invested in the United States in 1900, returns of developed and emerging markets, and the US share of the world equity market.',
  },
  BESSEMBINDER_2018: {
    id: 'bessembinder-2018',
    short: 'Bessembinder',
    title: 'Do stocks outperform Treasury bills?',
    publisher: 'Journal of Financial Economics, 129(3), 440–457',
    url: 'https://econpapers.repec.org/RePEc:eee:jfinec:v:129:y:2018:i:3:p:440-457',
    published: '2018',
    accessed: '2026-12-06',
    note: 'All US common stocks in the CRSP database, 1926–2016.',
  },
  ROP_LA_NACION: SHARED_SOURCES_EN.LA_NACION_ROP_2025_03,
  ROP_COMISION: SHARED_SOURCES_EN.LA_NACION_COMISION_ROP_2025_11,
  ROP_RENDIMIENTOS: SHARED_SOURCES_EN.POPULAR_PENSIONES_COMPARATIVO_2026_01,
  BAC_PENSION_VOLUNTARIA: SHARED_SOURCES_EN.BAC_PENSION_VOLUNTARIA,
  TC_EL_FINANCIERO_2022: SHARED_SOURCES_EN.EL_FINANCIERO_TIPO_DE_CAMBIO_2022,
  TC_OBSERVADOR_2026: SHARED_SOURCES_EN.EL_OBSERVADOR_DOLAR_2026_12_02,
  TC_DELFINO_2018: SHARED_SOURCES_EN.DELFINO_TIPO_DE_CAMBIO_2018,
  BCCR_IMCE: SHARED_SOURCES_EN.BCCR_IMCE_2026_10,
  VANGUARD_2026: {
    id: 'vanguard-lump-sum-2026',
    short: 'Vanguard',
    title:
      'Lump-sum versus cost averaging: Don’t let the decision become the cost',
    publisher: 'Vanguard Research (Finlay and Zorn)',
    url: 'https://corporate.vanguard.com/content/dam/corp/research/pdf/lump_sum_vs_cost_averaging.pdf',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'MSCI World, 1976–2026, 590 rolling one-year windows.',
  },
  VANGUARD_2023: {
    id: 'vanguard-cost-averaging-2023',
    short: 'Vanguard',
    title: 'Cost averaging: Invest now or temporarily hold your cash?',
    publisher: 'Vanguard Research (Finlay and Zorn)',
    url: 'https://corporate.vanguard.com/content/dam/corp/research/pdf/cost_averaging_invest_now_or_temporarily_hold_your_cash.pdf',
    published: '2023-02',
    accessed: '2026-12-06',
    note: 'MSCI World, 1976–2022, rolling one-year horizons.',
  },
  MORNINGSTAR_GAP: SHARED_SOURCES_EN.MORNINGSTAR_MIND_THE_GAP_2026,
  JPMORGAN_DIAS_2025: {
    id: 'jpmorgan-mejores-dias-2025',
    short: 'J.P. Morgan',
    title: 'Article on the market’s best and worst days (market timing)',
    publisher: 'J.P. Morgan Wealth Management, on chase.com',
    url: 'https://www.chase.com/personal/investments/learning-and-insights/article/market-timing-dangerous-habit',
    published: '2025-04-10',
    accessed: '2026-12-06',
    note: 'The twenty years before publication.',
  },
} satisfies Record<string, Source>

/** The S&P 500 record and the two exchange rates behind the currency lens. */
export const CURRENCY_SOURCES: Source[] = [
  RETURN_SOURCES_EN.SP500_TR,
  SOURCES.TC_EL_FINANCIERO_2022,
  SOURCES.TC_OBSERVADOR_2026,
]

export const TERMS = {
  PORTAFOLIO: {
    id: 'portafolio',
    term: 'Portfolio',
    definition: 'All of a person’s investments, seen as a single whole.',
  },
  HORIZONTE: SHARED_TERMS_EN.HORIZONTE,
  CAPACIDAD_RIESGO: {
    id: 'capacidad-de-riesgo',
    term: 'Risk capacity',
    definition:
      'The loss a person can suffer and still meet their goals. It depends on the time frame, income, debts and the emergency fund.',
  },
  TOLERANCIA_RIESGO: {
    id: 'tolerancia-al-riesgo',
    term: 'Risk tolerance',
    definition:
      'The loss a person can bear without abandoning their plan. It depends on temperament and is only truly known during a fall.',
  },
  ASIGNACION: {
    id: 'asignacion-de-activos',
    term: 'Asset allocation',
    definition:
      'How a portfolio is split among asset classes such as stocks, bonds and cash.',
  },
  VOLATILIDAD: SHARED_TERMS_EN.VOLATILIDAD,
  CAIDA_MAXIMA: SHARED_TERMS_EN.CAIDA_MAXIMA,
  RENDIMIENTO_REAL: SHARED_TERMS_EN.RENDIMIENTO_REAL,
  DIVERSIFICACION: {
    id: 'diversificacion',
    term: 'Diversification',
    definition:
      'Spreading money across different assets, regions and currencies so that the damage from a single one does not decide the result.',
  },
  CORRELACION: SHARED_TERMS_EN.CORRELACION,
  ROP: SHARED_TERMS_EN.ROP,
  APORTES_PERIODICOS: {
    id: 'aportes-periodicos',
    term: 'Periodic contributions',
    definition:
      'Investing fixed amounts at regular intervals. When a sum you already have is spread out this way, it is called dollar-cost averaging.',
  },
  REBALANCEO: {
    id: 'rebalanceo',
    term: 'Rebalancing',
    definition:
      'Bringing a portfolio back to its target allocation by selling part of what rose or directing contributions to what fell behind.',
  },
  BRECHA_COMPORTAMIENTO: SHARED_TERMS_EN.BRECHA_DE_COMPORTAMIENTO,
  POLITICA_INVERSION: {
    id: 'politica-de-inversion',
    term: 'Investment policy',
    definition:
      'A short document in which investors write down their goal, their allocation and their rules before the market puts them to the test.',
  },
} satisfies Record<string, GlossaryTerm>
