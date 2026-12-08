import {
  INFLATION_READINGS as ES_INFLATION_READINGS,
  CURRENCY_EXAMPLE,
  EROSION_EXAMPLE,
  FGD_LIMIT,
  INFLATION_TARGET,
  MONEX_END_2022,
  MONEX_END_2023,
  MONEX_LOW,
  MONEX_PEAK,
  MONEX_START_2026,
} from '@/app/(es)/fundamentos/constants'
import type {
  ActivityCase,
  ActivityOption,
  CurrencyFieldId,
  DollarEntry,
  EmergencyFieldId,
  ErosionFieldId,
  GrowthFieldId,
  InflationReading,
  WaitingFieldId,
} from '@/app/(es)/fundamentos/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import { RETURN_SOURCES_EN } from '@/lib/data/constants'
import type { AssetKey } from '@/lib/data/types'
import {
  formatColones,
  formatPercent,
  formatPrice,
} from '@/lib/format-en/utils'
import { SHARED_TERMS_EN } from '@/lib/glossary/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import { SHARED_SOURCES_EN } from '@/lib/sources/constants'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'fundamentos'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'inflacion', title: 'With inflation, idle money buys less' },
  { id: 'orden', title: 'Investing is the fourth step' },
  { id: 'compuesto', title: 'Time matters more than the rate' },
  { id: 'riesgo', title: 'Return is paid for with risk' },
  { id: 'plazo', title: 'The time horizon decides how much risk fits' },
  {
    id: 'moneda',
    title: 'The dollar is also a risk if you spend in colones',
  },
  {
    id: 'especular',
    title: 'Investing, trading and betting are three different things',
  },
  { id: 'repaso', title: 'Review' },
]

/**
 * Twelve-month change of the IPC at each year end, and October 2026, with
 * English axis labels. The rates are the Spanish edition's.
 */
/** The Spanish readings with English period labels; the rates live there. */
export const INFLATION_READINGS: InflationReading[] = [
  { ...ES_INFLATION_READINGS[0], period: 'Dec 2022' },
  { ...ES_INFLATION_READINGS[1], period: 'Dec 2023' },
  { ...ES_INFLATION_READINGS[2], period: 'Dec 2024' },
  { ...ES_INFLATION_READINGS[3], period: 'Dec 2025' },
  { ...ES_INFLATION_READINGS[4], period: 'Oct 2026' },
]

/** The purchase dates the currency lab compares. */
export const DOLLAR_ENTRIES: DollarEntry[] = [
  {
    id: 'jun-2022',
    label: 'Jun 2022',
    name: 'June 2022',
    rate: MONEX_PEAK.rate,
  },
  {
    id: 'fin-2022',
    label: 'End of 2022',
    name: 'the end of 2022',
    rate: MONEX_END_2022,
  },
  {
    id: 'fin-2023',
    label: 'End of 2023',
    name: 'the end of 2023',
    rate: MONEX_END_2023,
  },
  {
    id: 'ene-2026',
    label: 'Jan 2026',
    name: 'January 2026',
    rate: MONEX_START_2026.rate,
  },
]

/* ── purchasing power ── */

export const EROSION_FIELDS: SliderDefinition<ErosionFieldId>[] = [
  {
    id: 'amount',
    label: 'Money saved',
    min: 100_000,
    max: 10_000_000,
    step: 100_000,
    initial: EROSION_EXAMPLE.amount,
    format: 'colones',
  },
  {
    id: 'years',
    label: 'Time',
    min: 1,
    max: 30,
    step: 1,
    initial: EROSION_EXAMPLE.years,
    format: 'years',
  },
  {
    id: 'inflation',
    label: 'Annual inflation (assumption)',
    min: -0.02,
    max: 0.1,
    step: 0.005,
    initial: INFLATION_TARGET,
    format: 'percent',
  },
  {
    id: 'interest',
    label: 'Account interest (assumption)',
    min: 0,
    max: 0.1,
    step: 0.005,
    initial: 0,
    format: 'percent',
  },
]

export const EROSION_SERIES: ChartSeries[] = [
  {
    key: 'buys',
    label: 'What it buys, in today’s money',
    color: 'signal',
    kind: 'area',
  },
  { key: 'balance', label: 'Account balance', color: 'muted', dashed: true },
]

