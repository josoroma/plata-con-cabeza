import type {
  CompanyId,
  DrawdownEpisode,
  DrillRound,
  EntryFieldId,
  EntryKey,
  EquityKey,
  EquityOption,
  IndexProfile,
  ScaleId,
  ToyCompany,
} from '@/app/(es)/mercados-e-indices/types'
import type { ChartColor, ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import { RETURN_SOURCES } from '@/lib/data/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'mercados-e-indices'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'acciones', title: 'Una acción es una parte de una empresa' },
  { id: 'indices', title: 'Un índice es una lista con pesos' },
  { id: 'sp500', title: 'Un comité decide quién entra al S&P 500' },
  { id: 'nasdaq100', title: 'El Nasdaq-100 deja fuera a los bancos' },
  {
    id: 'mundo',
    title: 'Un índice del mundo tiene dos tercios en Estados Unidos',
  },
  { id: 'historia', title: 'El promedio esconde años muy distintos' },
  { id: 'entrada', title: 'El año de entrada cambia la historia' },
  { id: 'repaso', title: 'Repaso' },
]

export const SOURCES = {
  SP500_TR: RETURN_SOURCES.SP500_TR,
  NASDAQ100_PRICE: RETURN_SOURCES.NASDAQ100_PRICE,
  MSCI_WORLD: RETURN_SOURCES.MSCI_WORLD,
  MSCI_ACWI: RETURN_SOURCES.MSCI_ACWI,
  NOVEL_INVESTOR: RETURN_SOURCES.NOVEL_INVESTOR,
  FRED_CPI: RETURN_SOURCES.FRED_CPI,
  BCCR_IMCE_OCT_2026: {
    id: 'bccr-imce-2026-10',
    short: 'BCCR, coyuntura',
    title: 'Informe mensual de coyuntura económica para octubre del 2026',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/content/dam/bccr/publicaciones/politica-monetaria-e-inflacion/informe-mensual-de-coyuntura-economica/informe-mensual-de-coyuntura-economica-para-octubre-del-2026.pdf',
    published: '2026-10',
    accessed: '2026-12-06',
    note: 'Riqueza financiera del sector privado (páginas 30 y 34), negociación en la Bolsa Nacional de Valores (páginas 38 y 43), Tasa Básica Pasiva y tasas activas y pasivas negociadas a setiembre de 2026 (páginas 45 y 47), premio por ahorrar en colones (página 48), y tasas de Tesoro Directo y TUDES (página 53).',
  },
  SPDJI_UMBRALES_2025: {
    id: 'spdji-umbrales-2025',
    short: 'S&P DJI',
    title:
      'S&P Dow Jones Indices Announces Update to S&P Composite 1500 Market Cap Guidelines',
    publisher: 'S&P Dow Jones Indices',
    url: 'https://press.spglobal.com/2025-07-01-S-P-Dow-Jones-Indices-Announces-Update-to-S-P-Composite-1500-Market-Cap-Guidelines',
    published: '2025-07-01',
    accessed: '2026-12-06',
    note: 'Valor de mercado mínimo para entrar al S&P 500. S&P revisa el rango cada trimestre.',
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
    note: 'Repasa los requisitos de entrada y comunica que no cambian para el S&P 500.',
  },
  SSGA_SPY: {
    id: 'ssga-spy',
    short: 'State Street SPY',
    title: 'State Street SPDR S&P 500 ETF Trust (SPY)',
    publisher: 'State Street Investment Management',
    url: 'https://www.ssga.com/us/en/intermediary/etfs/state-street-spdr-sp-500-etf-trust-spy',
    published: '2026-12-03',
    accessed: '2026-12-06',
    note: 'Comisión, diferencial mediano de 30 días y rentabilidad frente al S&P 500 al 31 de octubre de 2026.',
  },
  STOCKANALYSIS_QQQ: {
    id: 'stockanalysis-qqq',
    short: 'stockanalysis QQQ',
    title: 'Invesco QQQ Trust, Series 1 (QQQ)',
    publisher: 'Stock Analysis',
    url: 'https://stockanalysis.com/etf/qqq/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Agregador; no se cotejó con el folleto del emisor. La comisión de 0,18% queda por confirmar.',
  },
  STOCKANALYSIS_QQQ_CARTERA: {
    id: 'stockanalysis-qqq-cartera',
    short: 'StockAnalysis',
    title: 'Invesco QQQ Trust (QQQ): holdings',
    publisher: 'StockAnalysis',
    url: 'https://stockanalysis.com/etf/qqq/holdings/',
    published: '2026-12-04',
    accessed: '2026-12-06',
    note: 'Cartera del fondo que copia el Nasdaq-100. Se usa un agregador porque los documentos de Nasdaq no se pudieron abrir.',
  },
  WEBULL_NASDAQ100: {
    id: 'webull-nasdaq100-reglas',
    short: 'Webull',
    title: 'Nasdaq-100: ponderación, revisión anual y ajustes trimestrales',
    publisher: 'Webull',
    url: 'https://www.webull.com/news/15907630781613056',
    published: '2026-11',
    accessed: '2026-12-06',
    note: 'Artículo que resume las reglas citando el prospecto del fondo QQQ. Se usa porque los documentos de metodología de Nasdaq no se pudieron abrir; los porcentajes exactos de los topes no se confirmaron en la metodología vigente desde mayo de 2026.',
  },
  YAHOO_ENTRADA_RAPIDA: {
    id: 'yahoo-nasdaq100-entrada-rapida',
    short: 'Yahoo Finance',
    title: 'New rule could fast-track SpaceX IPO for Nasdaq index inclusion',
    publisher: 'Yahoo Finance',
    url: 'https://finance.yahoo.com/news/new-rule-could-fast-track-spacex-ipo-for-nasdaq-index-inclusion-172327734.html',
    published: '2026-03-30',
    accessed: '2026-12-06',
    note: 'Regla de entrada rápida del Nasdaq-100, vigente desde el 1 de mayo de 2026. Fuente de prensa: los documentos de metodología de Nasdaq no se pudieron abrir.',
  },
  FOOL_SPACEX: {
    id: 'fool-spacex-nasdaq100',
    short: 'Motley Fool',
    title: 'SpaceX Joins the Nasdaq-100 on July 7',
    publisher: 'The Motley Fool',
    url: 'https://www.fool.com/investing/2026/07/06/spacex-joins-the-nasdaq-100-on-july-7-here-is-what/',
    published: '2026-07-06',
    accessed: '2026-12-06',
    note: 'Fecha de entrada, valor de mercado y peso inicial de SpaceX en el índice. Fuente de prensa.',
  },
  MSCI_EM: {
    id: 'msci-em-ficha',
    short: 'MSCI EM',
    title: 'MSCI Emerging Markets Index (USD): ficha del índice',
    publisher: 'MSCI',
    url: 'https://www.msci.com/documents/10199/c0db0a48-01f2-4ba9-ad01-226fd5678111',
    published: '2026-11-30',
    accessed: '2026-12-06',
    note: 'Rendimientos bruto y neto de 2025 y peso de cada país.',
  },
  MSCI_EAFE: {
    id: 'msci-eafe-ficha',
    short: 'MSCI EAFE',
    title: 'MSCI EAFE Index (USD): ficha del índice',
    publisher: 'MSCI',
    url: 'https://www.msci.com/documents/10199/822e3d18-16fb-4d23-9295-11bc9e07b8ba',
    published: '2026-11-30',
    accessed: '2026-12-06',
  },
  FTSE_GLOBAL_ALL_CAP: {
    id: 'ftse-global-all-cap-ficha',
    short: 'FTSE Global',
    title: 'FTSE Global All Cap Index: ficha del índice',
    publisher: 'FTSE Russell',
    url: 'https://research.ftserussell.com/Analytics/FactSheets/Home/DownloadSingleIssue?issueName=GEISLMS&IsManual=false',
    published: '2026-11-30',
    accessed: '2026-12-06',
  },
  FTSE_DEVELOPED: {
    id: 'ftse-developed-ficha',
    short: 'FTSE Developed',
    title: 'FTSE Developed Index: ficha del índice',
    publisher: 'FTSE Russell',
    url: 'https://research.ftserussell.com/Analytics/FactSheets/Home/DownloadSingleIssue?issueName=AWD&IsManual=false',
    published: '2026-11-30',
    accessed: '2026-12-06',
  },
  FTSE_EMERGING: {
    id: 'ftse-emerging-ficha',
    short: 'FTSE Emerging',
    title: 'FTSE Emerging Index: ficha del índice',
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
    note: 'Resultados de la revisión de setiembre de 2026.',
  },
  WIKIPEDIA_BAJISTA_2007: {
    id: 'wikipedia-mercado-bajista-2007-2009',
    short: 'Wikipedia',
    title: 'United States bear market of 2007–2009',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/United_States_bear_market_of_2007%E2%80%932009',
    published: '2009',
    accessed: '2026-12-06',
    note: 'Cierres diarios del S&P 500 en el máximo de 2007 y el mínimo de 2009.',
  },
  LAZYPORTFOLIO_SPY: {
    id: 'lazyportfolio-spy',
    short: 'Lazy Portfolio (SPY)',
    title: 'SPDR S&P 500 ETF Trust (SPY): rendimientos y caídas históricas',
    publisher: 'Lazy Portfolio ETF',
    url: 'https://www.lazyportfolioetf.com/etf/spdr-sp-500-spy/',
    published: '2026-11-30',
    accessed: '2026-12-06',
    note: 'Agregador de datos. Rendimiento total a fin de mes, en dólares.',
  },
  LAZYPORTFOLIO_QQQ: {
    id: 'lazyportfolio-qqq',
    short: 'Lazy Portfolio (QQQ)',
    title: 'Invesco QQQ Trust (QQQ): rendimientos y caídas históricas',
    publisher: 'Lazy Portfolio ETF',
    url: 'https://www.lazyportfolioetf.com/etf/invesco-qqq-trust-qqq/',
    published: '2026-11-30',
    accessed: '2026-12-06',
    note: 'Agregador de datos. Rendimiento total a fin de mes, en dólares.',
  },
} satisfies Record<string, Source>

