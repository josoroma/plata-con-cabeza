import { LOCAL_MARKET as LOCAL_MARKET_ES } from '@/app/(es)/mercados-e-indices/constants'
import type {
  DrawdownEpisode,
  DrillRound,
  EntryFieldId,
  EquityKey,
  EquityOption,
  IndexProfile,
  ScaleId,
} from '@/app/(es)/mercados-e-indices/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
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

export const SLUG = 'mercados-e-indices'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'acciones', title: 'A share is a piece of a company' },
  { id: 'indices', title: 'An index is a list with weights' },
  { id: 'sp500', title: 'A committee decides who joins the S&P 500' },
  { id: 'nasdaq100', title: 'The Nasdaq-100 leaves out the banks' },
  {
    id: 'mundo',
    title: 'A world index has two thirds in the United States',
  },
  { id: 'historia', title: 'The average hides very different years' },
  { id: 'entrada', title: 'The entry year changes the story' },
  { id: 'repaso', title: 'Review' },
]

export const SOURCES = {
  SP500_TR: RETURN_SOURCES_EN.SP500_TR,
  NASDAQ100_PRICE: RETURN_SOURCES_EN.NASDAQ100_PRICE,
  MSCI_WORLD: RETURN_SOURCES_EN.MSCI_WORLD,
  MSCI_ACWI: RETURN_SOURCES_EN.MSCI_ACWI,
  NOVEL_INVESTOR: RETURN_SOURCES_EN.NOVEL_INVESTOR,
  FRED_CPI: RETURN_SOURCES_EN.FRED_CPI,
  BCCR_IMCE_OCT_2026: SHARED_SOURCES_EN.BCCR_IMCE_2026_10,
  SPDJI_UMBRALES_2025: {
    id: 'spdji-umbrales-2025',
    short: 'S&P DJI',
    title:
      'S&P Dow Jones Indices Announces Update to S&P Composite 1500 Market Cap Guidelines',
    publisher: 'S&P Dow Jones Indices',
    url: 'https://press.spglobal.com/2025-07-01-S-P-Dow-Jones-Indices-Announces-Update-to-S-P-Composite-1500-Market-Cap-Guidelines',
    published: '2025-07-01',
    accessed: '2026-12-06',
    note: 'Minimum market value to join the S&P 500. S&P reviews the range every quarter.',
  },
  SPDJI_MEGACAP_2026: {
    id: 'spdji-megacap-2026',
    short: 'S&P DJI',
    title:
      'S&P Dow Jones Indices Consultation on Treatment of MegaCap Companies: Results',
    publisher: 'S&P Dow Jones Indices',
    url: 'https://press.spglobal.com/2026-06-04-S-P-Dow-Jones-Indices-Consultation-on-Treatment-of-MegaCap-Companies-Results',
    published: '2026-06-04',
    accessed: '2026-12-06',
    note: 'Goes over the entry requirements and announces that they do not change for the S&P 500.',
  },
  SSGA_SPY: SHARED_SOURCES_EN.SSGA_SPY,
  STOCKANALYSIS_QQQ: SHARED_SOURCES_EN.STOCKANALYSIS_QQQ,
  STOCKANALYSIS_QQQ_CARTERA: {
    id: 'stockanalysis-qqq-cartera',
    short: 'StockAnalysis',
    title: 'Invesco QQQ Trust (QQQ): holdings',
    publisher: 'StockAnalysis',
    url: 'https://stockanalysis.com/etf/qqq/holdings/',
    published: '2026-12-04',
    accessed: '2026-12-06',
    note: 'Holdings of the fund that tracks the Nasdaq-100. An aggregator is used because the Nasdaq documents could not be opened.',
  },
  WEBULL_NASDAQ100: {
    id: 'webull-nasdaq100-reglas',
    short: 'Webull',
    title: 'Nasdaq-100: weighting, annual review and quarterly adjustments',
    publisher: 'Webull',
    url: 'https://www.webull.com/news/15907630781613056',
    published: '2026-11',
    accessed: '2026-12-06',
    note: 'An article that sums up the rules, citing the prospectus of the QQQ fund. Used because the Nasdaq methodology documents could not be opened; the exact percentages of the caps were not confirmed in the methodology in force since May 2026.',
  },
  YAHOO_ENTRADA_RAPIDA: {
    id: 'yahoo-nasdaq100-entrada-rapida',
    short: 'Yahoo Finance',
    title: 'New rule could fast-track SpaceX IPO for Nasdaq index inclusion',
    publisher: 'Yahoo Finance',
    url: 'https://finance.yahoo.com/news/new-rule-could-fast-track-spacex-ipo-for-nasdaq-index-inclusion-172327734.html',
    published: '2026-03-30',
    accessed: '2026-12-06',
    note: 'The Nasdaq-100 fast-entry rule, in force since May 1, 2026. Press source: the Nasdaq methodology documents could not be opened.',
  },
  FOOL_SPACEX: {
    id: 'fool-spacex-nasdaq100',
    short: 'Motley Fool',
    title: 'SpaceX Joins the Nasdaq-100 on July 7',
    publisher: 'The Motley Fool',
    url: 'https://www.fool.com/investing/2026/07/06/spacex-joins-the-nasdaq-100-on-july-7-here-is-what/',
    published: '2026-07-06',
    accessed: '2026-12-06',
    note: 'Entry date, market value and starting weight of SpaceX in the index. Press source.',
  },
  MSCI_EM: SHARED_SOURCES_EN.MSCI_EM_FICHA,
  MSCI_EAFE: {
    id: 'msci-eafe-ficha',
    short: 'MSCI EAFE',
    title: 'MSCI EAFE Index (USD): index factsheet',
    publisher: 'MSCI',
    url: 'https://www.msci.com/documents/10199/822e3d18-16fb-4d23-9295-11bc9e07b8ba',
    published: '2026-11-30',
    accessed: '2026-12-06',
  },
  FTSE_GLOBAL_ALL_CAP: {
    id: 'ftse-global-all-cap-ficha',
    short: 'FTSE Global',
    title: 'FTSE Global All Cap Index: index factsheet',
    publisher: 'FTSE Russell',
    url: 'https://research.ftserussell.com/Analytics/FactSheets/Home/DownloadSingleIssue?issueName=GEISLMS&IsManual=false',
    published: '2026-11-30',
    accessed: '2026-12-06',
  },
  FTSE_DEVELOPED: {
    id: 'ftse-developed-ficha',
    short: 'FTSE Developed',
    title: 'FTSE Developed Index: index factsheet',
    publisher: 'FTSE Russell',
    url: 'https://research.ftserussell.com/Analytics/FactSheets/Home/DownloadSingleIssue?issueName=AWD&IsManual=false',
    published: '2026-11-30',
    accessed: '2026-12-06',
  },
  FTSE_EMERGING: {
    id: 'ftse-emerging-ficha',
    short: 'FTSE Emerging',
    title: 'FTSE Emerging Index: index factsheet',
    publisher: 'FTSE Russell',
    url: 'https://research.ftserussell.com/Analytics/FactSheets/Home/DownloadSingleIssue?issueName=AWALLE&IsManual=false',
    published: '2026-11-30',
    accessed: '2026-12-06',
  },
  FTSE_CLASIFICACION: {
    id: 'ftse-clasificacion-paises',
    short: 'FTSE Russell',
    title: 'FTSE Equity Country Classification',
    publisher: 'LSEG, FTSE Russell',
    url: 'https://www.lseg.com/en/ftse-russell/equity-country-classification',
    published: '2026-10-06',
    accessed: '2026-12-06',
    note: 'Results of the September 2026 review.',
  },
  WIKIPEDIA_BAJISTA_2007: {
    id: 'wikipedia-mercado-bajista-2007-2009',
    short: 'Wikipedia',
    title: 'United States bear market of 2007–2009',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/United_States_bear_market_of_2007%E2%80%932009',
    published: '2009',
    accessed: '2026-12-06',
    note: 'Daily S&P 500 closes at the 2007 high and the 2009 low.',
  },
  LAZYPORTFOLIO_SPY: SHARED_SOURCES_EN.LAZYPORTFOLIO_SPY,
  LAZYPORTFOLIO_QQQ: SHARED_SOURCES_EN.LAZYPORTFOLIO_QQQ,
} satisfies Record<string, Source>