export const INFLATION_SERIES: ChartSeries[] = [
  { key: 'rate', label: 'Year-on-year inflation', color: 'signal' },
]

/* ── emergency fund ── */

export const EMERGENCY_FIELDS: SliderDefinition<EmergencyFieldId>[] = [
  {
    id: 'expenses',
    label: 'One month of expenses',
    min: 200_000,
    max: 3_000_000,
    step: 25_000,
    initial: 650_000,
    format: 'colones',
  },
  {
    id: 'months',
    label: 'Months you want to cover',
    min: 1,
    max: 12,
    step: 1,
    initial: 6,
    format: 'number',
  },
  {
    id: 'saved',
    label: 'Already set aside',
    min: 0,
    max: 10_000_000,
    step: 50_000,
    initial: 900_000,
    format: 'colones',
  },
  {
    id: 'monthly',
    label: 'You can set aside each month',
    min: 0,
    max: 1_000_000,
    step: 10_000,
    initial: 100_000,
    format: 'colones',
  },
]

export const EMERGENCY_SERIES: ChartSeries[] = [
  { key: 'balance', label: 'Fund so far', color: 'signal', kind: 'area' },
  { key: 'target', label: 'Target', color: 'bull', dashed: true },
]

/* ── compound growth ── */

export const GROWTH_FIELDS: SliderDefinition<GrowthFieldId>[] = [
  {
    id: 'initial',
    label: 'Initial amount',
    min: 0,
    max: 10_000_000,
    step: 100_000,
    initial: 500_000,
    format: 'colones',
  },
  {
    id: 'monthly',
    label: 'Monthly contribution',
    min: 0,
    max: 500_000,
    step: 5_000,
    initial: 50_000,
    format: 'colones',
  },
  {
    id: 'years',
    label: 'Investment period',
    min: 1,
    max: 40,
    step: 1,
    initial: 25,
    format: 'years',
  },
  {
    id: 'rate',
    label: 'Annual return (assumption)',
    min: 0,
    max: 0.12,
    step: 0.005,
    initial: 0.06,
    format: 'percent',
  },
  {
    id: 'inflation',
    label: 'Annual inflation (assumption)',
    min: 0,
    max: 0.08,
    step: 0.005,
    initial: INFLATION_TARGET,
    format: 'percent',
  },
]

export const GROWTH_SERIES: ChartSeries[] = [
  { key: 'balance', label: 'Projected balance', color: 'signal', kind: 'area' },
  { key: 'real', label: 'Balance in today’s money', color: 'btc' },
  {
    key: 'contributed',
    label: 'Amount contributed',
    color: 'muted',
    dashed: true,
  },
]

/* ── the cost of waiting ── */

export const WAITING_FIELDS: SliderDefinition<WaitingFieldId>[] = [
  {
    id: 'monthly',
    label: 'Monthly contribution',
    min: 10_000,
    max: 500_000,
    step: 5_000,
    initial: 50_000,
    format: 'colones',
  },
  {
    id: 'years',
    label: 'Years to the goal',
    min: 5,
    max: 40,
    step: 1,
    initial: 30,
    format: 'years',
  },
  {
    id: 'delay',
    label: 'Wait before starting',
    min: 1,
    max: 20,
    step: 1,
    initial: 10,
    format: 'years',
  },
  {
    id: 'rate',
    label: 'Annual return (assumption)',
    min: 0,
    max: 0.12,
    step: 0.005,
    initial: 0.06,
    format: 'percent',
  },
]

export const WAITING_SERIES: ChartSeries[] = [
  { key: 'early', label: 'Starts today', color: 'signal', kind: 'area' },
  { key: 'late', label: 'Starts later', color: 'bear' },
]

/* ── colones or dollars ── */

export const CURRENCY_FIELDS: SliderDefinition<CurrencyFieldId>[] = [
  {
    id: 'amount',
    label: 'Colones you changed into dollars',
    min: 100_000,
    max: 10_000_000,
    step: 100_000,
    initial: CURRENCY_EXAMPLE,
    format: 'colones',
  },
  {
    // Wide enough to hold the lowest and the highest MONEX average on record.
    id: 'exitRate',
    label: 'Exchange rate when you sell',
    min: 440,
    max: 700,
    step: 1,
    initial: 442,
    format: 'colones',
  },
]