/* ── dated facts used in the prose ── */

/** Bolsa Nacional de Valores, September 2026 (BCCR IMCE, October 2026). */
export const LOCAL_MARKET = {
  month: 'setiembre de 2026',
  /** Everything traded in the month, in millions of colones. */
  totalMillions: 1_025_000,
  /** Shares traded in the month, in millions of colones. */
  equityMillions: 20,
  /** Part of the traded value that was public-sector paper. */
  publicShare: 0.928,
}

export const SP500_FACTS = {
  /** Fund weights read on the State Street page. */
  asOf: '2026-12-03',
  lines: 503,
  topTenWeight: 36.14,
  techWeight: 35.27,
  /** Minimum market value to be added, in millions of US dollars. */
  minimumCapMillions: 22_700,
  minimumCapSince: '2025-07-01',
  seasoningMonths: 12,
  rulesConfirmed: '2026-06-04',
  /** Value of the whole index, in millions of millions of US dollars. */
  indexValue: 67.9,
  indexValueAsOf: '2026-10-30',
  concentrationAsOf: '2026-08-31',
  topTenAugust: 38.9,
  topTwentyAugust: 49.0,
  topFiftyAugust: 62.9,
}

export const NASDAQ100_FACTS = {
  /** Fund weights read on StockAnalysis. */
  asOf: '2026-12-04',
  topTenWeight: 44.85,
  costcoRank: 14,
  specialRebalance: '2023-07-24',
  fastEntrySince: '2026-05-01',
  /** A newcomer must rank within this many members to use fast entry. */
  fastEntryRank: 40,
  fastEntryTradingDays: 15,
  spacexEntry: '2026-07-07',
  /** In millions of millions of US dollars. */
  spacexValue: 2.3,
  spacexStartWeight: 1,
  /** Dividend yield of the QQQ fund, in percent, read on StockAnalysis. */
  qqqDividendYield: 0.47,
  qqqDividendYieldAsOf: '2026-12',
}