/* ── dated facts used in the prose ── */

/** The Spanish figures, with the month written in English. */
export const LOCAL_MARKET = { ...LOCAL_MARKET_ES, month: 'September 2026' }

/* ── index composition ── */

export const INDEX_PROFILES: IndexProfile[] = [
  {
    id: 'sp500',
    name: 'S&P 500',
    breakdown: 'empresas',
    parts: [
      { label: 'Apple', weight: 7.91 },
      { label: 'NVIDIA', weight: 5.69 },
      { label: 'Microsoft', weight: 5.42 },
      { label: 'Amazon', weight: 3.97 },
      { label: 'Alphabet (class A)', weight: 2.68 },
    ],
    stocks: 503,
    stocksHint: 'Lines, for 500 companies',
    markets: 1,
    marketsHint: 'United States',
    topTen: 36.14,
    asOf: '2026-12-03',
    source: SOURCES.SSGA_SPY,
    note: 'The ten largest lines weighed more than a third of the index, and the other 493 shared the rest. Alphabet has two share classes on the list, and both were among the top ten.',
  },
  {
    id: 'nasdaq100',
    name: 'Nasdaq-100',
    breakdown: 'empresas',
    parts: [
      { label: 'Apple', weight: 8.65 },
      { label: 'NVIDIA', weight: 5.73 },
      { label: 'Microsoft', weight: 5.73 },
      { label: 'Amazon', weight: 4.7 },
      { label: 'Micron Technology', weight: 3.88 },
    ],
    stocks: 104,
    stocksHint: 'Lines in the QQQ fund',
    markets: 1,
    marketsHint: 'The Nasdaq exchange',
    topTen: 44.85,
    asOf: '2026-12-04',
    source: SOURCES.STOCKANALYSIS_QQQ_CARTERA,
    note: 'With a hundred companies and no financials, the ten largest holdings came close to half the index. Seven of them were also among the ten largest in the S&P 500 a day earlier.',
  },
  {
    id: 'acwi',
    name: 'MSCI ACWI',
    breakdown: 'paises',
    parts: [
      { label: 'United States', weight: 64.66 },
      { label: 'Japan', weight: 5.03 },
      { label: 'United Kingdom', weight: 3.12 },
      { label: 'Taiwan', weight: 3.06 },
      { label: 'Canada', weight: 3.04 },
    ],
    stocks: 2414,
    stocksHint: 'Large and mid-sized companies',
    markets: 47,
    marketsHint: '23 developed and 24 emerging',
    topTen: 24.04,
    asOf: '2026-11-30',
    source: SOURCES.MSCI_ACWI,
    note: 'Almost two thirds of the index was in a single country. Of its ten largest lines, nine were US companies and the other was TSMC, from Taiwan.',
  },
  {
    id: 'ftse-global',
    name: 'FTSE Global All Cap',
    breakdown: 'paises',
    parts: [
      { label: 'United States', weight: 62.96 },
      { label: 'Japan', weight: 5.86 },
      { label: 'United Kingdom', weight: 3.16 },
      { label: 'Canada', weight: 3.07 },
      { label: 'Taiwan', weight: 3.04 },
      { label: 'China', weight: 2.53 },
    ],
    stocks: 10_195,
    stocksHint: 'Large, mid-sized and small',
    markets: 49,
    marketsHint: 'Developed and emerging',
    topTen: null,
    asOf: '2026-11-30',
    source: SOURCES.FTSE_GLOBAL_ALL_CAP,
    note: 'This is the FTSE world index with companies of every size. It had more than four times as many stocks as the MSCI ACWI and a similar split by country, because small companies weigh little.',
  },
  {
    id: 'world',
    name: 'MSCI World',
    breakdown: 'paises',
    parts: [
      { label: 'United States', weight: 72.85 },
      { label: 'Japan', weight: 5.67 },
      { label: 'United Kingdom', weight: 3.52 },
      { label: 'Canada', weight: 3.42 },
      { label: 'Switzerland', weight: 2.37 },
    ],
    stocks: 1249,
    stocksHint: 'Large and mid-sized companies',
    markets: 23,
    marketsHint: 'Developed only',
    topTen: 26.4,
    asOf: '2026-11-30',
    source: SOURCES.MSCI_WORLD,
    note: 'Despite the name, it holds only developed markets. Taiwan, China, South Korea and India are left out because MSCI classifies them as emerging.',
  },
  {
    id: 'ftse-developed',
    name: 'FTSE Developed',
    breakdown: 'paises',
    parts: [
      { label: 'United States', weight: 69.57 },
      { label: 'Japan', weight: 6.54 },
      { label: 'United Kingdom', weight: 3.53 },
      { label: 'Canada', weight: 3.36 },
      { label: 'Switzerland', weight: 2.33 },
      { label: 'South Korea', weight: 2.32 },
    ],
    stocks: 1902,
    stocksHint: 'Large and mid-sized companies',
    markets: 26,
    marketsHint: 'Includes South Korea',
    topTen: null,
    asOf: '2026-11-30',
    source: SOURCES.FTSE_DEVELOPED,
    note: 'FTSE counts South Korea among the developed markets, which is why it shows up in this split. It is not in the MSCI World.',
  },
  {
    id: 'eafe',
    name: 'MSCI EAFE',
    breakdown: 'paises',
    parts: [
      { label: 'Japan', weight: 23.9 },
      { label: 'United Kingdom', weight: 14.83 },
      { label: 'Switzerland', weight: 9.97 },
      { label: 'France', weight: 9.63 },
      { label: 'Germany', weight: 8.74 },
    ],
    stocks: 655,
    stocksHint: 'Large and mid-sized companies',
    markets: 21,
    marketsHint: 'Developed, without the US or Canada',
    topTen: 13.88,
    asOf: '2026-11-30',
    source: SOURCES.MSCI_EAFE,
    note: 'Developed markets without the United States or Canada: Europe, Japan, Australia and others in Asia and the Pacific. The split was more even than in the indexes that include the United States: the largest company, ASML, weighed 2.5%.',
  },
  {
    id: 'em',
    name: 'MSCI Emerging Markets',
    breakdown: 'paises',
    parts: [
      { label: 'Taiwan', weight: 27.2 },
      { label: 'China', weight: 20.28 },
      { label: 'South Korea', weight: 18.14 },
      { label: 'India', weight: 13.87 },
      { label: 'Brazil', weight: 4.09 },
    ],
    stocks: 1165,
    stocksHint: 'Large and mid-sized companies',
    markets: 24,
    marketsHint: 'Emerging only',
    topTen: 36,
    asOf: '2026-11-30',
    source: SOURCES.MSCI_EM,
    note: 'Taiwan was the largest emerging market, ahead of China, and four countries added up to almost 80% of the index. A single company, TSMC, weighed 15.5%: almost four times all of Brazil.',
  },
  {
    id: 'ftse-em',
    name: 'FTSE Emerging',
    breakdown: 'paises',
    parts: [
      { label: 'Taiwan', weight: 31.64 },
      { label: 'China', weight: 26.32 },
      { label: 'India', weight: 18.48 },
      { label: 'Brazil', weight: 4.26 },
      { label: 'South Africa', weight: 3.69 },
      { label: 'Saudi Arabia', weight: 3.22 },
    ],
    stocks: 2295,
    stocksHint: 'Large and mid-sized companies',
    markets: 23,
    marketsHint: 'Without South Korea',
    topTen: 29.74,
    asOf: '2026-11-30',
    source: SOURCES.FTSE_EMERGING,
    note: 'Without South Korea, which FTSE classifies as developed, the weight sat in fewer hands: Taiwan, China and India added up to more than three quarters of the index.',
  },
]