export const CURRENCY_SERIES: ChartSeries[] = [
  { key: 'change', label: 'Gain or loss in colones', color: 'signal' },
]

/* ── risk and horizon ── */

export const RISK_RETURN_COLUMNS: CompareColumn[] = [
  { id: 'nominal', label: 'Annual return' },
  { id: 'real', label: 'After inflation' },
  { id: 'volatility', label: 'Volatility' },
  { id: 'worst', label: 'Worst year' },
  { id: 'losing', label: 'Losing years' },
]

export const RISK_KIND_COLUMNS: CompareColumn[] = [
  { id: 'what', label: 'What it is' },
  { id: 'example', label: 'What it looks like' },
]

export const RISK_KINDS: CompareRow[] = [
  {
    id: 'volatilidad',
    label: 'Volatility',
    cells: {
      what: 'The price rises and falls while you hold the asset.',
      example:
        'The S&P 500 fell 37% in 2008. Whoever sold that year kept the loss; with dividends reinvested, the index had made it back by the end of 2012.',
    },
  },
  {
    id: 'perdida-permanente',
    label: 'Permanent loss',
    cells: {
      what: 'The money does not come back, even if you wait.',
      example:
        'A company that goes bankrupt, a scam, or selling in the middle of a fall and never buying back in.',
    },
  },
  {
    id: 'inflacion',
    label: 'Inflation',
    cells: {
      what: 'The balance stays the same and buys less.',
      example: `At ${formatPercent(INFLATION_TARGET, 0)} a year, a sum kept for ten years without interest buys about a quarter less.`,
    },
  },
  {
    id: 'moneda',
    label: 'Currency',
    cells: {
      what: 'The asset is in one currency and your expenses are in another.',
      example: `A dollar bought at ₡${formatPrice(MONEX_PEAK.rate)} in June 2022 was worth ₡${formatPrice(MONEX_LOW.rate)} on Monex in December 2026.`,
    },
  },
  {
    id: 'liquidez',
    label: 'Liquidity',
    cells: {
      what: 'Not being able to turn the asset into money quickly and without a loss.',
      example:
        'Some CDPs cannot be cancelled before they mature, and others charge a fee to do it. A house can take months to sell.',
    },
  },
  {
    id: 'contraparte',
    label: 'Counterparty',
    cells: {
      what: 'Whoever owes you the money cannot pay you in full or on time.',
      example: `Coopeservidores and Desyfin, taken over by regulators in 2024. Savers with up to ${formatColones(FGD_LIMIT)} waited between three and a half months and a year; those who had more lost part of the excess.`,
    },
  },
]

/** Labels match ASSETS_EN in lib/data/constants. */
export const HORIZON_ASSETS: ChoiceOption<AssetKey>[] = [
  { value: 'sp500', label: 'S&P 500' },
  { value: 'world', label: 'MSCI World' },
  { value: 'em', label: 'MSCI Emerging Markets' },
  { value: 'usAgg', label: 'US bonds' },
]

export const HORIZON_SERIES: ChartSeries[] = [
  { key: 'worst', label: 'Worst period', color: 'bear' },
  { key: 'best', label: 'Best period', color: 'bull' },
]

/* ── investing, trading or a bet ── */

export const ACTIVITY_COLUMNS: CompareColumn[] = [
  { id: 'inversion', label: 'Investing' },
  { id: 'trading', label: 'Trading' },
  { id: 'apuesta', label: 'Betting' },
]

export const ACTIVITY_ROWS: CompareRow[] = [
  {
    id: 'ganancia',
    label: 'Where the gain comes from',
    cells: {
      inversion: 'From what the asset produces: profits, dividends, interest.',
      trading:
        'From the difference between the entry price and the exit price.',
      apuesta: 'From guessing right where the price is going.',
    },
  },
  {
    id: 'plazo',
    label: 'Time horizon',
    cells: {
      inversion: 'Years or decades.',
      trading: 'From minutes to weeks.',
      apuesta: 'Whatever it turns out to be.',
    },
  },
  {
    id: 'resultado',
    label: 'What decides the result',
    cells: {
      inversion:
        'What the assets produce, the costs, and not selling during falls.',
      trading:
        'The method, the size of each position and the discipline to stick to both.',
      apuesta: 'Luck.',
    },
  },
  {
    id: 'costos',
    label: 'Costs',
    cells: {
      inversion: 'Few: you buy and hold.',
      trading: 'Commission and spread on every trade.',
      apuesta: 'The same as trading, without keeping count.',
    },
  },
  {
    id: 'si-sale-mal',
    label: 'If it goes wrong',
    cells: {
      inversion: 'A fall that forces you to wait, sometimes for years.',
      trading:
        'Losses that the plan limits on each trade, although many of them added together can end in the red.',
      apuesta:
        'No limit decided in advance: everything put in can be lost, or more with leverage.',
    },
  },
]

