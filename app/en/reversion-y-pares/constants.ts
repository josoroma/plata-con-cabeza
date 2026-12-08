import { COSTA_RICA_RATES } from '@/app/(es)/reversion-y-pares/constants'
import type {
  CarryFieldId,
  Claim,
  FactorFund,
  MarkerKeyItem,
  PairsFieldId,
  PairsRegime,
  PatienceFieldId,
  ReversionFieldId,
  ReversionRegime,
  VerdictOption,
} from '@/app/(es)/reversion-y-pares/types'
import type { ChartDatum, ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type { LessonSectionLink } from '@/lib/course/types'
import { SHARED_TERMS_EN } from '@/lib/glossary/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import { SHARED_SOURCES_EN } from '@/lib/sources/constants'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'reversion-y-pares'

export const SECTIONS: LessonSectionLink[] = [
  {
    id: 'reversion',
    title: 'The short-term bounce pays whoever provides liquidity',
  },
  { id: 'pares', title: 'A pair pays as long as the relationship holds' },
  {
    id: 'carry',
    title: 'Carry collects the rate gap and bears the currency risk',
  },
  { id: 'primas', title: 'Premiums exist, but they pay out over decades' },
  {
    id: 'zoologico',
    title: 'Of hundreds of published anomalies, many fail a second test',
  },
  { id: 'repaso', title: 'Review' },
]

/* ── reversion lab ── */

export const REVERSION_FIELDS: SliderDefinition<ReversionFieldId>[] = [
  {
    id: 'entry',
    label: 'Entry, in standard deviations',
    min: 1,
    max: 3,
    step: 0.1,
    initial: 2,
    format: 'decimal',
  },
  {
    id: 'exit',
    label: 'Exit, in standard deviations',
    min: 0,
    max: 1,
    step: 0.1,
    initial: 0.5,
    format: 'decimal',
  },
  {
    id: 'cost',
    label: 'Cost per round-trip trade (assumption)',
    min: 0,
    max: 0.01,
    step: 0.0005,
    initial: 0.002,
    format: 'percent-fine',
  },
]

export const REVERSION_REGIMES: ChoiceOption<ReversionRegime>[] = [
  { value: 'resorte', label: 'Returns to its mean' },
  { value: 'tendencia', label: 'Turns into a trend' },
]

export const REVERSION_MARKER_KEY: MarkerKeyItem[] = [
  {
    id: 'abre',
    label: 'Blue: opens (pointing up buys, pointing down sells short)',
    swatch: 'bg-signal',
  },
  { id: 'gano', label: 'Green: closes with a gain', swatch: 'bg-bull' },
  { id: 'perdio', label: 'Red: closes with a loss', swatch: 'bg-bear' },
  {
    id: 'cambio',
    label: 'Grey: the series changes behaviour',
    swatch: 'bg-muted-foreground',
  },
]

export const CONTRARIAN_SERIES: ChartSeries[] = [
  {
    key: 'rendimiento',
    label: 'Average daily return, before costs',
    color: 'signal',
  },
]

/* ── pairs simulator ── */

export const PAIRS_FIELDS: SliderDefinition<PairsFieldId>[] = [
  {
    id: 'entry',
    label: 'Entry, in standard deviations',
    min: 1,
    max: 3,
    step: 0.1,
    initial: 2,
    format: 'decimal',
  },
  {
    id: 'exit',
    label: 'Exit, in standard deviations',
    min: 0,
    max: 1.5,
    step: 0.1,
    initial: 0.5,
    format: 'decimal',
  },
]

export const PAIRS_REGIMES: ChoiceOption<PairsRegime>[] = [
  { value: 'estable', label: 'The relationship holds' },
  { value: 'rota', label: 'It breaks' },
]

export const PAIRS_MARKER_KEY: MarkerKeyItem[] = [
  {
    id: 'abre',
    label:
      'Blue: opens (pointing up buys A and sells B short; pointing down, the reverse)',
    swatch: 'bg-signal',
  },
  { id: 'gano', label: 'Green: closes with a gain', swatch: 'bg-bull' },
  { id: 'perdio', label: 'Red: closes with a loss', swatch: 'bg-bear' },
  {
    id: 'marcas',
    label: 'Grey: trading starts or the relationship breaks',
    swatch: 'bg-muted-foreground',
  },
]

/** Rad, Low and Faff (2016), mean monthly excess return by method (abstract, approximate). */
export const PAIRS_METHODS: ChartDatum[] = [
  { metodo: 'Distance', antes: 0.0091, despues: 0.0038 },
  { metodo: 'Cointegration', antes: 0.0085, despues: 0.0033 },
  { metodo: 'Copula', antes: 0.0043, despues: 0.0005 },
]

export const PAIRS_METHOD_SERIES: ChartSeries[] = [
  { key: 'antes', label: 'Before costs', color: 'muted' },
  { key: 'despues', label: 'After costs', color: 'signal' },
]

/* ── carry ── */

export const CARRY_FIELDS: SliderDefinition<CarryFieldId>[] = [
  {
    id: 'amount',
    label: 'Amount you save',
    min: 1_000_000,
    max: 20_000_000,
    step: 500_000,
    initial: 5_000_000,
    format: 'colones',
  },
  {
    id: 'colones',
    label: 'Gross one-year rate in colones',
    min: 0.03,
    max: 0.09,
    step: 0.001,
    initial: COSTA_RICA_RATES.colonesDeposit,
    format: 'percent',
  },
  {
    id: 'dollars',
    label: 'Gross one-year rate in dollars',
    min: 0.02,
    max: 0.07,
    step: 0.001,
    initial: COSTA_RICA_RATES.dollarsDeposit,
    format: 'percent',
  },
  {
    id: 'withholding',
    label: 'Withholding on the interest',
    min: 0,
    max: 0.25,
    step: 0.01,
    initial: COSTA_RICA_RATES.withholding,
    format: 'percent',
  },
  {
    id: 'exchange',
    label: 'Change in the dollar over the year (assumption)',
    min: -0.15,
    max: 0.15,
    step: 0.005,
    initial: 0,
    format: 'signed-percent',
  },
]

export const CARRY_SERIES: ChartSeries[] = [
  { key: 'colones', label: 'Savings in colones', color: 'signal' },
  {
    key: 'dolares',
    label: 'Savings in dollars, converted to colones',
    color: 'alt',
  },
]

/* ── premiums ── */

export const PATIENCE_FIELDS: SliderDefinition<PatienceFieldId>[] = [
  {
    id: 'premium',
    label: 'Annual premium (assumption)',
    min: 0,
    max: 0.06,
    step: 0.005,
    initial: 0.03,
    format: 'percent',
  },
  {
    id: 'volatility',
    label: 'Annual volatility of the premium (assumption)',
    min: 0.02,
    max: 0.2,
    step: 0.01,
    initial: 0.1,
    format: 'percent',
  },
]

export const PATIENCE_SERIES: ChartSeries[] = [
  {
    key: 'probabilidad',
    label: 'Chance that the cumulative premium is still negative',
    color: 'bear',
  },
]

/** Issuer data: iShares at 4 December 2026, Avantis at 30 November 2026. */
export const FACTOR_FUNDS: FactorFund[] = [
  {
    id: 'mtum',
    ticker: 'MTUM',
    factor: 'Momentum',
    expense: 0.0015,
    assets: 16_530,
    inception: '2013-04-16',
    holdings: 125,
    yearReturn: 0.0901,
    returnDate: '2026-12-03',
  },
  {
    id: 'qual',
    ticker: 'QUAL',
    factor: 'Quality',
    expense: 0.0015,
    assets: 46_770,
    inception: '2013-07-16',
    holdings: 125,
    yearReturn: 0.108,
    returnDate: '2026-12-03',
  },
  {
    id: 'usmv',
    ticker: 'USMV',
    factor: 'Minimum volatility',
    expense: 0.0015,
    assets: 24_320,
    inception: '2011-10-18',
    holdings: 174,
    yearReturn: 0.1082,
    returnDate: '2026-12-03',
  },
  {
    id: 'vlue',
    ticker: 'VLUE',
    factor: 'Value',
    expense: 0.0015,
    assets: 8_830,
    inception: '2013-04-16',
    holdings: 150,
    yearReturn: 0.3845,
    returnDate: '2026-12-03',
  },
  {
    id: 'avuv',
    ticker: 'AVUV',
    factor: 'Small-cap value',
    expense: 0.0025,
    assets: null,
    inception: null,
    holdings: null,
    yearReturn: 0.1796,
    returnDate: '2026-11-30',
  },
]

/** What a cell says when the issuer page did not show the figure. */
export const NOT_SHOWN = 'Not shown on the page'

/* ── claim drill ── */

export const VERDICT_OPTIONS: VerdictOption[] = [
  { id: 'solida', name: 'Solid evidence' },
  { id: 'dudosa', name: 'Doubtful' },
  { id: 'ruido', name: 'Noise' },
]

export const CLAIMS: Claim[] = [
  {
    id: 'valor',
    text: 'Stocks that were cheap relative to their book value returned more than expensive ones for decades, in many countries, and the difference survived the costs of an institutional manager.',
    verdict: 'solida',
    reason:
      'It meets what this lesson asks of a premium: decades of data, replications in other countries and studies of costs. Solid does not mean steady: value went through a bad run from 2007 to 2020.',
  },
  {
    id: 'fechas',
    text: 'After testing 8,000 date combinations, an investing channel found that buying on the third Tuesday of each month and selling the following Thursday returned 14% a year since 1990.',
    verdict: 'ruido',
    reason:
      'Among thousands of rules tested, one comes out a winner by chance. Without an adjustment for all the combinations that were tried, that 14% cannot tell a good rule from a lucky one.',
  },
  {
    id: 'factor-nuevo',
    text: 'A factor published this year has a t-statistic of 2.2 in a single sample of US stocks.',
    verdict: 'dudosa',
    reason:
      'It clears the traditional bar of 2, but not the bar of 3 that Harvey, Liu and Zhu propose after hundreds of factors tested. It has yet to be seen in other countries and in the years after its publication.',
  },
  {
    id: 'rentabilidad',
    text: 'Companies with more gross profit per dollar of assets returned more than less profitable ones, even though they tended to be more expensive and larger.',
    verdict: 'solida',
    reason:
      'Gross profitability predicted returns almost as well as the book-to-price ratio and, added to value, improved those strategies considerably, especially among large, liquid stocks. Quality, which includes profitability, also showed up in many countries outside the United States.',
  },
  {
    id: 'reversion-diaria',
    text: 'A daily reversal backtest on small stocks made 80% a year between 2015 and 2025. It includes neither commissions nor the bid-ask spread.',
    verdict: 'ruido',
    reason:
      'In small stocks, much of that bounce is the jump between the buying and the selling price, which the backtest hands out for free. Short-term reversal did not survive costs even for an institutional manager.',
  },
  {
    id: 'feriados',
    text: 'Between 1963 and 1982, on the day before a holiday the US stock market returned several times what it did on a normal day.',
    verdict: 'dudosa',
    reason:
      'The figure exists for that period, but in the test by Sullivan, Timmermann and White calendar effects lost significance once all the date rules that could have been tested were counted, and several seem to have weakened after they were published.',
  },
  {
    id: 'momentum',
    text: 'The stocks that rose the most over the past 12 months kept beating the rest in almost a century of data, in many markets, and the effect survived institutional costs.',
    verdict: 'solida',
    reason:
      'This is the momentum from the previous lesson: long data, international replications and studies of costs. Solid does not mean safe: momentum has had sharp crashes when beaten-down stocks bounce back.',
  },
  {
    id: 'domingos',
    text: 'Bitcoin rose on Sunday in 7 of the last 10 weeks, so the best move is to buy on Saturdays.',
    verdict: 'ruido',
    reason:
      'Ten weeks are not enough to separate a pattern from chance: with a fair coin, 7 or more heads in 10 tosses come up roughly once in every six tries.',
  },
  {
    id: 'tamano',
    text: 'Small stocks return more than large ones, period.',
    verdict: 'dudosa',
    reason:
      'On its own, the size effect drew criticism for a weak track record, and according to Schwert it seems to have weakened after it was published. It became more stable when Asness and his co-authors controlled for quality, that is, when they separated the good small companies from the bad ones.',
  },
]

/* ── sources ── */

export const SOURCES = {
  KHANDANI_LO_2007: {
    id: 'khandani-lo-2007',
    short: 'Khandani and Lo',
    title: 'What happened to the quants in August 2007?',
    publisher: 'MIT, working paper',
    url: 'https://web.mit.edu/Alo/www/Papers/august07.pdf',
    published: '2007-09-20',
    accessed: '2026-12-07',
    note: 'Lo and MacKinlay’s contrarian rule in US stocks: average daily return in 1995, 2000 and 2007, and results from August 7 to 10, 2007, with and without leverage. Before costs. In the 8-to-1 leverage, the authors add up what was bought and what was sold short, so the results are multiplied by four.',
  },
  KHANDANI_LO_2008: {
    id: 'khandani-lo-2008',
    short: 'Khandani and Lo',
    title:
      'What happened to the quants in August 2007? Evidence from factors and transactions data',
    publisher:
      'NBER, working paper 14465; Journal of Financial Markets, 14(1), 2011',
    url: 'https://www.nber.org/papers/w14465',
    published: '2008-11',
    accessed: '2026-12-07',
    note: 'The abstract was read.',
  },
  LEHMANN_1990: {
    id: 'lehmann-1990',
    short: 'Lehmann',
    title: 'Fads, martingales, and market efficiency',
    publisher: 'The Quarterly Journal of Economics, 105(1), 1–28',
    url: 'https://ideas.repec.org/a/oup/qjecon/v105y1990i1p1-28..html',
    published: '1990',
    accessed: '2026-12-07',
    note: 'Weekly reversals in US stocks. The abstract was read, not the tables.',
  },
  LO_MACKINLAY_1990: {
    id: 'lo-mackinlay-1990',
    short: 'Lo and MacKinlay',
    title: 'When are contrarian profits due to stock market overreaction?',
    publisher: 'The Review of Financial Studies, 3(2), 175–205',
    url: 'https://nber.org/papers/w2977',
    published: '1990',
    accessed: '2026-12-07',
    note: 'The abstract was read, on the page of NBER working paper 2977.',
  },
  NAGEL_2012: {
    id: 'nagel-2012',
    short: 'Nagel',
    title: 'Evaporating liquidity',
    publisher:
      'NBER, working paper 17653; The Review of Financial Studies, 25(7), 2012',
    url: 'https://www.nber.org/papers/w17653',
    published: '2011-12',
    accessed: '2026-12-07',
  },
  FRAZZINI_ISRAEL_MOSKOWITZ_2012: {
    id: 'frazzini-israel-moskowitz-2012',
    short: 'Frazzini et al.',
    title: 'Trading costs of asset pricing anomalies',
    publisher: 'AQR Capital Management, working paper',
    url: 'https://www.aqr.com/Insights/Research/Working-Paper/Trading-Costs-of-Asset-Pricing-Anomalies',
    published: '2012-12-05',
    accessed: '2026-12-07',
    note: 'An institutional manager’s real trading costs applied to size, value, momentum and short-term reversal.',
  },
  CHONG_NG_LIEW_2014: {
    id: 'chong-ng-liew-2014',
    short: 'Chong et al.',
    title: 'Revisiting the performance of MACD and RSI oscillators',
    publisher: 'Journal of Risk and Financial Management, 7(1)',
    url: 'https://www.mdpi.com/1911-8074/7/1/1',
    published: '2014',
    accessed: '2026-12-07',
    note: 'The article was read: daily closing prices from January 1976 to December 2002 on five indexes (Milan Comit General, S&P/TSX Composite, DAX 30, Dow Jones Industrials and Nikkei 225). Only the MACD(12,26,0) and RSI(21,50) rules, the latter buying when the RSI crosses 50 upward, gave significant abnormal profits consistently, in Milan and Toronto.',
  },
  GATEV_2006: {
    id: 'gatev-goetzmann-rouwenhorst-2006',
    short: 'Gatev et al.',
    title: 'Pairs trading: performance of a relative-value arbitrage rule',
    publisher: 'The Review of Financial Studies, 19(3), 797–827',
    url: 'https://ideas.repec.org/a/oup/rfinst/v19y2006i3p797-827.html',
    published: '2006',
    accessed: '2026-12-07',
    note: 'The abstract was read. Daily data on US stocks, 1962–2002. Excess returns of self-financing portfolios, before costs. Approximate figure.',
  },
  DO_FAFF_2010: {
    id: 'do-faff-2010',
    short: 'Do and Faff',
    title: 'Does simple pairs trading still work?',
    publisher: 'Financial Analysts Journal, 66(4), 83–95',
    url: 'https://econpapers.repec.org/RePEc:taf:ufajxx:v:66:y:2010:i:4:p:83-95',
    published: '2010',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: fragments of the abstract were read, not the article. Approximate figures.',
  },
  DO_FAFF_2012: {
    id: 'do-faff-2012',
    short: 'Do and Faff',
    title: 'Are pairs trading profits robust to trading costs?',
    publisher: 'Journal of Financial Research, 35(2), 261–287',
    url: 'https://strathprints.strath.ac.uk/41722/',
    published: '2012',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: abstract from the University of Strathclyde repository, read through a search engine. Approximate figures.',
  },
  RAD_LOW_FAFF_2016: {
    id: 'rad-low-faff-2016',
    short: 'Rad et al.',
    title:
      'The profitability of pairs trading strategies: distance, cointegration and copula methods',
    publisher: 'Quantitative Finance, 16(10), 1541–1558',
    url: 'https://econpapers.repec.org/RePEc:taf:quantf:v:16:y:2016:i:10:p:1541-1558',
    published: '2016',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: abstract read through a search engine. US stocks, 1962–2014. Approximate figures.',
  },
  FED_HISTORY_LTCM: {
    id: 'federal-reserve-history-ltcm',
    short: 'Federal Reserve History',
    title: 'Near failure of Long-Term Capital Management',
    publisher: 'Federal Reserve History (Fleming and Liu)',
    url: 'https://www.federalreservehistory.org/essays/ltcm-near-failure',
    published: '2013-11-22',
    accessed: '2026-12-07',
  },
  KOIJEN_2013: {
    id: 'koijen-moskowitz-pedersen-vrugt-2013',
    short: 'Koijen et al.',
    title: 'Carry',
    publisher: 'NBER, working paper 19325; Journal of Financial Economics',
    url: 'https://www.nber.org/system/files/working_papers/w19325/w19325.pdf',
    published: '2013-08',
    accessed: '2026-12-07',
    note: 'Sharpe ratios of the carry strategies by asset class and combined, with data through September 2012, and the three worst drawdowns of global carry. The authors warn that carry faces higher transaction costs than the passive strategy.',
  },
  BRUNNERMEIER_2008: {
    id: 'brunnermeier-nagel-pedersen-2008',
    short: 'Brunnermeier et al.',
    title: 'Carry trades and currency crashes',
    publisher: 'NBER, working paper 14473; NBER Macroeconomics Annual 2008',
    url: 'https://www.nber.org/papers/w14473',
    published: '2008-11',
    accessed: '2026-12-07',
  },
  BIS_2024: {
    id: 'bis-bulletin-90',
    short: 'BIS',
    title: 'The market turbulence and carry trade unwind of August 2024',
    publisher: 'Bank for International Settlements, BIS Bulletin 90',
    url: 'https://www.bis.org/publ/bisbull90.htm',
    published: '2024-08-27',
    accessed: '2026-12-07',
    note: 'A mid-range, approximate estimate of the yen-funded carry positions before the episode.',
  },
  REUTERS_NIKKEI_2024: {
    id: 'reuters-nikkei-2024-08-05',
    short: 'Reuters',
    title: 'Nikkei 225 fall of August 5, 2024',
    publisher: 'Reuters, in the Philippine Daily Inquirer',
    url: 'https://business.inquirer.net/?p=473120',
    published: '2024-08-05',
    accessed: '2026-12-07',
    note: 'Secondary source: a republished wire story. The figures in the text are approximate.',
  },
  SEC_DBV_2023: {
    id: 'sec-invesco-dbv-2023',
    short: 'SEC',
    title: 'Invesco DB G10 Currency Harvest Fund: prospectus supplement 424B3',
    publisher: 'U.S. Securities and Exchange Commission',
    url: 'https://sec.gov/Archives/edgar/data/1354730/000119312523013247/d407214d424b3.htm',
    published: '2023-01',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: the fund’s liquidation was taken from a summary of the supplement.',
  },
  BCCR_TPM_2026_11: SHARED_SOURCES_EN.BCCR_TPM_2026_11,
  FED_OPEN_MARKET: SHARED_SOURCES_EN.FED_OPERACIONES_MERCADO_ABIERTO,
  BCCR_IMCE_2026_10: SHARED_SOURCES_EN.BCCR_IMCE_2026_10,
  LEY_9635: SHARED_SOURCES_EN.LEY_9635,
  BAC_CDP: SHARED_SOURCES_EN.BAC_CDP,
  EF_TIPO_DE_CAMBIO_2022: SHARED_SOURCES_EN.EL_FINANCIERO_TIPO_DE_CAMBIO_2022,
  DELFINO_TIPO_DE_CAMBIO_2018: SHARED_SOURCES_EN.DELFINO_TIPO_DE_CAMBIO_2018,
  NACION_TIPO_DE_CAMBIO_2026_11: {
    id: 'la-nacion-tipo-de-cambio-2026-11-20',
    short: 'La Nación',
    title: 'Del récord de casi 700 a caer bajo los 450…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/del-record-de-casi-700-a-caer-bajo-los-450-las/PCKNNW2XUVC3NB7N75YAK7F2G4/story/',
    published: '2026-11-20',
    accessed: '2026-12-07',
    note: 'Monex weighted average: ranges for 2023 to 2025 and for 2026 through November 19. Press: the BCCR series could not be read.',
  },
  NACION_TIPO_DE_CAMBIO_2026_12:
    SHARED_SOURCES_EN.LA_NACION_TIPO_DE_CAMBIO_2026_12_05,
  FAMA_FRENCH_1992: {
    id: 'fama-french-1992',
    short: 'Fama and French',
    title: 'The cross-section of expected stock returns',
    publisher: 'The Journal of Finance, 47(2), 427–465',
    url: 'https://ideas.repec.org/a/bla/jfinan/v47y1992i2p427-65.html',
    published: '1992',
    accessed: '2026-12-07',
  },
  ARNOTT_2021: {
    id: 'arnott-harvey-kalesnik-linnainmaa-2021',
    short: 'Arnott et al.',
    title: 'Reports of value’s death may be greatly exaggerated',
    publisher: 'Financial Analysts Journal, 77(1), 44–67',
    url: 'https://ideas.repec.org/a/taf/ufajxx/v77y2021i1p44-67.html',
    published: '2021',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: abstract read through a search engine. Approximate figures.',
  },
  FTSE_RUSSELL_2022: {
    id: 'ftse-russell-spotlight-2022-q4',
    short: 'FTSE Russell',
    title: 'US quarterly spotlight, Q4 2022',
    publisher: 'FTSE Russell (LSEG)',
    url: 'https://www.lseg.com/content/dam/ftse-russell/en_us/documents/research/us_russell_quarterly_spotlight_q4_2022_final_1.pdf',
    published: '2022',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: the 2022 returns were taken from a summary. Approximate figures.',
  },
  NOVY_MARX_2010: {
    id: 'novy-marx-2010',
    short: 'Novy-Marx',
    title: 'The other side of value: the gross profitability premium',
    publisher:
      'NBER, working paper 15940; Journal of Financial Economics, 108(1), 2013',
    url: 'https://www.nber.org/papers/w15940',
    published: '2010-04',
    accessed: '2026-12-07',
  },
  QMJ_2018: {
    id: 'asness-frazzini-pedersen-2018',
    short: 'Asness et al., quality',
    title: 'Quality minus junk',
    publisher: 'Review of Accounting Studies, 24(1), 34–112',
    url: 'https://link.springer.com/10.1007/s11142-018-9470-2',
    published: '2018-11-05',
    accessed: '2026-12-07',
    note: 'The number of countries was taken from a secondary source.',
  },
  BAB_2010: {
    id: 'frazzini-pedersen-2010',
    short: 'Frazzini and Pedersen',
    title: 'Betting against beta',
    publisher: 'NBER, working paper 16601',
    url: 'https://www.nber.org/papers/w16601',
    published: '2010-12',
    accessed: '2026-12-07',
    note: 'The abstract was read.',
  },
  NOVY_MARX_VELIKOV_2022: {
    id: 'novy-marx-velikov-2022',
    short: 'Novy-Marx and Velikov',
    title: 'Betting against betting against beta',
    publisher: 'Journal of Financial Economics, 143(1), 80–106',
    url: 'https://ideas.repec.org/a/eee/jfinec/v143y2022i1p80-106.html',
    published: '2022',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: abstract read through a search engine.',
  },
  BAKER_2011: {
    id: 'baker-bradley-wurgler-2011',
    short: 'Baker et al.',
    title:
      'Benchmarks as limits to arbitrage: understanding the low-volatility anomaly',
    publisher: 'Financial Analysts Journal, 67(1), 40–54',
    url: 'https://ideas.repec.org/a/taf/ufajxx/v67y2011i1p40-54.html',
    published: '2011',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: abstract read through a search engine. Approximate figures, without costs.',
  },
  ASNESS_SIZE_2018: {
    id: 'asness-et-al-2018-tamano',
    short: 'Asness et al., size',
    title: 'Size matters, if you control your junk',
    publisher: 'Journal of Financial Economics, 129(3), 479–509',
    url: 'https://econpapers.repec.org/RePEc:eee:jfinec:v:129:y:2018:i:3:p:479-509',
    published: '2018',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: abstract read through a search engine. Approximate figures.',
  },
  ISHARES_MTUM: SHARED_SOURCES_EN.ISHARES_MTUM,
  ISHARES_QUAL: {
    id: 'ishares-qual',
    short: 'iShares QUAL',
    title: 'iShares MSCI USA Quality Factor ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/256101/ishares-msci-usa-quality-factor-etf',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Expense ratio, net assets as of December 4, 2026, inception date, number of holdings and net asset value return in 2026 through December 3.',
  },
  ISHARES_USMV: {
    id: 'ishares-usmv',
    short: 'iShares USMV',
    title: 'iShares MSCI USA Min Vol Factor ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239695/ishares-msci-usa-minimum-volatility-etf',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Expense ratio, net assets as of December 4, 2026, inception date, number of holdings and net asset value return in 2026 through December 3.',
  },
  ISHARES_VLUE: {
    id: 'ishares-vlue',
    short: 'iShares VLUE',
    title: 'iShares MSCI USA Value Factor ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/251616/ishares-msci-usa-value-factor-etf',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Expense ratio, net assets as of December 4, 2026, inception date, number of holdings and net asset value return in 2026 through December 3.',
  },
  AVANTIS_AVUV: {
    id: 'avantis-avuv',
    short: 'Avantis AVUV',
    title: 'Avantis U.S. Small Cap Value ETF',
    publisher: 'Avantis Investors',
    url: 'https://www.avantisinvestors.com/avantis-investments/avantis-us-small-cap-value-etf/',
    published: '2026-11-30',
    accessed: '2026-12-07',
    note: 'Expense ratio as of January 1, 2026 and return in 2026 through November 30. The page did not show net assets, inception date or number of holdings.',
  },
  MORNINGSTAR_GAP: SHARED_SOURCES_EN.MORNINGSTAR_MIND_THE_GAP_2026,
  HARVEY_LIU_ZHU_2014: {
    id: 'harvey-liu-zhu-2014',
    short: 'Harvey et al.',
    title: '…and the cross-section of expected returns',
    publisher:
      'NBER, working paper 20592; The Review of Financial Studies, 29(1), 2016',
    url: 'https://www.nber.org/papers/w20592',
    published: '2014-10',
    accessed: '2026-12-07',
    note: 'The abstract was read.',
  },
  HOU_XUE_ZHANG_2017: {
    id: 'hou-xue-zhang-2017',
    short: 'Hou et al.',
    title: 'Replicating anomalies',
    publisher:
      'NBER, working paper 23394; The Review of Financial Studies, 33(5), 2020',
    url: 'https://www.nber.org/papers/w23394',
    published: '2017-05',
    accessed: '2026-12-07',
    note: 'The abstract of the 2017 working paper was read, with 447 anomalies: 286 (64%) not significant at 5%, among them 95 of 102 liquidity variables, and 380 (85%) with a t below 3. In the text, approximate figures. The figures in the published version were not verified.',
  },
  JENSEN_KELLY_PEDERSEN_2021: {
    id: 'jensen-kelly-pedersen-2021',
    short: 'Jensen et al.',
    title: 'Is there a replication crisis in finance?',
    publisher: 'NBER, working paper 28432; The Journal of Finance, 78(5), 2023',
    url: 'https://www.nber.org/papers/w28432',
    published: '2021-02',
    accessed: '2026-12-07',
    note: 'The abstract was read.',
  },
  MCLEAN_PONTIFF_2016: SHARED_SOURCES_EN.MCLEAN_PONTIFF_2016,
  ARIEL_1990: {
    id: 'ariel-1990',
    short: 'Ariel',
    title:
      'High stock returns before holidays: existence and evidence on possible causes',
    publisher: 'The Journal of Finance, 45(5), 1611–1626',
    url: 'https://ideas.repec.org/a/bla/jfinan/v45y1990i5p1611-26.html',
    published: '1990',
    accessed: '2026-12-07',
    note: 'The abstract was read. Approximate figures.',
  },
  MCCONNELL_XU_2008: {
    id: 'mcconnell-xu-2008',
    short: 'McConnell and Xu',
    title: 'Equity returns at the turn of the month',
    publisher: 'Financial Analysts Journal, 64(2), 49–64',
    url: 'https://rpc.cfainstitute.org/research/financial-analysts-journal/2008/equity-returns-at-the-turn-of-the-month',
    published: '2008',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: abstract read through a search engine. Approximate figures.',
  },
  SCHWERT_2002: {
    id: 'schwert-2002',
    short: 'Schwert',
    title: 'Anomalies and market efficiency',
    publisher:
      'NBER, working paper 9277; Handbook of the Economics of Finance, 2003',
    url: 'https://www.nber.org/papers/w9277',
    published: '2002',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: abstract read through a search engine.',
  },
  BOUMAN_JACOBSEN_2002: {
    id: 'bouman-jacobsen-2002',
    short: 'Bouman and Jacobsen',
    title: 'The Halloween indicator, “Sell in May and go away”: another puzzle',
    publisher: 'American Economic Review, 92(5), 1618–1635',
    url: 'https://repub.eur.nl/pub/53883',
    published: '2002',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: the Erasmus University repository record and an abstract. Approximate figures.',
  },
  ANDRADE_2013: {
    id: 'andrade-chhaochharia-fuerst-2013',
    short: 'Andrade et al.',
    title: '“Sell in May and go away” just won’t go away',
    publisher: 'Financial Analysts Journal, 69(4), 94–105',
    url: 'https://ideas.repec.org/a/taf/ufajxx/v69y2013i4p94-105.html',
    published: '2013',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: abstract read through a search engine. Approximate figures.',
  },
  SULLIVAN_TIMMERMANN_WHITE_2001: {
    id: 'sullivan-timmermann-white-2001',
    short: 'Sullivan et al.',
    title:
      'Dangers of data mining: the case of calendar effects in stock returns',
    publisher: 'Journal of Econometrics, 105(1), 249–286',
    url: 'https://ideas.repec.org/a/eee/econom/v105y2001i1p249-286.html',
    published: '2001',
    accessed: '2026-12-07',
    note: 'Secondary source for this course: abstract read through a search engine. The number of rules is the one in the working paper.',
  },
} satisfies Record<string, Source>

/* ── glossary ── */

export const TERMS = {
  REVERSION_A_LA_MEDIA: SHARED_TERMS_EN.REVERSION_A_LA_MEDIA,
  REVERSION_DE_CORTO_PLAZO: {
    id: 'reversion-de-corto-plazo',
    term: 'Short-term reversal',
    definition:
      'The tendency of the stocks that fell the most over a week or a month to recover part of the fall in the next period, and of those that rose the most to give back part of the rise.',
  },
  PROVEEDOR_DE_LIQUIDEZ: {
    id: 'proveedor-de-liquidez',
    term: 'Liquidity provider',
    definition:
      'Someone who buys when another trader needs to sell quickly, or sells when another needs to buy quickly, and charges for that immediacy in the price.',
  },
  VENTA_EN_CORTO: {
    id: 'venta-en-corto',
    term: 'Short sale',
    definition:
      'Selling borrowed shares to buy them back later and return them. It gains if the price falls and loses, with no natural limit, if it rises. While it lasts, the seller pays for the share loan and for any dividends the company pays out.',
  },
  PUNTAJE_Z: {
    id: 'puntaje-z',
    term: 'Z-score',
    definition:
      'The distance between a value and its average, measured in standard deviations. A z-score of −2 says the value is two standard deviations below its average.',
  },
  APALANCAMIENTO: SHARED_TERMS_EN.APALANCAMIENTO,
  ARBITRAJE_ESTADISTICO: {
    id: 'arbitraje-estadistico',
    term: 'Statistical arbitrage',
    definition:
      'A family of strategies that buy and sell similar assets at the same time to bet that the gaps between their prices return to normal. It is not risk-free arbitrage: it depends on the relationship holding.',
  },
  TRADING_DE_PARES: {
    id: 'trading-de-pares',
    term: 'Pairs trading',
    definition:
      'A strategy that looks for two stocks whose prices have moved together and, when they drift apart, buys the one that became cheap and sells short the one that became expensive, to close when they come back together.',
  },
  COINTEGRACION: {
    id: 'cointegracion',
    term: 'Cointegration',
    definition:
      'A relationship between two prices that can each move without limit, but whose fixed combination (for example, the price of A minus 1.3 times the price of B) keeps coming back to the same average. It asks for more than correlation, which only measures whether they moved together.',
  },
  CARRY: {
    id: 'carry',
    term: 'Carry',
    definition:
      'What an asset yields if its price does not change: the rate difference between two currencies, a stock’s dividend or what is earned by rolling over a futures contract. A carry strategy buys what pays the most carry and funds itself with what pays the least.',
  },
  TPM: SHARED_TERMS_EN.TPM,
  RETENCION_EN_LA_FUENTE: SHARED_TERMS_EN.RETENCION_EN_LA_FUENTE,
  PREMIO_POR_AHORRAR_EN_COLONES: {
    id: 'premio-por-ahorrar-en-colones',
    term: 'Premium for saving in colones',
    definition:
      'An indicator of the Banco Central de Costa Rica (premio por ahorrar en colones): the rate on colón deposits minus the rate on dollar deposits, after converting the latter into colones with the exchange-rate change the market expects.',
  },
  MONEX: SHARED_TERMS_EN.MONEX,
  INVERSION_POR_FACTORES: {
    id: 'inversion-por-factores',
    term: 'Factor investing',
    definition:
      'Tilting a portfolio toward stocks with a trait (cheap, profitable, low-volatility, small) that research associated with higher average returns over long periods.',
  },
  ACCIONES_DE_VALOR: {
    id: 'acciones-de-valor',
    term: 'Value stocks',
    definition:
      'Stocks that are cheap relative to an accounting measure, such as book value or earnings. The value premium is what they returned above expensive stocks, called growth stocks.',
  },
  BETA: {
    id: 'beta',
    term: 'Beta',
    definition:
      'How much a stock moves, on average, when the market moves 1%. With a beta of 1.5, the stock tends to move 1.5% for every 1% move in the market.',
  },
  ZOOLOGICO_DE_FACTORES: {
    id: 'zoologico-de-factores',
    term: 'Factor zoo',
    definition:
      'The name researchers give to the hundreds of factors and anomalies published to explain stock returns, many of which do not hold up in a second test.',
  },
  EFECTO_CALENDARIO: {
    id: 'efecto-calendario',
    term: 'Calendar effect',
    definition:
      'A pattern of returns tied to a date: the day before a holiday, the turn of the month, January or the November-to-April season.',
  },
} satisfies Record<string, GlossaryTerm>

/* ── review ── */

export const KEY_POINTS: string[] = [
  'Short-term reversal pays whoever provides liquidity when others need to sell. That pay shrank with competition, did not survive an institutional manager’s costs, and the rule can lose suddenly when liquidity pulls back, as in August 2007.',
  'A pair makes money as long as the relationship between the two prices holds. When it breaks, the loss grows with no natural limit, and with leverage it can sink an entire fund, as nearly happened to LTCM in 1998.',
  'Carry collects a rate difference in exchange for a risk that arrives all at once. In Costa Rica, saving in colones or borrowing in dollars is a carry decision, and a small move in the exchange rate can wipe out a year’s difference.',
  'The value, profitability and low-volatility premiums have decades of evidence, but they can spend more than ten years against you. Whoever buys the factor after its best year and sells in the bad run ends up with the worst of both moments.',
  'Many published anomalies did not pass a second demanding test, and on average they returned considerably less after publication. A calendar rule or a new factor needs more than a good backtest.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'liquidez',
    prompt:
      'According to Nagel, what is the profit of a short-term reversal rule, above all?',
    options: [
      {
        id: 'a',
        text: 'An error by the indexes when they calculate closing prices.',
      },
      {
        id: 'b',
        text: 'The payment for providing liquidity to whoever needs to sell or buy in a hurry.',
      },
      {
        id: 'c',
        text: 'The reward for guessing the next week’s news.',
      },
      {
        id: 'd',
        text: 'An extra dividend paid by the stocks that fell the most.',
      },
    ],
    answer: 'b',
    explanation:
      'Whoever buys what others sell urgently collects a premium when the price recovers, like a market maker. That is why the profit rose when liquidity was scarce, as between 2007 and 2009, and why competition from fast firms shrank it over the years.',
  },
  {
    id: 'par-roto',
    prompt:
      'In the pairs simulator, what happens when the relationship between the two stocks breaks?',
    options: [
      {
        id: 'a',
        text: 'The rule stops trading on its own because it detects the change.',
      },
      {
        id: 'b',
        text: 'Losses stay limited because one side offsets the other.',
      },
      {
        id: 'c',
        text: 'The rule keeps betting that the gap will come back, and the open loss grows.',
      },
      {
        id: 'd',
        text: 'The gap always comes back, only later.',
      },
    ],
    answer: 'c',
    explanation:
      'The rule does not know whether the relationship is still alive: it sees a large gap and takes it as an opportunity. When the gap stops coming back, the loss grows as the gap widens. Do and Faff attributed much of the decline in pairs profits to pairs that never came back together.',
  },
  {
    id: 'carry-tico',
    prompt:
      'A person earns a salary in colones and takes out a loan in dollars because the rate is lower. In this lesson’s terms, what are they doing?',
    options: [
      {
        id: 'a',
        text: 'A full hedge against the exchange rate.',
      },
      {
        id: 'b',
        text: 'A risk-free investment, because the rate in dollars is lower.',
      },
      {
        id: 'c',
        text: 'A bet that the colón will depreciate.',
      },
      {
        id: 'd',
        text: 'A carry trade: they borrow in the low-rate currency and their income is in the high-rate one.',
      },
    ],
    answer: 'd',
    explanation:
      'It is the textbook carry trade structure: borrow in the low-rate currency and live in the high-rate one. It wins while the colón holds steady or appreciates, as happened between 2022 and 2026, and loses if the colón depreciates suddenly, because then each dollar payment costs more colones.',
  },
  {
    id: 'paciencia',
    prompt:
      'In the patience lab, with an assumed premium of 3% a year and a volatility of 10%, what does the model show at 10 years?',
    options: [
      {
        id: 'a',
        text: 'That there is still about a one-in-six chance that the cumulative premium is negative.',
      },
      {
        id: 'b',
        text: 'That the premium is guaranteed after five years.',
      },
      {
        id: 'c',
        text: 'That the chance of losing rises with the horizon.',
      },
      {
        id: 'd',
        text: 'That ten years against you prove the premium has disappeared.',
      },
    ],
    answer: 'a',
    explanation:
      'With those assumptions, the probability falls with the horizon, but slowly: about 17% at 10 years and about 9% at 20. A long bad run fits inside a real premium, so ten years against you do not by themselves prove it disappeared, and ten years in your favour do not guarantee it will continue.',
  },
  {
    id: 'vara-de-3',
    prompt:
      'Harvey, Liu and Zhu propose that a new factor clear a t-statistic of 3 instead of 2. Why?',
    options: [
      {
        id: 'a',
        text: 'Because today’s data are of worse quality than older data.',
      },
      {
        id: 'b',
        text: 'Because a t of 3 guarantees that the factor survives costs.',
      },
      {
        id: 'c',
        text: 'Because hundreds of factors have been tested, and with so many attempts some clear the bar of 2 by chance.',
      },
      {
        id: 'd',
        text: 'Because factors with a t of 2 are always frauds.',
      },
    ],
    answer: 'c',
    explanation:
      'With a single attempt, a t of 2 leaves little room for chance. With hundreds of factors tested, the same bar lets through many false findings, and raising it to 3 makes up for that search. Clearing the bar says nothing about costs, either, or about what happens after publication.',
  },
]