export const WORLD_FACTS = {
  asOf: '2026-11-30',
  /** Part of the investable share market MSCI says the ACWI covers. */
  acwiCoverage: 85,
  /** Index market values, in millions of millions of US dollars. */
  acwiValue: 97.72,
  worldValue: 86.74,
  emergingValue: 10.98,
  usInAcwi: 64.66,
  usInFtseGlobal: 62.96,
  acwiTopTen: 24.04,
  koreaInMsciEmerging: 18.14,
  koreaInFtseDeveloped: 2.32,
  greeceFtseMove: '2026-09-21',
  taiwanInMsciEmerging: 27.2,
  chinaInMsciEmerging: 20.28,
  topFourInMsciEmerging: 79.49,
  tsmcInMsciEmerging: 15.52,
  brazilInMsciEmerging: 4.09,
}

/* ── the cap-weight lab ── */

export const TOY_COMPANIES: ToyCompany[] = [
  { id: 'volcan', name: 'Volcán Chips', yearReturn: 42, color: 'signal' },
  { id: 'nube', name: 'Nube Tica', yearReturn: 28, color: 'alt' },
  { id: 'colibri', name: 'Banco Colibrí', yearReturn: 6, color: 'bull' },
  { id: 'cafetal', name: 'Cafetal Unido', yearReturn: -7, color: 'btc' },
  { id: 'guaria', name: 'Transportes Guaria', yearReturn: -15, color: 'bear' },
  { id: 'yiguirro', name: 'Eléctrica Yigüirro', yearReturn: 3, color: 'fg' },
]

/** Market value of each toy company, in thousands of millions of US dollars. */
export const CAP_FIELDS: SliderDefinition<CompanyId>[] = [
  {
    id: 'volcan',
    label: 'Volcán Chips',
    min: 10,
    max: 2000,
    step: 10,
    initial: 1200,
    format: 'dollars',
  },
  {
    id: 'nube',
    label: 'Nube Tica',
    min: 10,
    max: 2000,
    step: 10,
    initial: 700,
    format: 'dollars',
  },
  {
    id: 'colibri',
    label: 'Banco Colibrí',
    min: 10,
    max: 2000,
    step: 10,
    initial: 300,
    format: 'dollars',
  },
  {
    id: 'cafetal',
    label: 'Cafetal Unido',
    min: 10,
    max: 2000,
    step: 10,
    initial: 200,
    format: 'dollars',
  },
  {
    id: 'guaria',
    label: 'Transportes Guaria',
    min: 10,
    max: 2000,
    step: 10,
    initial: 150,
    format: 'dollars',
  },
  {
    id: 'yiguirro',
    label: 'Eléctrica Yigüirro',
    min: 10,
    max: 2000,
    step: 10,
    initial: 100,
    format: 'dollars',
  },
]

/** What the "same size" button sets every company to. */
export const CAP_EQUAL_VALUE = 300

/* ── index composition ── */