/* ── which index holds this? ── */

export const DRILL_ROUNDS: DrillRound[] = [
  {
    id: 'banco-eeuu',
    prompt: 'A large US bank',
    options: ['nasdaq100', 'sp500', 'eafe', 'em'],
    answer: 'sp500',
    explanation:
      'The S&P 500 takes large companies from every sector; on December 3, 2026, financials were its second-largest sector by weight. The Nasdaq-100 excludes financial companies, and the other two hold no US companies.',
  },
  {
    id: 'tsmc',
    prompt: 'TSMC, the Taiwanese chipmaker',
    options: ['world', 'eafe', 'sp500', 'em'],
    answer: 'em',
    explanation:
      'MSCI classifies Taiwan as emerging, so TSMC is not in the MSCI World or the EAFE. As of November 30, 2026, it was the largest holding in the MSCI Emerging Markets.',
  },
  {
    id: 'toyota',
    prompt: 'Toyota, from Japan',
    options: ['eafe', 'em', 'nasdaq100', 'sp500'],
    answer: 'eafe',
    explanation:
      'Japan is a developed market outside North America. As of November 30, 2026, it was the country with the largest weight in the MSCI EAFE, and Toyota was among the ten largest holdings of that index.',
  },
  {
    id: 'spacex',
    prompt: 'SpaceX, which started trading on the stock market in mid-2026',
    options: ['sp500', 'em', 'nasdaq100', 'eafe'],
    answer: 'nasdaq100',
    explanation:
      'The Nasdaq-100 added it on July 7, 2026, under its fast-entry rule. The S&P 500 requires 12 months of trading and positive earnings, so in 2026 it could not include it yet.',
  },
  {
    id: 'pequena-brasil',
    prompt: 'A small company from Brazil',
    options: ['acwi', 'world', 'ftse-global', 'sp500'],
    answer: 'ftse-global',
    explanation:
      'Brazil is emerging, which rules out the MSCI World. The MSCI ACWI includes emerging markets, but only large and mid-sized companies. The FTSE Global All Cap adds the small ones.',
  },
  {
    id: 'corea-ftse',
    prompt: 'South Korean shares, under the FTSE rules',
    options: ['ftse-em', 'ftse-developed', 'sp500', 'nasdaq100'],
    answer: 'ftse-developed',
    explanation:
      'FTSE classifies South Korea as developed: it is in the FTSE Developed and does not appear in the FTSE Emerging. MSCI does the opposite and counts it as emerging.',
  },
  {
    id: 'banco-canada',
    prompt: 'A large Canadian bank',
    options: ['eafe', 'nasdaq100', 'em', 'world'],
    answer: 'world',
    explanation:
      'Canada is a developed market, but the EAFE leaves it out along with the United States. The MSCI World does include it: as of November 30, 2026, it was its fourth-largest country by weight.',
  },
  {
    id: 'grecia-msci',
    prompt: 'Greek shares, according to MSCI as of November 30, 2026',
    options: ['world', 'em', 'eafe', 'sp500'],
    answer: 'em',
    explanation:
      'On that date MSCI had Greece on its list of emerging markets. FTSE moved it to developed on September 21, 2026, so the same country sits in different groups depending on who builds the index.',
  },
]