export const ACTIVITY_OPTIONS: ActivityOption[] = [
  { id: 'inversion', label: 'Investment', name: 'an investment' },
  { id: 'trading', label: 'Trading', name: 'trading' },
  { id: 'apuesta', label: 'Bet', name: 'a bet' },
]

export const ACTIVITY_CASES: ActivityCase[] = [
  {
    id: 'fondo-indice',
    text: 'Marta sets aside part of every paycheck for a fund that tracks an index of stocks from all over the world. She plans to use that money in 20 years.',
    answer: 'inversion',
    why: 'The gain she is after comes from the profits of thousands of companies, the time horizon is decades, and the result does not depend on picking the right day to get in.',
  },
  {
    id: 'cripto-aguinaldo',
    text: 'A coworker tells Kevin that a new cryptocurrency is “going up.” Kevin puts his whole aguinaldo (Costa Rica’s mandatory year-end bonus) into it without knowing what it is or when he would sell.',
    answer: 'apuesta',
    why: 'There is no income behind it, no method and no planned exit, and he put in all the money he had. The result depends on luck.',
  },
  {
    id: 'ruptura-con-salida',
    text: 'Diego buys a stock because it went above its high of the past month. He risks 1% of his account, leaves an exit order in place in case the price falls 4%, and writes the trade down in his journal.',
    answer: 'trading',
    why: 'He is after a price difference over days or weeks, with an entry rule, a maximum loss decided in advance and a record. Having a method does not guarantee a profit.',
  },
  {
    id: 'cdp-prima',
    text: 'Laura is going to pay the down payment on a house in a year, and she puts that money in a 12-month CDP at a supervised bank.',
    answer: 'inversion',
    why: 'She lends her money to the institution in exchange for a known interest rate, and the term matches the goal. It is a low-risk investment: it earns little and depends on the institution being able to pay.',
  },
  {
    id: 'apalancado-sin-plan',
    text: 'Andrés opens and closes currency trades from his phone several times a day, with 50-to-1 leverage, whenever he “feels” the price is about to move. He does not keep track of how much he has won or lost.',
    answer: 'apuesta',
    why: 'He uses a trading tool without any of its rules: no method, no set size, no record. At 50 to 1, a 2% move against him wipes out all the money put up as collateral.',
  },
  {
    id: 'promedio-movil',
    text: 'Valeria trades an S&P 500 ETF with a written rule: she buys when the price crosses above its 50-day average and sells when it crosses below it. She puts a small part of her savings into it.',
    answer: 'trading',
    why: 'The instrument is the same one an investor would use, but the gain she is after comes from getting in and out according to the price. There is a rule, there is an exit and the amount is capped.',
  },
  {
    id: 'rop',
    text: 'Sofía leaves her ROP with her pension fund manager, checks the statement twice a year and changes nothing when the balance drops for a month.',
    answer: 'inversion',
    why: 'It is long-term money spread across many instruments. Not reacting to every drop is part of what lets it grow.',
  },
  {
    id: 'dolares-alquiler',
    text: 'Carlos changes next month’s rent money into dollars because “the dollar always goes up,” and plans to change it back in three weeks.',
    answer: 'apuesta',
    why: 'It is money with a due date, moved into another currency because of a belief about the price. In three weeks the exchange rate can go either way, and on the round trip he pays the spread between the buying and the selling price.',
  },
]

/* ── review ── */