/** Colours for donut slices, in order; the remainder is always muted. */
export const SLICE_COLORS: ChartColor[] = [
  'signal',
  'alt',
  'bull',
  'btc',
  'bear',
  'fg',
]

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
      { label: 'Alphabet (clase A)', weight: 2.68 },
    ],
    stocks: 503,
    stocksHint: 'Líneas, para 500 empresas',
    markets: 1,
    marketsHint: 'Estados Unidos',
    topTen: 36.14,
    asOf: '2026-12-03',
    source: SOURCES.SSGA_SPY,
    note: 'Las diez líneas más grandes pesaban más de un tercio del índice y las otras 493 se repartían el resto. Alphabet tiene dos clases de acciones en la lista, y las dos estaban entre las diez primeras.',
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
    stocksHint: 'Líneas del fondo QQQ',
    markets: 1,
    marketsHint: 'La bolsa Nasdaq',
    topTen: 44.85,
    asOf: '2026-12-04',
    source: SOURCES.STOCKANALYSIS_QQQ_CARTERA,
    note: 'Con cien empresas y ninguna financiera, las diez mayores posiciones se acercaban a la mitad del índice. Siete de ellas estaban también entre las diez primeras del S&P 500 un día antes.',
  },
  {
    id: 'acwi',
    name: 'MSCI ACWI',
    breakdown: 'paises',
    parts: [
      { label: 'Estados Unidos', weight: 64.66 },
      { label: 'Japón', weight: 5.03 },
      { label: 'Reino Unido', weight: 3.12 },
      { label: 'Taiwán', weight: 3.06 },
      { label: 'Canadá', weight: 3.04 },
    ],
    stocks: 2414,
    stocksHint: 'Empresas grandes y medianas',
    markets: 47,
    marketsHint: '23 desarrollados y 24 emergentes',
    topTen: 24.04,
    asOf: '2026-11-30',
    source: SOURCES.MSCI_ACWI,
    note: 'Casi dos tercios del índice estaban en un solo país. De sus diez mayores líneas, nueve eran de empresas estadounidenses y la otra era TSMC, de Taiwán.',
  },
  {
    id: 'ftse-global',
    name: 'FTSE Global All Cap',
    breakdown: 'paises',
    parts: [
      { label: 'Estados Unidos', weight: 62.96 },
      { label: 'Japón', weight: 5.86 },
      { label: 'Reino Unido', weight: 3.16 },
      { label: 'Canadá', weight: 3.07 },
      { label: 'Taiwán', weight: 3.04 },
      { label: 'China', weight: 2.53 },
    ],
    stocks: 10_195,
    stocksHint: 'Grandes, medianas y pequeñas',
    markets: 49,
    marketsHint: 'Desarrollados y emergentes',
    topTen: null,
    asOf: '2026-11-30',
    source: SOURCES.FTSE_GLOBAL_ALL_CAP,
    note: 'Es el índice mundial de FTSE con empresas de todos los tamaños. Tenía más de cuatro veces las acciones del MSCI ACWI y un reparto por país parecido, porque las empresas pequeñas pesan poco.',
  },
  {
    id: 'world',
    name: 'MSCI World',
    breakdown: 'paises',
    parts: [
      { label: 'Estados Unidos', weight: 72.85 },
      { label: 'Japón', weight: 5.67 },
      { label: 'Reino Unido', weight: 3.52 },
      { label: 'Canadá', weight: 3.42 },
      { label: 'Suiza', weight: 2.37 },
    ],
    stocks: 1249,
    stocksHint: 'Empresas grandes y medianas',
    markets: 23,
    marketsHint: 'Solo desarrollados',
    topTen: 26.4,
    asOf: '2026-11-30',
    source: SOURCES.MSCI_WORLD,
    note: 'A pesar del nombre, solo tiene mercados desarrollados. Taiwán, China, Corea del Sur e India quedan fuera porque MSCI los clasifica como emergentes.',
  },
  {
    id: 'ftse-developed',
    name: 'FTSE Developed',
    breakdown: 'paises',
    parts: [
      { label: 'Estados Unidos', weight: 69.57 },
      { label: 'Japón', weight: 6.54 },
      { label: 'Reino Unido', weight: 3.53 },
      { label: 'Canadá', weight: 3.36 },
      { label: 'Suiza', weight: 2.33 },
      { label: 'Corea del Sur', weight: 2.32 },
    ],
    stocks: 1902,
    stocksHint: 'Empresas grandes y medianas',
    markets: 26,
    marketsHint: 'Incluye a Corea del Sur',
    topTen: null,
    asOf: '2026-11-30',
    source: SOURCES.FTSE_DEVELOPED,
    note: 'FTSE cuenta a Corea del Sur entre los desarrollados y por eso aparece en este reparto. En el MSCI World no está.',
  },
  {
    id: 'eafe',
    name: 'MSCI EAFE',
    breakdown: 'paises',
    parts: [
      { label: 'Japón', weight: 23.9 },
      { label: 'Reino Unido', weight: 14.83 },
      { label: 'Suiza', weight: 9.97 },
      { label: 'Francia', weight: 9.63 },
      { label: 'Alemania', weight: 8.74 },
    ],
    stocks: 655,
    stocksHint: 'Empresas grandes y medianas',
    markets: 21,
    marketsHint: 'Desarrollados sin EE. UU. ni Canadá',
    topTen: 13.88,
    asOf: '2026-11-30',
    source: SOURCES.MSCI_EAFE,
    note: 'Mercados desarrollados sin Estados Unidos ni Canadá: Europa, Japón, Australia y otros de Asia y el Pacífico. El reparto era más parejo que en los índices con Estados Unidos: la mayor empresa, ASML, pesaba 2,5%.',
  },
  {
    id: 'em',
    name: 'MSCI Emergentes',
    breakdown: 'paises',
    parts: [
      { label: 'Taiwán', weight: 27.2 },
      { label: 'China', weight: 20.28 },
      { label: 'Corea del Sur', weight: 18.14 },
      { label: 'India', weight: 13.87 },
      { label: 'Brasil', weight: 4.09 },
    ],
    stocks: 1165,
    stocksHint: 'Empresas grandes y medianas',
    markets: 24,
    marketsHint: 'Solo emergentes',
    topTen: 36,
    asOf: '2026-11-30',
    source: SOURCES.MSCI_EM,
    note: 'Taiwán era el mayor mercado emergente, por delante de China, y cuatro países sumaban casi 80% del índice. Una sola empresa, TSMC, pesaba 15,5%: casi cuatro veces todo Brasil.',
  },
  {
    id: 'ftse-em',
    name: 'FTSE Emerging',
    breakdown: 'paises',
    parts: [
      { label: 'Taiwán', weight: 31.64 },
      { label: 'China', weight: 26.32 },
      { label: 'India', weight: 18.48 },
      { label: 'Brasil', weight: 4.26 },
      { label: 'Sudáfrica', weight: 3.69 },
      { label: 'Arabia Saudita', weight: 3.22 },
    ],
    stocks: 2295,
    stocksHint: 'Empresas grandes y medianas',
    markets: 23,
    marketsHint: 'Sin Corea del Sur',
    topTen: 29.74,
    asOf: '2026-11-30',
    source: SOURCES.FTSE_EMERGING,
    note: 'Sin Corea del Sur, que FTSE clasifica como desarrollada, el peso quedaba en menos manos: Taiwán, China e India sumaban más de tres cuartas partes del índice.',
  },
]