export const DRILL_SOURCES: Source[] = [
  SOURCES.MSCI_ACWI,
  SOURCES.MSCI_WORLD,
  SOURCES.MSCI_EAFE,
  SOURCES.MSCI_EM,
  SOURCES.FTSE_GLOBAL_ALL_CAP,
  SOURCES.FTSE_DEVELOPED,
  SOURCES.FTSE_EMERGING,
  SOURCES.FTSE_CLASIFICACION,
  SOURCES.SSGA_SPY,
  SOURCES.NASDAQ100_PRICE,
  SOURCES.FOOL_SPACEX,
  SOURCES.SPDJI_MEGACAP_2026,
]

/* ── the historical record ── */

export const EQUITY_OPTIONS: EquityOption[] = [
  { value: 'sp500', label: 'S&P 500' },
  { value: 'nasdaq100', label: 'Nasdaq-100' },
  { value: 'world', label: 'MSCI World' },
  { value: 'eafe', label: 'MSCI EAFE' },
  { value: 'em', label: 'Emerging markets' },
]

/** How each series is measured, said next to every figure that uses it. */
export const BASIS_NOTES: Record<EquityKey, string> = {
  sp500:
    'Total return in dollars, with dividends reinvested, before costs and taxes.',
  nasdaq100:
    'Price only, in dollars: this series does not add dividends, so it does not compare point by point with the other four.',
  world:
    'Gross total return in dollars, with dividends reinvested, before costs and taxes.',
  eafe: 'Gross total return in dollars, with dividends reinvested, before costs and taxes.',
  em: 'Gross total return in dollars, with dividends reinvested, before costs and taxes.',
}