export const KEY_POINTS: string[] = [
  `Savings are worth what they can buy. With ${formatPercent(INFLATION_TARGET, 0)} inflation a year, a sum that earns no interest loses about a quarter of its purchasing power in ten years.`,
  'Investing is the fourth step. Before it come spending less than you earn, paying off expensive debt, and having an emergency fund you can draw on quickly and without a loss.',
  'With compound interest, time matters more than the rate. Whoever starts late has to contribute much more or look for returns that bring more risk.',
  'Higher expected return comes with more risk, and risk is more than volatility: it is also permanent loss, inflation, currency, liquidity and counterparty. Your time horizon and the currency of your expenses decide which ones weigh most in your case.',
  'Investing, trading and betting are different activities. In the studies cited, the great majority of people who traded short term lost money, and in US funds the average investor dollar earned less than the funds, largely because of when it went in and out.',
]

// Plain literals only: an answer key must not depend on code that a client
// bundle would keep.
export const QUIZ: QuizQuestion[] = [
  {
    id: 'rendimiento-real',
    prompt:
      'An account pays 2% a year and inflation is 5%. After one year, those savings…',
    options: [
      { id: 'a', text: 'Have fewer colones than at the start.' },
      { id: 'b', text: 'Have more colones, but buy less.' },
      { id: 'c', text: 'Buy exactly the same.' },
      { id: 'd', text: 'Buy 7% more.' },
    ],
    answer: 'b',
    explanation:
      'The balance rises 2% and prices rise 5%. The real return is −2.9%: there are more colones and they go less far. To keep purchasing power, the interest has to be at least equal to inflation.',
  },
  {
    id: 'orden',
    prompt:
      'Daniela has ₡100,000 left over each month. She owes on a card that charges her high interest, and she has no savings. Following the order of the four steps, what does she do with that surplus?',
    options: [
      {
        id: 'a',
        text: 'She invests it in stocks to beat the card’s rate.',
      },
      { id: 'b', text: 'She changes it into dollars while she decides.' },
      {
        id: 'c',
        text: 'She pays down the card, then builds the emergency fund and after that invests.',
      },
      { id: 'd', text: 'She puts it in a two-year CDP.' },
    ],
    answer: 'c',
    explanation:
      'Every colón she pays toward the card stops generating the card’s interest, with a certain result. An investment would have to earn more than that rate, year after year, and that is not assured. The emergency fund comes next, so that an unexpected expense does not force her into debt again.',
  },
  {
    id: 'esperar',
    prompt:
      'Ana and Luis contribute the same amount each month, with an assumed return of 6% a year. Ana starts today and Luis in ten years. In 30 years…',
    options: [
      {
        id: 'a',
        text: 'They will have almost the same, because they contribute the same each month.',
      },
      {
        id: 'b',
        text: 'Luis will have two thirds of what Ana has, because he contributed for two thirds of the time.',
      },
      {
        id: 'c',
        text: 'Luis will have more, because he was spared ten years of falls.',
      },
      {
        id: 'd',
        text: 'Ana will have more than twice as much as Luis, because her first contributions grew for more years.',
      },
    ],
    answer: 'd',
    explanation:
      'Luis contributes two thirds of what Ana contributes and ends up with less than half her balance. The contributions of the first ten years are the ones that spend the longest earning returns on returns. In the example the return is fixed; in a real market, whoever starts late also lives through falls, with fewer years to recover.',
  },
  {
    id: 'moneda',
    prompt:
      'You earn and spend in colones and keep your savings in dollars. If the exchange rate falls from ₡600 to ₡480, your savings…',
    options: [
      { id: 'a', text: 'Cover 20% less spending in colones.' },
      { id: 'b', text: 'Cover 20% more spending in colones.' },
      {
        id: 'c',
        text: 'Are worth the same, because they are still the same dollars.',
      },
      { id: 'd', text: 'Earn the difference as if it were interest.' },
    ],
    answer: 'a',
    explanation:
      'You have the same dollars, but each one changes into fewer colones: 480 divided by 600 is 0.8. Between June 21, 2022 and December 3, 2026, the dollar lost 36.5% of its price in colones on Monex. When the dollar rises, the opposite happens.',
  },
  {
    id: 'garantia',
    prompt:
      'A person has ₡9,000,000 in a CDP at a cooperative that pays into the FGD. The cooperative is taken over by regulators because it cannot pay back its deposits. What best describes what happens to that money?',
    options: [
      {
        id: 'a',
        text: 'They get it all back the next day, because deposits are guaranteed.',
      },
      {
        id: 'b',
        text: 'The guarantee covers ₡6,000,000; the rest depends on what is recovered from the institution, and the payments can take months.',
      },
      {
        id: 'c',
        text: 'They get nothing back, because cooperatives have no guarantee.',
      },
      {
        id: 'd',
        text: 'They get it all back with interest, because the State stands behind any institution.',
      },
    ],
    answer: 'b',
    explanation:
      'The FGD covers up to ₡6,000,000 per person and per institution, of the amount deposited and not of the interest. At Coopeservidores, those who had more than the cap recovered 63.44% of the excess, and payments to the covered savers began three and a half months after the takeover. The State’s additional guarantee applies only to the state-owned commercial banks, BCR and Banco Nacional.',
  },
]