/* ── which index holds this? ── */

export const DRILL_ROUNDS: DrillRound[] = [
  {
    id: 'banco-eeuu',
    prompt: 'Un banco grande de Estados Unidos',
    options: ['nasdaq100', 'sp500', 'eafe', 'em'],
    answer: 'sp500',
    explanation:
      'El S&P 500 toma empresas grandes de todos los sectores; el 3 de diciembre de 2026, el financiero era el segundo de mayor peso. El Nasdaq-100 excluye a las financieras, y los otros dos no tienen empresas de Estados Unidos.',
  },
  {
    id: 'tsmc',
    prompt: 'TSMC, el fabricante de chips de Taiwán',
    options: ['world', 'eafe', 'sp500', 'em'],
    answer: 'em',
    explanation:
      'MSCI clasifica a Taiwán como emergente, así que TSMC no entra al MSCI World ni al EAFE. Al 30 de noviembre de 2026 era la mayor posición del MSCI Emergentes.',
  },
  {
    id: 'toyota',
    prompt: 'Toyota, de Japón',
    options: ['eafe', 'em', 'nasdaq100', 'sp500'],
    answer: 'eafe',
    explanation:
      'Japón es un mercado desarrollado fuera de Norteamérica. Al 30 de noviembre de 2026 era el país de mayor peso del MSCI EAFE, y Toyota estaba entre las diez mayores posiciones de ese índice.',
  },
  {
    id: 'spacex',
    prompt: 'SpaceX, que empezó a cotizar en bolsa a mediados de 2026',
    options: ['sp500', 'em', 'nasdaq100', 'eafe'],
    answer: 'nasdaq100',
    explanation:
      'El Nasdaq-100 la incorporó el 7 de julio de 2026 con su regla de entrada rápida. El S&P 500 exige 12 meses de cotización y ganancias positivas, así que en 2026 todavía no podía incluirla.',
  },
  {
    id: 'pequena-brasil',
    prompt: 'Una empresa pequeña de Brasil',
    options: ['acwi', 'world', 'ftse-global', 'sp500'],
    answer: 'ftse-global',
    explanation:
      'Brasil es emergente, lo que descarta al MSCI World. El MSCI ACWI incluye emergentes, pero solo empresas grandes y medianas. El FTSE Global All Cap agrega las pequeñas.',
  },
  {
    id: 'corea-ftse',
    prompt: 'Las acciones de Corea del Sur, con las reglas de FTSE',
    options: ['ftse-em', 'ftse-developed', 'sp500', 'nasdaq100'],
    answer: 'ftse-developed',
    explanation:
      'FTSE clasifica a Corea del Sur como desarrollada: está en el FTSE Developed y no aparece en el FTSE Emerging. MSCI hace lo contrario y la cuenta como emergente.',
  },
  {
    id: 'banco-canada',
    prompt: 'Un banco grande de Canadá',
    options: ['eafe', 'nasdaq100', 'em', 'world'],
    answer: 'world',
    explanation:
      'Canadá es un mercado desarrollado, pero el EAFE lo deja fuera junto con Estados Unidos. El MSCI World sí lo incluye: al 30 de noviembre de 2026 era su cuarto país por peso.',
  },
  {
    id: 'grecia-msci',
    prompt: 'Las acciones de Grecia, según MSCI al 30 de noviembre de 2026',
    options: ['world', 'em', 'eafe', 'sp500'],
    answer: 'em',
    explanation:
      'En esa fecha MSCI tenía a Grecia en su lista de emergentes. FTSE la pasó a desarrollados el 21 de setiembre de 2026, así que el mismo país está en grupos distintos según quién arme el índice.',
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
  { value: 'em', label: 'Emergentes' },
]

/** How each series is measured, said next to every figure that uses it. */
export const BASIS_NOTES: Record<EquityKey, string> = {
  sp500:
    'Rendimiento total en dólares, con dividendos reinvertidos, sin costos ni impuestos.',
  nasdaq100:
    'Solo precio, en dólares: esta serie no suma dividendos, así que no se compara punto por punto con las otras cuatro.',
  world:
    'Rendimiento total bruto en dólares, con dividendos reinvertidos, sin costos ni impuestos.',
  eafe: 'Rendimiento total bruto en dólares, con dividendos reinvertidos, sin costos ni impuestos.',
  em: 'Rendimiento total bruto en dólares, con dividendos reinvertidos, sin costos ni impuestos.',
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
    label: 'Nasdaq-100, 2000 a 2002',
    basis: 'Fondo QQQ, cierres de fin de mes, con dividendos',
    span: 'Abril de 2000 a setiembre de 2002',
    depth: -81.08,
    recovery: 'Octubre de 2014, 175 meses después del máximo',
  },
  {
    id: 'sp500-2007-diario',
    label: 'S&P 500, 2007 a 2009',
    basis: 'Índice, cierres diarios, solo precio',
    span: '9 de octubre de 2007 a 9 de marzo de 2009',
    depth: -56.78,
    recovery: null,
  },
  {
    id: 'sp500-2007-mensual',
    label: 'S&P 500, 2007 a 2009',
    basis: 'Fondo SPY, cierres de fin de mes, con dividendos',
    span: 'Noviembre de 2007 a febrero de 2009',
    depth: -50.8,
    recovery: 'Marzo de 2012, 53 meses después del máximo',
  },
  {
    id: 'acwi-2007',
    label: 'MSCI ACWI, 2007 a 2009',
    basis: 'Índice, cierres diarios, rendimiento total bruto',
    span: '31 de octubre de 2007 a 9 de marzo de 2009',
    depth: -58.06,
    recovery: null,
  },
  {
    id: 'em-2007',
    label: 'MSCI Emergentes, 2007 a 2008',
    basis: 'Índice, cierres diarios, rendimiento total bruto',
    span: '29 de octubre de 2007 a 27 de octubre de 2008',
    depth: -65.14,
    recovery: null,
  },
  {
    id: 'sp500-2022',
    label: 'S&P 500, 2022',
    basis: 'Fondo SPY, cierres de fin de mes, con dividendos',
    span: 'Enero a setiembre de 2022',
    depth: -23.93,
    recovery: 'Diciembre de 2023, 24 meses después del máximo',
  },
  {
    id: 'nasdaq-2022',
    label: 'Nasdaq-100, 2022',
    basis: 'Fondo QQQ, cierres de fin de mes, con dividendos',
    span: 'Enero a diciembre de 2022',
    depth: -32.58,
    recovery: 'Diciembre de 2023',
  },
]