export const RETURN_SOURCES_BY_INDEX: Record<EquityKey, Source[]> = {
  sp500: [SOURCES.SP500_TR],
  nasdaq100: [SOURCES.NASDAQ100_PRICE],
  world: [SOURCES.MSCI_WORLD],
  eafe: [SOURCES.NOVEL_INVESTOR],
  em: [SOURCES.NOVEL_INVESTOR, SOURCES.MSCI_ACWI],
}

/** Falls measured by the sources themselves, each on its own basis. */
export const DRAWDOWN_EPISODES: DrawdownEpisode[] = [
  {
    id: 'nasdaq-2000',
    label: 'Nasdaq-100, 2000 to 2002',
    basis: 'QQQ fund, month-end closes, with dividends',
    span: 'April 2000 to September 2002',
    depth: -81.08,
    recovery: 'October 2014, 175 months after the high',
  },
  {
    id: 'sp500-2007-diario',
    label: 'S&P 500, 2007 to 2009',
    basis: 'Index, daily closes, price only',
    span: 'October 9, 2007, to March 9, 2009',
    depth: -56.78,
    recovery: null,
  },
  {
    id: 'sp500-2007-mensual',
    label: 'S&P 500, 2007 to 2009',
    basis: 'SPY fund, month-end closes, with dividends',
    span: 'November 2007 to February 2009',
    depth: -50.8,
    recovery: 'March 2012, 53 months after the high',
  },
  {
    id: 'acwi-2007',
    label: 'MSCI ACWI, 2007 to 2009',
    basis: 'Index, daily closes, gross total return',
    span: 'October 31, 2007, to March 9, 2009',
    depth: -58.06,
    recovery: null,
  },
  {
    id: 'em-2007',
    label: 'MSCI Emerging Markets, 2007 to 2008',
    basis: 'Index, daily closes, gross total return',
    span: 'October 29, 2007, to October 27, 2008',
    depth: -65.14,
    recovery: null,
  },
  {
    id: 'sp500-2022',
    label: 'S&P 500, 2022',
    basis: 'SPY fund, month-end closes, with dividends',
    span: 'January to September 2022',
    depth: -23.93,
    recovery: 'December 2023, 24 months after the high',
  },
  {
    id: 'nasdaq-2022',
    label: 'Nasdaq-100, 2022',
    basis: 'QQQ fund, month-end closes, with dividends',
    span: 'January to December 2022',
    depth: -32.58,
    recovery: 'December 2023',
  },
]