export const SOURCES = {
  NACION_TPM_2026: {
    id: 'la-nacion-tpm-2026-11-28',
    short: 'La Nación',
    title: 'BCCR bajó la TPM, pero advierte que está listo para…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/bccr-bajo-la-tpm-pero-advierte-que-esta-listo-para/5EGHPPUYFZEG5FEIAF6MNJ2QDU/story/',
    published: '2026-11-28',
    accessed: '2026-12-06',
    note: 'Press. The Central Bank’s inflation target: 3%, with a margin of one percentage point up or down.',
  },
  BCCR_IMCE: SHARED_SOURCES_EN.BCCR_IMCE_2026_10,
  INFLACION_2022: {
    id: 'el-financiero-inflacion-2022',
    short: 'El Financiero',
    title: 'Inflación en Costa Rica se desaceleró por cuarto…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/inflacion-en-costa-rica-se-desacelero-por-cuarto/NMPIX7H3NBEPTLXY2CWIKMGEU4/story/',
    published: '2023-01',
    accessed: '2026-12-06',
    note: 'Year-on-year inflation for December 2022, with INEC data. Press: the INEC site could not be read.',
  },
  INFLACION_2023: {
    id: 'delfino-inflacion-2023',
    short: 'Delfino.cr',
    title:
      'Índice de Precios al Consumidor cerró el 2023 con variación negativa de 1,77%',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2024/01/indice-de-precios-al-consumidor-cerro-el-2023-con-variacion-negativa-de-177',
    published: '2024-01',
    accessed: '2026-12-06',
    note: 'With INEC data.',
  },
  INFLACION_2024: {
    id: 'delfino-inflacion-2024',
    short: 'Delfino.cr',
    title: 'Inflación del 2024 cerró en 0,84% según INEC',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2025/01/inflacion-del-2024-cerro-en-084-segun-inec',
    published: '2025-01',
    accessed: '2026-12-06',
  },
  INFLACION_2025: {
    id: 'delfino-inflacion-2025',
    short: 'Delfino.cr',
    title: 'Índice de Precios al Consumidor cerró el 2025 en −1,23%',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2026/01/indice-de-precios-al-consumidor-cerro-el-2025-en-123',
    published: '2026-01',
    accessed: '2026-12-06',
    note: 'With INEC data.',
  },
  EYN_INFLACION: SHARED_SOURCES_EN.REVISTA_EYN_INFLACION_2026_10,
  TC_DELFINO_2018: SHARED_SOURCES_EN.DELFINO_TIPO_DE_CAMBIO_2018,
  TC_EL_FINANCIERO_2022: SHARED_SOURCES_EN.EL_FINANCIERO_TIPO_DE_CAMBIO_2022,
  TC_EL_FINANCIERO_2023: SHARED_SOURCES_EN.EL_FINANCIERO_TIPO_DE_CAMBIO_2023,
  TC_OBSERVADOR_2026: SHARED_SOURCES_EN.EL_OBSERVADOR_DOLAR_2026_12_02,
  TC_LA_NACION_2026: SHARED_SOURCES_EN.LA_NACION_TIPO_DE_CAMBIO_2026_12_05,
  TC_REGIMEN: SHARED_SOURCES_EN.LA_NACION_DOLAR_2026_02_26,
  BCCR_FGD: SHARED_SOURCES_EN.BCCR_FGD,
  OBSERVADOR_FGD_2021: SHARED_SOURCES_EN.EL_OBSERVADOR_FGD_2021,
  FINANCIERO_FGD: SHARED_SOURCES_EN.EL_FINANCIERO_FGD_2024,
  FINANCIERO_COOPESERVIDORES:
    SHARED_SOURCES_EN.EL_FINANCIERO_COOPESERVIDORES_2024,
  SEMANARIO_COOPESERVIDORES: SHARED_SOURCES_EN.SEMANARIO_COOPESERVIDORES_2025,
  FINANCIERO_DESYFIN: SHARED_SOURCES_EN.EL_FINANCIERO_DESYFIN_2025,
  FINANCIERO_CDP_COLONES: SHARED_SOURCES_EN.EL_FINANCIERO_CDP_COLONES_2026_08,
  NACION_CDP_2026: SHARED_SOURCES_EN.LA_NACION_CDP_COLONES_2026_05,
  SUGEVAL_EN_QUE_INVERTIR: SHARED_SOURCES_EN.SUGEVAL_EN_QUE_INVERTIR,
  ROP_LA_NACION: SHARED_SOURCES_EN.LA_NACION_ROP_2025_03,
  ROP_COMISION: SHARED_SOURCES_EN.LA_NACION_COMISION_ROP_2025_11,
  ROP_RENDIMIENTOS: SHARED_SOURCES_EN.POPULAR_PENSIONES_COMPARATIVO_2026_01,
  FCL_BAC: SHARED_SOURCES_EN.BAC_PENSION_OBLIGATORIA,
  MORNINGSTAR_GAP: SHARED_SOURCES_EN.MORNINGSTAR_MIND_THE_GAP_2026,
  CHAGUE_2020: SHARED_SOURCES_EN.CHAGUE_DE_LOSSO_GIOVANNETTI_2020,
  SEBI_2026: SHARED_SOURCES_EN.SEBI_DERIVADOS_2026,
  SP500_TR: RETURN_SOURCES_EN.SP500_TR,
  MSCI_WORLD: RETURN_SOURCES_EN.MSCI_WORLD,
  MSCI_ACWI: RETURN_SOURCES_EN.MSCI_ACWI,
  NOVEL_INVESTOR: RETURN_SOURCES_EN.NOVEL_INVESTOR,
  DAMODARAN: RETURN_SOURCES_EN.DAMODARAN,
  FRED_CPI: RETURN_SOURCES_EN.FRED_CPI,
} satisfies Record<string, Source>