export const DRAWDOWN_COLUMNS: CompareColumn[] = [
  { id: 'base', label: 'Cómo se midió' },
  { id: 'tramo', label: 'Del máximo al mínimo' },
  { id: 'caida', label: 'Caída' },
  { id: 'recuperacion', label: 'Volvió al máximo' },
]

export const NO_RECOVERY_DATE = 'La fuente no da la fecha'

export const DRAWDOWN_TABLE_SOURCES: Source[] = [
  SOURCES.LAZYPORTFOLIO_QQQ,
  SOURCES.LAZYPORTFOLIO_SPY,
  SOURCES.WIKIPEDIA_BAJISTA_2007,
  SOURCES.MSCI_ACWI,
]

/* ── the entry-year lab ── */

export const ENTRY_KEYS: EntryKey[] = ['sp500', 'nasdaq100', 'em']

export const ENTRY_FIELDS: SliderDefinition<EntryFieldId>[] = [
  {
    id: 'start',
    label: 'Año de entrada',
    min: 1990,
    max: 2020,
    step: 1,
    initial: 2000,
    format: 'year',
  },
]

export const SCALE_OPTIONS: ChoiceOption<ScaleId>[] = [
  { value: 'lineal', label: 'Escala lineal' },
  { value: 'log', label: 'Escala logarítmica' },
]

export const ENTRY_SERIES: ChartSeries[] = [
  { key: 'sp500', label: 'S&P 500', color: 'signal' },
  { key: 'nasdaq100', label: 'Nasdaq-100 (solo precio)', color: 'alt' },
  { key: 'em', label: 'MSCI Emergentes', color: 'bear' },
]