export const DRAWDOWN_COLUMNS: CompareColumn[] = [
  { id: 'base', label: 'How it was measured' },
  { id: 'tramo', label: 'From high to low' },
  { id: 'caida', label: 'Fall' },
  { id: 'recuperacion', label: 'Back at the high' },
]

export const NO_RECOVERY_DATE = 'The source does not give the date'

export const DRAWDOWN_TABLE_SOURCES: Source[] = [
  SOURCES.LAZYPORTFOLIO_QQQ,
  SOURCES.LAZYPORTFOLIO_SPY,
  SOURCES.WIKIPEDIA_BAJISTA_2007,
  SOURCES.MSCI_ACWI,
]

/* ── the entry-year lab ── */

export const ENTRY_FIELDS: SliderDefinition<EntryFieldId>[] = [
  {
    id: 'start',
    label: 'Entry year',
    min: 1990,
    max: 2020,
    step: 1,
    initial: 2000,
    format: 'year',
  },
]

export const SCALE_OPTIONS: ChoiceOption<ScaleId>[] = [
  { value: 'lineal', label: 'Linear scale' },
  { value: 'log', label: 'Logarithmic scale' },
]

export const ENTRY_SERIES: ChartSeries[] = [
  { key: 'sp500', label: 'S&P 500', color: 'signal' },
  { key: 'nasdaq100', label: 'Nasdaq-100 (price only)', color: 'alt' },
  { key: 'em', label: 'MSCI Emerging Markets', color: 'bear' },
]

export const ENTRY_SOURCES: Source[] = [
  SOURCES.SP500_TR,
  SOURCES.NASDAQ100_PRICE,
  SOURCES.NOVEL_INVESTOR,
  SOURCES.MSCI_ACWI,
  SOURCES.STOCKANALYSIS_QQQ,
]