export const TERMS = {
  INFLACION: {
    id: 'inflacion',
    term: 'Inflation',
    definition:
      'A general rise in prices. With inflation, the same amount of money buys less.',
  },
  PODER_DE_COMPRA: {
    id: 'poder-de-compra',
    term: 'Purchasing power',
    definition:
      'The amount of goods and services that a sum of money can pay for.',
  },
  RENDIMIENTO_REAL: SHARED_TERMS_EN.RENDIMIENTO_REAL,
  FONDO_DE_EMERGENCIA: {
    id: 'fondo-de-emergencia',
    term: 'Emergency fund',
    definition:
      'Money set aside for the unexpected, enough for several months of expenses, that can be taken out quickly and without losing value.',
  },
  LIQUIDEZ: SHARED_TERMS_EN.LIQUIDEZ,
  CDP: SHARED_TERMS_EN.CDP,
  FGD: SHARED_TERMS_EN.FGD,
  ROP: SHARED_TERMS_EN.ROP,
  FCL: SHARED_TERMS_EN.FCL,
  INTERES_COMPUESTO: {
    id: 'interes-compuesto',
    term: 'Compound interest',
    definition:
      'Growth in which returns are added to the balance and generate new returns.',
  },
  VOLATILIDAD: SHARED_TERMS_EN.VOLATILIDAD,
  RIESGO_DE_CONTRAPARTE: SHARED_TERMS_EN.RIESGO_DE_CONTRAPARTE,
  HORIZONTE: SHARED_TERMS_EN.HORIZONTE,
  TIPO_DE_CAMBIO: SHARED_TERMS_EN.TIPO_DE_CAMBIO,
  MONEX: SHARED_TERMS_EN.MONEX,
  ESPECULACION: {
    id: 'especulacion',
    term: 'Speculation',
    definition:
      'Buying or selling to profit from a change in price, without counting on what the asset produces. Trading is a form of speculation; without a method or a loss limit, it turns into a bet.',
  },
  DAY_TRADING: SHARED_TERMS_EN.DAY_TRADING,
  APALANCAMIENTO: SHARED_TERMS_EN.APALANCAMIENTO,
} satisfies Record<string, GlossaryTerm>