export const ENTRY_SOURCES: Source[] = [
  SOURCES.SP500_TR,
  SOURCES.NASDAQ100_PRICE,
  SOURCES.NOVEL_INVESTOR,
  SOURCES.MSCI_ACWI,
  SOURCES.STOCKANALYSIS_QQQ,
]

export const SWATCHES: Record<ChartColor, string> = {
  signal: 'bg-signal',
  bull: 'bg-bull',
  bear: 'bg-bear',
  alt: 'bg-signal-alt',
  btc: 'bg-btc',
  muted: 'bg-muted-foreground',
  fg: 'bg-foreground',
}

/* ── S&P 500 and Nasdaq-100 side by side ── */

export const COMPARISON_COLUMNS: CompareColumn[] = [
  { id: 'sp500', label: 'S&P 500' },
  { id: 'nasdaq100', label: 'Nasdaq-100' },
]

/** The rows that are rules; the rows with figures are computed in utils. */
export const COMPARISON_RULES: CompareRow[] = [
  {
    id: 'incluye',
    label: 'Qué incluye',
    cells: {
      sp500:
        'Unas 500 empresas grandes de Estados Unidos, de todos los sectores',
      nasdaq100:
        '100 de las mayores empresas no financieras listadas en Nasdaq',
    },
  },
  {
    id: 'decide',
    label: 'Cómo se arma',
    cells: {
      sp500: 'Un comité elige entre las que cumplen los requisitos',
      nasdaq100: 'Por tamaño; la lista se rehace cada diciembre',
    },
  },
  {
    id: 'nuevas',
    label: 'Empresas nuevas',
    cells: {
      sp500: 'Al menos 12 meses en bolsa y ganancias positivas',
      nasdaq100:
        'Entrada rápida en 15 jornadas o menos si su valor la pondría entre las 40 mayores',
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
  'Una acción es una parte de una empresa. Su precio por el número de acciones da la capitalización bursátil, la medida con que se compara el tamaño de las empresas.',
  'Un índice es una lista de empresas con pesos. Cuando pesa por capitalización, unas pocas empresas grandes mueven buena parte del resultado, y su peso crece cuando suben.',
  'El S&P 500 tiene unas 500 empresas grandes de Estados Unidos que elige un comité. El Nasdaq-100 tiene 100 no financieras listadas en Nasdaq y está más concentrado.',
  'En noviembre de 2026, un índice del mundo entero tenía cerca de dos tercios en Estados Unidos. MSCI y FTSE clasifican distinto a Corea del Sur, y eso cambia lo que trae cada fondo.',
  'Un rendimiento histórico cambia con el año de entrada, con los dividendos y con la forma de medir las caídas, y está en dólares, antes de costos e impuestos. Describe un periodo pasado y no promete que se repita.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'peso-capitalizacion',
    prompt:
      'En un índice ponderado por capitalización, una empresa que vale diez veces más que otra…',
    options: [
      { id: 'a', text: 'Pesa lo mismo: cada empresa cuenta igual.' },
      { id: 'b', text: 'Pesa el doble.' },
      { id: 'c', text: 'Pesa diez veces más.' },
      { id: 'd', text: 'Queda fuera para no dominar el índice.' },
    ],
    answer: 'c',
    explanation:
      'El peso sigue al valor de mercado. Por eso las empresas más grandes mueven el índice mucho más que las pequeñas, y una acción que sube gana peso sin que nadie tenga que comprarla.',
  },
  {
    id: 'nasdaq-excluye',
    prompt: '¿Cuál de estas empresas no puede estar en el Nasdaq-100?',
    options: [
      { id: 'a', text: 'Un banco que cotiza en Nasdaq.' },
      { id: 'b', text: 'Un fabricante de chips que cotiza en Nasdaq.' },
      { id: 'c', text: 'Una cadena de supermercados que cotiza en Nasdaq.' },
      {
        id: 'd',
        text: 'Un fabricante de autos eléctricos que cotiza en Nasdaq.',
      },
    ],
    answer: 'a',
    explanation:
      'El índice deja fuera a las empresas financieras, que van en un índice aparte. No exige que sean de tecnología: el 4 de diciembre de 2026, Walmart, Costco y Tesla estaban entre sus quince mayores posiciones.',
  },
  {
    id: 'corea',
    prompt:
      'Alguien combina un fondo de países desarrollados que sigue un índice de MSCI con un fondo de emergentes que sigue un índice de FTSE. ¿Qué pasa con Corea del Sur?',
    options: [
      { id: 'a', text: 'Queda dos veces, una en cada fondo.' },
      { id: 'b', text: 'Queda solo en el fondo de desarrollados.' },
      { id: 'c', text: 'Queda solo en el fondo de emergentes.' },
      { id: 'd', text: 'No queda en ninguno de los dos.' },
    ],
    answer: 'd',
    explanation:
      'MSCI cuenta a Corea del Sur como emergente y FTSE como desarrollada. El fondo de desarrollados de MSCI no la trae y el de emergentes de FTSE tampoco. La combinación contraria la incluiría dos veces.',
  },
  {
    id: 'solo-precio',
    prompt:
      'Un gráfico compara el Nasdaq-100 «solo precio» con el S&P 500 «rendimiento total». ¿Qué diferencia hay entre las dos series?',
    options: [
      { id: 'a', text: 'Están en monedas distintas.' },
      {
        id: 'b',
        text: 'La del S&P 500 suma los dividendos reinvertidos y la del Nasdaq-100 no.',
      },
      { id: 'c', text: 'El rendimiento total ya descuenta la inflación.' },
      { id: 'd', text: 'Ninguna: son dos nombres para la misma medida.' },
    ],
    answer: 'b',
    explanation:
      'El rendimiento total supone que cada dividendo se reinvierte. Una serie de solo precio los deja fuera y queda por debajo de lo que recibió quien sí los cobró. Dos series se comparan bien cuando están medidas igual.',
  },
  {
    id: 'anio-entrada',
    prompt:
      'Entre 2010 y 2025, el S&P 500 rindió 14,1% al año y el MSCI Emergentes 5,1%, los dos con dividendos y en dólares. ¿Qué le pasó a quien entró a los dos al inicio de 1999 y se quedó hasta el cierre de 2025?',
    options: [
      {
        id: 'a',
        text: 'Le fue mucho mejor con el S&P 500, igual que en el otro periodo.',
      },
      {
        id: 'b',
        text: 'Los emergentes terminaron un poco arriba: 8,8% contra 8,5% al año.',
      },
      { id: 'c', text: 'Perdió plata con los dos índices.' },
      { id: 'd', text: 'Los dos rindieron exactamente lo mismo.' },
    ],
    answer: 'b',
    explanation:
      'Con entrada en 1999, el periodo incluye años muy buenos para los emergentes (1999 y de 2003 a 2007) y la caída del S&P 500 de 2000 a 2002. Las dos series se miden igual, así que la diferencia sale del año de entrada. Ningún periodo pasado dice cuál de los dos rendirá más en el siguiente.',
  },
]

export const TERMS = {
  ACCION: {
    id: 'accion',
    term: 'Acción',
    definition:
      'Fracción del capital de una empresa. Quien la compra pasa a ser dueño de una parte y participa de sus ganancias y de sus pérdidas.',
  },
  DIVIDENDO: {
    id: 'dividendo',
    term: 'Dividendo',
    definition:
      'Parte de las ganancias que una empresa reparte entre sus accionistas, por lo general en efectivo.',
  },
  BOLSA: {
    id: 'bolsa-de-valores',
    term: 'Bolsa de valores',
    definition:
      'Mercado organizado donde se compran y se venden acciones, bonos y otros títulos.',
  },
  OFERTA_PUBLICA_INICIAL: {
    id: 'oferta-publica-inicial',
    term: 'Oferta pública inicial',
    definition:
      'Primera venta de acciones de una empresa al público en una bolsa. En inglés, IPO.',
  },
  CAPITALIZACION: {
    id: 'capitalizacion-bursatil',
    term: 'Capitalización bursátil',
    definition:
      'Valor de mercado de una empresa: el precio de una acción multiplicado por el número de acciones. En inglés, market cap.',
  },
  INDICE: {
    id: 'indice-bursatil',
    term: 'Índice bursátil',
    definition:
      'Lista de títulos con una regla que decide cuáles entran y cuánto pesa cada uno. Resume en un número cómo se movió ese grupo.',
  },
  PONDERACION: {
    id: 'ponderacion-por-capitalizacion',
    term: 'Ponderación por capitalización',
    definition:
      'Forma de armar un índice en la que cada empresa pesa en proporción a su valor de mercado.',
  },
  FLOTANTE: {
    id: 'capital-flotante',
    term: 'Capital flotante',
    definition:
      'Acciones de una empresa que están disponibles para negociarse en bolsa, sin contar las que retienen fundadores, gobiernos u otros dueños estables. En inglés, free float.',
  },
  DESARROLLADO: {
    id: 'mercado-desarrollado',
    term: 'Mercado desarrollado',
    definition:
      'País que un proveedor de índices pone en su grupo principal, como Estados Unidos, Japón o el Reino Unido. Cada proveedor tiene su propia lista.',
  },
  EMERGENTE: {
    id: 'mercado-emergente',
    term: 'Mercado emergente',
    definition:
      'País que un proveedor de índices pone en un grupo aparte del de los desarrollados, como China, India, Taiwán o Brasil. La lista cambia de un proveedor a otro.',
  },
  RENDIMIENTO_TOTAL: {
    id: 'rendimiento-total',
    term: 'Rendimiento total',
    definition:
      'Rendimiento que suma al cambio de precio los dividendos, suponiendo que se reinvierten. Una serie de solo precio los deja fuera.',
  },
  DESVIACION: {
    id: 'desviacion-estandar',
    term: 'Desviación estándar',
    definition:
      'Medida de cuánto se alejan los rendimientos de su promedio. Cuanto más alta, más disparejos fueron los resultados de un periodo a otro.',
  },
  CAIDA_MAXIMA: {
    id: 'caida-maxima',
    term: 'Caída máxima',
    definition:
      'Mayor pérdida desde un punto alto hasta el punto más bajo que le siguió. En inglés, maximum drawdown.',
  },
} satisfies Record<string, GlossaryTerm>