/* ── S&P 500 and Nasdaq-100 side by side ── */

/** The rows that are rules; the rows with figures are computed in utils. */
export const COMPARISON_RULES: CompareRow[] = [
  {
    id: 'incluye',
    label: 'What it includes',
    cells: {
      sp500: 'About 500 large US companies, from every sector',
      nasdaq100: '100 of the largest non-financial companies listed on Nasdaq',
    },
  },
  {
    id: 'decide',
    label: 'How it is built',
    cells: {
      sp500: 'A committee chooses among those that meet the requirements',
      nasdaq100: 'By size; the list is rebuilt every December',
    },
  },
  {
    id: 'nuevas',
    label: 'New companies',
    cells: {
      sp500: 'At least 12 months on the exchange and positive earnings',
      nasdaq100:
        'Fast entry in 15 trading days or fewer if its value would place it among the 40 largest',
    },
  },
]

export const COMPARISON_SOURCES: Source[] = [
  SOURCES.SSGA_SPY,
  SOURCES.STOCKANALYSIS_QQQ_CARTERA,
  SOURCES.SPDJI_MEGACAP_2026,
  SOURCES.YAHOO_ENTRADA_RAPIDA,
  SOURCES.SP500_TR,
  SOURCES.NASDAQ100_PRICE,
]

/* ── review ── */

export const KEY_POINTS = [
  'A share is a piece of a company. Its price times the number of shares gives the market capitalisation, the measure used to compare the size of companies.',
  'An index is a list of companies with weights. When it weights by market capitalisation, a few large companies drive a good part of the result, and their weight grows when they rise.',
  'The S&P 500 holds about 500 large US companies chosen by a committee. The Nasdaq-100 holds 100 non-financial companies listed on Nasdaq and is more concentrated.',
  'In November 2026, an index of the whole world had close to two thirds in the United States. MSCI and FTSE classify South Korea differently, and that changes what each fund holds.',
  'A historical return changes with the entry year, with dividends and with the way falls are measured, and it is in dollars, before costs and taxes. It describes a past period and does not promise to repeat.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'peso-capitalizacion',
    prompt:
      'In an index weighted by market capitalisation, a company worth ten times as much as another…',
    options: [
      { id: 'a', text: 'Weighs the same: every company counts equally.' },
      { id: 'b', text: 'Weighs twice as much.' },
      { id: 'c', text: 'Weighs ten times as much.' },
      { id: 'd', text: 'Is left out so it does not dominate the index.' },
    ],
    answer: 'c',
    explanation:
      'Weight follows market value. That is why the largest companies move the index far more than the small ones, and a stock that rises gains weight without anyone having to buy it.',
  },
  {
    id: 'nasdaq-excluye',
    prompt: 'Which of these companies cannot be in the Nasdaq-100?',
    options: [
      { id: 'a', text: 'A bank listed on Nasdaq.' },
      { id: 'b', text: 'A chipmaker listed on Nasdaq.' },
      { id: 'c', text: 'A supermarket chain listed on Nasdaq.' },
      {
        id: 'd',
        text: 'An electric carmaker listed on Nasdaq.',
      },
    ],
    answer: 'a',
    explanation:
      'The index leaves out financial companies, which go in a separate index. It does not require them to be tech companies: on December 4, 2026, Walmart, Costco and Tesla were among its fifteen largest holdings.',
  },
  {
    id: 'corea',
    prompt:
      'Someone combines a developed-markets fund that tracks an MSCI index with an emerging-markets fund that tracks a FTSE index. What happens to South Korea?',
    options: [
      { id: 'a', text: 'It is held twice, once in each fund.' },
      { id: 'b', text: 'It is held only in the developed-markets fund.' },
      { id: 'c', text: 'It is held only in the emerging-markets fund.' },
      { id: 'd', text: 'It is in neither of the two.' },
    ],
    answer: 'd',
    explanation:
      'MSCI counts South Korea as emerging and FTSE counts it as developed. The MSCI developed-markets fund does not hold it, and neither does the FTSE emerging-markets fund. The opposite combination would include it twice.',
  },
  {
    id: 'solo-precio',
    prompt:
      'A chart compares the “price only” Nasdaq-100 with the “total return” S&P 500. What is the difference between the two series?',
    options: [
      { id: 'a', text: 'They are in different currencies.' },
      {
        id: 'b',
        text: 'The S&P 500 series adds reinvested dividends and the Nasdaq-100 series does not.',
      },
      { id: 'c', text: 'Total return already takes out inflation.' },
      { id: 'd', text: 'None: they are two names for the same measure.' },
    ],
    answer: 'b',
    explanation:
      'Total return assumes every dividend is reinvested. A price-only series leaves them out and ends up below what someone who did collect them received. Two series compare well when they are measured the same way.',
  },
  {
    id: 'anio-entrada',
    prompt:
      'Between 2010 and 2025, the S&P 500 returned 14.1% a year and the MSCI Emerging Markets 5.1%, both with dividends and in dollars. What happened to someone who invested in both at the start of 1999 and stayed until the end of 2025?',
    options: [
      {
        id: 'a',
        text: 'They did much better with the S&P 500, as in the other period.',
      },
      {
        id: 'b',
        text: 'Emerging markets ended slightly ahead: 8.8% against 8.5% a year.',
      },
      { id: 'c', text: 'They lost money with both indexes.' },
      { id: 'd', text: 'The two returned exactly the same.' },
    ],
    answer: 'b',
    explanation:
      'With entry in 1999, the period includes very good years for emerging markets (1999 and 2003 to 2007) and the fall of the S&P 500 from 2000 to 2002. The two series are measured the same way, so the difference comes from the entry year. No past period says which of the two will return more in the next one.',
  },
]

export const TERMS = {
  ACCION: {
    id: 'accion',
    term: 'Share',
    definition:
      'A fraction of the capital of a company. Whoever buys it becomes the owner of a part and shares in its profits and its losses.',
  },
  DIVIDENDO: {
    id: 'dividendo',
    term: 'Dividend',
    definition:
      'The part of its profits that a company pays out to its shareholders, usually in cash.',
  },
  BOLSA: {
    id: 'bolsa-de-valores',
    term: 'Stock exchange',
    definition:
      'An organised market where shares, bonds and other securities are bought and sold.',
  },
  OFERTA_PUBLICA_INICIAL: {
    id: 'oferta-publica-inicial',
    term: 'Initial public offering',
    definition:
      'The first sale of a company’s shares to the public on an exchange. Known as an IPO.',
  },
  CAPITALIZACION: {
    id: 'capitalizacion-bursatil',
    term: 'Market capitalisation',
    definition:
      'The market value of a company: the price of one share multiplied by the number of shares. Often shortened to market cap.',
  },
  INDICE: {
    id: 'indice-bursatil',
    term: 'Stock index',
    definition:
      'A list of securities with a rule that decides which ones get in and how much each one weighs. It sums up in one number how that group moved.',
  },
  PONDERACION: {
    id: 'ponderacion-por-capitalizacion',
    term: 'Market-cap weighting',
    definition:
      'A way of building an index in which each company weighs in proportion to its market value.',
  },
  FLOTANTE: {
    id: 'capital-flotante',
    term: 'Free float',
    definition:
      'The shares of a company that are available to trade on the exchange, not counting those kept by founders, governments or other stable owners.',
  },
  DESARROLLADO: {
    id: 'mercado-desarrollado',
    term: 'Developed market',
    definition:
      'A country that an index provider puts in its main group, such as the United States, Japan or the United Kingdom. Each provider has its own list.',
  },
  EMERGENTE: {
    id: 'mercado-emergente',
    term: 'Emerging market',
    definition:
      'A country that an index provider puts in a group apart from the developed ones, such as China, India, Taiwan or Brazil. The list changes from one provider to another.',
  },
  RENDIMIENTO_TOTAL: SHARED_TERMS_EN.RENDIMIENTO_TOTAL,
  DESVIACION: {
    id: 'desviacion-estandar',
    term: 'Standard deviation',
    definition:
      'A measure of how far returns stray from their average. The higher it is, the more uneven the results were from one period to the next.',
  },
  CAIDA_MAXIMA: SHARED_TERMS_EN.CAIDA_MAXIMA,
} satisfies Record<string, GlossaryTerm>
