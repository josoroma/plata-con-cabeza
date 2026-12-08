import type {
  BreakoutFieldId,
  BreakoutSeries,
  Fund,
  LookbackId,
  MomentumRule,
  PeriodResult,
  TradeKeyItem,
  VolatilityFieldId,
} from '@/app/(es)/tendencia-y-momentum/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type { CompareColumn, LessonSectionLink } from '@/lib/course/types'
import { SHARED_TERMS_EN } from '@/lib/glossary/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import { SHARED_SOURCES_EN } from '@/lib/sources/constants'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'tendencia-y-momentum'

export const SECTIONS: LessonSectionLink[] = [
  {
    id: 'dos-medidas',
    title: 'Momentum compares a price with its own past or with the others',
  },
  {
    id: 'un-siglo',
    title:
      'A century in its favour in simulation, uneven years in live trading',
  },
  {
    id: 'ruptura',
    title: 'A channel breakout puts the trend into written rules',
  },
  {
    id: 'volatilidad',
    title: 'Scaling by volatility smooths the path more than it adds',
  },
  { id: 'caidas', title: 'Momentum falls hard when the market rebounds' },
  {
    id: 'desde-costa-rica',
    title: 'From Costa Rica you get there with a fund or a rule of your own',
  },
  { id: 'repaso', title: 'Review' },
]

/* ── momentum ranker ── */

export const LOOKBACKS: ChoiceOption<LookbackId>[] = [
  { value: '3', label: '3 months' },
  { value: '6', label: '6 months' },
  { value: '12', label: '12 months' },
]

export const MOMENTUM_RULES: MomentumRule[] = [
  {
    value: 'serie',
    label: 'Against its own past',
    name: 'that compares each asset with its own past',
  },
  {
    value: 'transversal',
    label: 'Against the others',
    name: 'that compares the assets with each other',
  },
]

export const RANKER_SERIES: ChartSeries[] = [
  { key: 'cambio', label: 'Return', color: 'signal' },
]

export const RANKER_LEGEND: ChartSeries[] = [
  { key: 'compra', label: 'Bought by the chosen rule', color: 'signal' },
  { key: 'fuera', label: 'Left out', color: 'muted' },
]

export const RANKER_CAPTION =
  'Example data: six made-up assets, with twelve months of prices generated at random with a fixed seed. The rule that compares each asset with its own past splits the account into sixths and buys every asset that rose over the period; the rest stays in cash. The rule that compares the assets with each other buys the top two in the ranking, half and half. Both only buy: the academic versions also sell short.'

/* ── breakout simulator ── */

export const BREAKOUT_SERIES: BreakoutSeries[] = [
  {
    value: 'tendencia',
    label: 'With a trend',
    seed: 1344,
    start: 100,
    pull: 0,
    segments: [
      { bars: 70, drift: 0, vol: 0.012 },
      { bars: 60, drift: 0.004, vol: 0.012 },
      { bars: 70, drift: 0, vol: 0.012 },
      { bars: 60, drift: 0.004, vol: 0.012 },
      { bars: 50, drift: 0, vol: 0.013 },
      { bars: 40, drift: -0.004, vol: 0.014 },
      { bars: 30, drift: 0, vol: 0.012 },
    ],
    description:
      'Two rising stretches separated by sideways stretches, and a fall towards the end.',
  },
  {
    value: 'rango',
    label: 'Without a trend',
    seed: 20,
    start: 100,
    pull: 0.05,
    segments: [{ bars: 380, drift: 0, vol: 0.012 }],
    description:
      'The price comes and goes around the same level for the whole series.',
  },
]

export const BREAKOUT_FIELDS: SliderDefinition<BreakoutFieldId>[] = [
  {
    id: 'entry',
    label: 'Entry channel, in sessions',
    min: 10,
    max: 60,
    step: 5,
    initial: 20,
    format: 'number',
  },
  {
    id: 'exit',
    label: 'Stop at the channel floor, in sessions',
    min: 5,
    max: 40,
    step: 5,
    initial: 10,
    format: 'number',
  },
]

export const BREAKOUT_ASSUMPTIONS =
  'Assumptions: the signal is read at the close and the order is filled at the next open. Each trade uses the whole account, with no leverage, no costs and no short selling.'

export const BREAKOUT_CAPTION =
  'Example data: two series of 380 sessions generated at random with a fixed seed. The ceiling is the highest close of the previous sessions and the floor, the lowest close. The rule buys when the price closes above the ceiling and sells when it closes below the floor, which acts as a stop and rises along with the price.'

export const BREAKOUT_TRADE_KEY: TradeKeyItem[] = [
  { id: 'compra', label: 'Up arrow: buy', swatch: 'bg-signal' },
  {
    id: 'gano',
    label: 'Green down arrow: sale at a gain',
    swatch: 'bg-bull',
  },
  {
    id: 'perdio',
    label: 'Red down arrow: sale at a loss',
    swatch: 'bg-bear',
  },
]

export const BREAKOUT_TRADE_SERIES: ChartSeries[] = [
  { key: 'resultado', label: 'Result', color: 'signal' },
]

/* ── volatility lab ── */

export const VOLATILITY_FIELDS: SliderDefinition<VolatilityFieldId>[] = [
  {
    id: 'target',
    label: 'Target volatility, annual',
    min: 0.05,
    max: 0.3,
    step: 0.01,
    initial: 0.15,
    format: 'percent',
  },
  {
    id: 'window',
    label: 'Window for measuring volatility, in sessions',
    min: 10,
    max: 120,
    step: 10,
    initial: 20,
    format: 'number',
  },
]

export const VOLATILITY_ASSUMPTIONS =
  'Assumptions: the scaled position never goes above 100% of the account, because it uses no borrowed money, and whatever it does not invest stays in cash without interest. Each session is adjusted with the volatility of the previous sessions, with no costs.'

export const VOLATILITY_SERIES: ChartSeries[] = [
  { key: 'fijo', label: 'Fixed size: the whole account', color: 'muted' },
  { key: 'escalado', label: 'Size set by volatility', color: 'signal' },
]

/* ── the long record ── */

export const CENTURY_COLUMNS: CompareColumn[] = [
  { id: 'clasica', label: '60/40 portfolio' },
  { id: 'mezcla', label: '80% in 60/40 and 20% in trend' },
]

export const LIVE_SERIES: ChartSeries[] = [
  { key: 'resultado', label: 'Result for the year', color: 'signal' },
]

/* ── crashes ── */

/** The ten worst months of the winners-minus-losers portfolio, 1927–2013 (Daniel and Moskowitz, table 2), in date order. */
export const CRASH_MONTHS: PeriodResult[] = [
  { id: '1932-07', label: 'Jul 1932', value: -0.6098 },
  { id: '1932-08', label: 'Aug 1932', value: -0.7436 },
  { id: '1933-04', label: 'Apr 1933', value: -0.4314 },
  { id: '1938-06', label: 'Jun 1938', value: -0.3336 },
  { id: '1939-09', label: 'Sep 1939', value: -0.4383 },
  { id: '2001-01', label: 'Jan 2001', value: -0.4919 },
  { id: '2002-11', label: 'Nov 2002', value: -0.3704 },
  { id: '2009-03', label: 'Mar 2009', value: -0.4228 },
  { id: '2009-04', label: 'Apr 2009', value: -0.4552 },
  { id: '2009-08', label: 'Aug 2009', value: -0.3054 },
]

export const CRASH_SERIES: ChartSeries[] = [
  { key: 'resultado', label: 'Result for the month', color: 'bear' },
]

export const MTUM_SERIES: ChartSeries[] = [
  { key: 'resultado', label: 'Return for the year', color: 'signal' },
]

/* ── funds and Costa Rica ── */

/** US-listed examples, not recommendations. Each figure carries its own date. */
export const FUNDS: Fund[] = [
  {
    id: 'dbmf',
    ticker: 'DBMF',
    holds:
      'Futures chosen to imitate the result, before fees, of the largest managed futures funds. It does not buy those funds.',
    fee: 0.0085,
    assets: 5_232_390_000,
    assetsDate: '2026-12-01',
    since: null,
    ytd: null,
    ytdDate: null,
    lastMonth: -0.0105,
  },
  {
    id: 'kmlm',
    ticker: 'KMLM',
    holds:
      '22 futures contracts: 11 on commodities, 6 on currencies and 5 on government bonds. No equity futures.',
    fee: 0.009,
    assets: 472_709_830,
    assetsDate: '2026-12-04',
    since: '2020-12-01',
    ytd: 0.1215,
    ytdDate: '2026-11-30',
  },
  {
    id: 'cta',
    ticker: 'CTA',
    holds:
      'Commodity and interest rate futures, bought or sold according to a model. No equity futures.',
    fee: 0.0086,
    grossFee: 0.0091,
    waiverUntil: '2027-10-31',
    assets: 1_064_443_617,
    assetsDate: '2026-12-04',
    since: '2022-03-07',
    ytd: -0.0197,
    ytdDate: '2026-11-30',
    ytdNote:
      'The page also shows a heading dated September 30, 2026, so the cut-off date is somewhat ambiguous.',
  },
  {
    id: 'mtum',
    ticker: 'MTUM',
    holds:
      'About 125 US stocks with the most momentum according to an MSCI index. It only buys.',
    fee: 0.0015,
    assets: 16_532_012_258,
    assetsDate: '2026-12-04',
    since: '2013-04-16',
    ytd: 0.0901,
    ytdDate: '2026-12-03',
  },
]

/* ── review ── */

export const KEY_POINTS = [
  'Time-series momentum compares each asset with its own past and can stay in cash. Cross-sectional momentum compares the assets with each other and always buys the top of the ranking, even if they all fell.',
  'Trend following in futures has more than a century of simulations in its favour, with drawdowns of up to 26.3% and weak decades. In live trading, the SG Trend Index gained about 27% in 2022 and less than 3% in each of 2024 and 2025.',
  'In the simulator, the breakout rule lost on most of its trades and made its gains on a few big ones. On the series without a trend it piled up false signals and lost.',
  'Adjusting size by volatility reduced the drawdowns in the example and almost eliminated momentum crashes in one study; across 103 strategies, applied in real time, it did not improve the result systematically.',
  'The three managed futures ETFs in the lesson charged between 0.85% and 0.90% a year in December 2026, and at the end of November KMLM and CTA had very different results for the year. From Costa Rica, add the cost of changing colones and the US tax rules that apply to anyone holding funds domiciled there.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'todo-bajo',
    prompt:
      'Over the last twelve months, all six assets in a group fell. What does each momentum rule do?',
    options: [
      {
        id: 'a',
        text: 'Both buy the assets that fell the least.',
      },
      {
        id: 'b',
        text: 'The time-series rule stays in cash and the cross-sectional rule buys the ones that fell the least.',
      },
      {
        id: 'c',
        text: 'The time-series rule buys the ones that fell the least and the cross-sectional rule stays in cash.',
      },
      { id: 'd', text: 'Both stay in cash.' },
    ],
    answer: 'b',
    explanation:
      'The time-series rule compares each asset with its own past: if its return was negative, it does not buy it, and in the academic version it bets on a fall. The cross-sectional rule only looks at the ranking, so it always has some asset at the top of the list, even if that asset fell.',
  },
  {
    id: 'simulacion-o-real',
    prompt:
      'What separates the 1880 to 2016 evidence on trend following from the recent record of the SG Trend Index?',
    options: [
      {
        id: 'a',
        text: 'The first is a simulation with estimated costs; the second sums up funds that traded with clients’ money.',
      },
      {
        id: 'b',
        text: 'The first studies US stocks and the second, bonds.',
      },
      {
        id: 'c',
        text: 'Both are simulations, but the second is more recent.',
      },
      {
        id: 'd',
        text: 'The first takes out taxes and the second does not.',
      },
    ],
    answer: 'a',
    explanation:
      'Hurst, Ooi and Pedersen applied today’s rules to more than a century of prices, with estimated costs and assumed fees. The SG Trend Index follows funds that traded with clients’ money. Both are useful, but only the second shows what the people who invested in those funds lived through: a very good 2022 and, in 2024 and 2025, gains of less than 3% a year.',
  },
  {
    id: 'pocas-grandes',
    prompt:
      'In the simulator, the channel breakout on the series with a trend lost on most of its trades and still ended up ahead. Why?',
    options: [
      {
        id: 'a',
        text: 'Because losses do not count until you sell.',
      },
      {
        id: 'b',
        text: 'Because the stop guarantees that no loss goes beyond 1%.',
      },
      {
        id: 'c',
        text: 'Because a few winning trades were much larger than the losses.',
      },
      {
        id: 'd',
        text: 'Because a series with a trend has no false signals.',
      },
    ],
    answer: 'c',
    explanation:
      'The rule exits as soon as the price closes below the channel floor, so the losses stay small, and it lets the trade run while the trend continues. With an average gain several times the average loss, being right less than half the time is enough. On the series without a trend, the big gains are missing and the false signals remain.',
  },
  {
    id: 'meta-de-volatilidad',
    prompt:
      'Someone adjusts their position to keep a target volatility of 15% a year, without borrowed money. The market goes from moving at a pace of 10% a year to a pace of 30%. What does the rule do?',
    options: [
      {
        id: 'a',
        text: 'It leaves the position as it is, because the target did not change.',
      },
      {
        id: 'b',
        text: 'It doubles the position to recover what was lost.',
      },
      {
        id: 'c',
        text: 'It sells everything and waits for volatility to go back to 10%.',
      },
      {
        id: 'd',
        text: 'It cuts the position to half the account.',
      },
    ],
    answer: 'd',
    explanation:
      'The size is the target divided by the measured volatility: 15% divided by 30% gives 0.5. With 10% volatility, the rule would ask for 150% of the account, but without borrowed money it stays at 100%. The adjustment lowers risk in the turbulent stretches; across 103 strategies applied in real time, Cederburg and his co-authors found no systematic improvement in the result.',
  },
  {
    id: 'cuando-cae',
    prompt:
      'According to Daniel and Moskowitz, when did the portfolio that buys the winning stocks and sells the losers short suffer its worst months?',
    options: [
      {
        id: 'a',
        text: 'In calm bull markets, when all stocks rise by similar amounts.',
      },
      {
        id: 'b',
        text: 'When the market rebounded after a sharp fall, with volatility high.',
      },
      {
        id: 'c',
        text: 'Every January, because of year-end selling.',
      },
      {
        id: 'd',
        text: 'When interest rates rose.',
      },
    ],
    answer: 'b',
    explanation:
      'In those rebounds, the previous year’s losers rose much more than the winners, and they were exactly the stocks the portfolio had sold short. August 1932 and March and April 2009 were rebounds like that. Scaling exposure by recent volatility helped contain those crashes.',
  },
]

export const SOURCES = {
  MOSKOWITZ_2012_PDF: {
    id: 'moskowitz-ooi-pedersen-2012-pdf',
    short: 'Moskowitz et al.',
    title: 'Time series momentum',
    publisher: 'Journal of Financial Economics, 104(2), 228–250',
    url: 'https://fairmodel.econ.yale.edu/ec439/jpde.pdf',
    published: '2012',
    accessed: '2026-12-07',
    note: 'PDF copy of the article, posted on a Yale course page. 58 futures and forward contracts, with data from 1965 to 2009.',
  },
  HURST_2017_PDF: {
    id: 'hurst-ooi-pedersen-2017-pdf',
    short: 'Hurst et al.',
    title: 'A century of evidence on trend-following investing',
    publisher: 'The Journal of Portfolio Management, 44(1)',
    url: 'https://fairmodel.econ.yale.edu/ec439/hurst.pdf',
    published: '2017',
    accessed: '2026-12-07',
    note: 'PDF copy of the article, posted on a Yale course page. Simulation across 67 markets, from 1880 to 2016, carried out by an asset manager that sells the strategy.',
  },
  AQR_CENTURY_2014: {
    id: 'aqr-century-trend-2014',
    short: 'AQR',
    title: 'A century of evidence on trend-following investing (2014 version)',
    publisher: 'AQR Capital Management, copy posted by Oxford Strat',
    url: 'https://oxfordstrat.com/coasdfASD32/uploads/2016/03/A-Century-of-Evidence-on-Trend-Following-Investing.pdf',
    published: '2014',
    accessed: '2026-12-07',
    note: 'The asset manager’s own document, from autumn 2014. Simulation from January 1880 to December 2013 with estimated transaction costs and assumed fees of 2% a year plus 20% of gains.',
  },
  BARCLAY_CTA_2008: {
    id: 'hedgeweek-barclay-cta-2008',
    short: 'Hedgeweek',
    title: 'Barclay CTA Index result for 2008',
    publisher: 'Hedgeweek',
    url: 'https://hedgeweek.com/news/barclay-cta-index-gained-139-cent-2008',
    published: '2008',
    accessed: '2026-12-07',
    note: 'Secondary source (a press report), so the figure is given as approximate. The report has no date: the year the figure refers to is given. The title is a description.',
  },
  FULLFX_2022: {
    id: 'the-full-fx-sg-trend-2022',
    short: 'The FullFX',
    title: 'SG Trend Index result for 2022',
    publisher: 'The FullFX',
    url: 'https://thefullfx.com/year-end-drop-fails-to-dampen-stellar-2022-for-trend-followers/',
    published: '2023-01',
    accessed: '2026-12-07',
    note: 'Secondary source (specialist press), so the figure is given as approximate. The title is a description.',
  },
  SG_TREND_DESCRIPTION: SHARED_SOURCES_EN.TRANSTREND_SG_TREND_INDEX,
  SG_TREND_2025_H1: SHARED_SOURCES_EN.ALTERNATIVES_WATCH_SG_TREND_2025_S1,
  SG_TREND_2025: SHARED_SOURCES_EN.FULCRUM_SG_TREND_2025,
  SG_TREND_2026: SHARED_SOURCES_EN.TOP_TRADERS_UNPLUGGED_SG_TREND_2026_11,
  MAN_TREND_2025: {
    id: 'man-group-trend-deep-dive-2025',
    short: 'Man Group',
    title: 'A trend following deep dive',
    publisher: 'Man Group',
    url: 'https://www.man.com/insights/deep-dive-trend-following',
    published: '2025-09-03',
    accessed: '2026-12-07',
    note: 'Written by an asset manager that runs trend-following funds. Typical difference between the best and the worst fund in the SG Trend Index in a year.',
  },
  FRENCH_MOMENTUM: {
    id: 'kenneth-french-factor-momentum',
    short: 'Kenneth French',
    title: 'Description of the momentum factor (Mom)',
    publisher: 'Kenneth R. French Data Library, Tuck School of Business',
    url: 'https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/det_mom_factor.html',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Undated page; the month it was consulted is given. The title is a description. Explains how the factor is built each month.',
  },
  DANIEL_MOSKOWITZ_2014: {
    id: 'daniel-moskowitz-2014',
    short: 'Daniel and Moskowitz',
    title: 'Momentum crashes',
    publisher: 'National Bureau of Economic Research, working paper 20439',
    url: 'https://www.nber.org/system/files/working_papers/w20439/w20439.pdf',
    published: '2014-08',
    accessed: '2026-12-07',
    note: 'Working version of the article published in the Journal of Financial Economics in 2016. US stocks, from January 1927 to March 2013.',
  },
  ASNESS_2013: {
    id: 'asness-moskowitz-pedersen-2013',
    short: 'Asness et al.',
    title: 'Value and momentum everywhere',
    publisher: 'The Journal of Finance (June 2012 working version)',
    url: 'https://www.johnhcochrane.com/s/Value-and-Momentum-Everywhere.pdf',
    published: '2012-06',
    accessed: '2026-12-07',
    note: 'Working version in PDF; the article was published in 2013. Eight markets and asset classes, with data up to July 2011.',
  },
  BARROSO_2015: {
    id: 'barroso-santa-clara-2015',
    short: 'Barroso and Santa-Clara',
    title: 'Momentum has its moments',
    publisher: 'Journal of Financial Economics, 116(1), 111–120',
    url: 'https://ideas.repec.org/a/eee/jfinec/v116y2015i1p111-120.html',
    published: '2015',
    accessed: '2026-12-07',
    note: 'Record of the article with its abstract. The figures in the full text were not consulted.',
  },
  MOREIRA_MUIR_2016: {
    id: 'moreira-muir-2016',
    short: 'Moreira and Muir',
    title: 'Volatility-managed portfolios',
    publisher: 'National Bureau of Economic Research, working paper 22208',
    url: 'https://www.nber.org/system/files/working_papers/w22208/w22208.pdf',
    published: '2016',
    accessed: '2026-12-07',
    note: 'Working version of the article published in The Journal of Finance in 2017. US stock market from 1926 to 2015.',
  },
  CEDERBURG_2020: {
    id: 'cederburg-odoherty-wang-yan-2020',
    short: 'Cederburg et al.',
    title: 'On the performance of volatility-managed portfolios',
    publisher: 'Journal of Financial Economics, 138(1), 95–117',
    url: 'https://ideas.repec.org/a/eee/jfinec/v138y2020i1p95-117.html',
    published: '2020',
    accessed: '2026-12-07',
    note: 'Record of the article with its abstract. Compares 103 equity strategies with and without volatility scaling.',
  },
  HEDGEWEEK_MOMENTUM_2026: {
    id: 'hedgeweek-momentum-2026-07',
    short: 'Hedgeweek',
    title: 'Fall in momentum strategies in July 2026',
    publisher: 'Hedgeweek, with data from Bloomberg',
    url: 'https://hedgeweek.com/news/quant-funds-suffer-steepest-momentum-drawdown-since-2023-amid-factor-rotation',
    published: '2026-07-07',
    accessed: '2026-12-07',
    note: 'Specialist press; the title is a description. Cites data from S&P Global and Goldman Sachs.',
  },
  ISHARES_MTUM_FACT_SHEET: {
    id: 'ishares-mtum-hoja-2026-09',
    short: 'iShares MTUM',
    title: 'iShares MSCI USA Momentum Factor ETF, fact sheet',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/literature/fact-sheet/mtum-ishares-msci-usa-momentum-factor-etf-fund-fact-sheet-en-us.pdf',
    published: '2026-09-30',
    accessed: '2026-12-07',
    note: 'Calendar-year returns at net asset value, from 2021 to 2025.',
  },
  ISHARES_MTUM: SHARED_SOURCES_EN.ISHARES_MTUM,
  PIONLINE_DBMF: {
    id: 'pionline-dbmf-2026-12',
    short: 'P&I, DBMF',
    title: 'iMGP DBi Managed Futures Strategy ETF (DBMF)',
    publisher: 'Pensions & Investments',
    url: 'https://etf.pionline.com/fund/ARCX:DBMF',
    published: '2026-12-01',
    accessed: '2026-12-07',
    note: 'Data from an information provider, because the issuer’s page could not be consulted. Fee, assets and last month’s return as of December 1, 2026.',
  },
  KRANESHARES_KMLM: {
    id: 'kraneshares-kmlm',
    short: 'KraneShares KMLM',
    title: 'KraneShares Mount Lucas Managed Futures Index Strategy ETF (KMLM)',
    publisher: 'KraneShares',
    url: 'https://kraneshares.com/kmlm/',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Holdings, fee, assets as of December 4, 2026, return for the year to November 30 and the December 2025 distribution.',
  },
  SIMPLIFY_CTA: {
    id: 'simplify-cta',
    short: 'Simplify CTA',
    title: 'Simplify Managed Futures Strategy ETF (CTA)',
    publisher: 'Simplify Asset Management',
    url: 'https://www.simplify.us/etfs/cta-simplify-managed-futures-strategy-etf',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Fee and assets as of December 4, 2026. The page also shows a heading dated September 30, 2026, so the cut-off date of the return for the year is somewhat ambiguous.',
  },
  NACION_TIPO_DE_CAMBIO_2026_12:
    SHARED_SOURCES_EN.LA_NACION_TIPO_DE_CAMBIO_2026_12_05,
  IRS_SUCESIONES: SHARED_SOURCES_EN.IRS_SUCESIONES_NO_RESIDENTES,
  MORNINGSTAR_GAP: SHARED_SOURCES_EN.MORNINGSTAR_MIND_THE_GAP_2026,
} satisfies Record<string, Source>

export const TERMS = {
  SEGUIR_TENDENCIA: SHARED_TERMS_EN.SEGUIMIENTO_DE_TENDENCIA,
  MOMENTUM_SERIE: {
    id: 'momentum-de-serie-temporal',
    term: 'Time-series momentum',
    definition:
      'A rule that compares an asset with its own past: it buys the asset if its return over a fixed period was positive and exits, or bets on a fall, if it was negative.',
  },
  MOMENTUM_TRANSVERSAL: {
    id: 'momentum-transversal',
    term: 'Cross-sectional momentum',
    definition:
      'A rule that ranks a group of assets by their past return and buys the top of the ranking, even if they all fell. The academic versions also sell the bottom of the ranking short.',
  },
  RAZON_DE_SHARPE: SHARED_TERMS_EN.RAZON_DE_SHARPE,
  FUERA_DE_MUESTRA: SHARED_TERMS_EN.FUERA_DE_MUESTRA,
  CAIDA_MAXIMA: SHARED_TERMS_EN.CAIDA_MAXIMA,
  CANAL: {
    id: 'canal-de-precios',
    term: 'Price channel',
    definition:
      'The band between the highest and the lowest close of the last sessions. A channel breakout happens when the price closes outside that band. Also known as a Donchian channel.',
  },
  RUPTURA: SHARED_TERMS_EN.RUPTURA,
  SENAL_FALSA: SHARED_TERMS_EN.SENAL_FALSA,
  STOP_LOSS: SHARED_TERMS_EN.STOP_LOSS,
  MEDIA_MOVIL: SHARED_TERMS_EN.MEDIA_MOVIL,
  VOLATILIDAD: SHARED_TERMS_EN.VOLATILIDAD,
  VOLATILIDAD_OBJETIVO: {
    id: 'volatilidad-objetivo',
    term: 'Volatility targeting',
    definition:
      'A rule that adjusts the size of a position to keep its volatility close to a target: it shrinks the position when the market gets turbulent and enlarges it when the market calms down.',
  },
  APALANCAMIENTO: SHARED_TERMS_EN.APALANCAMIENTO,
  ASIMETRIA_NEGATIVA: {
    id: 'asimetria-negativa',
    term: 'Negative skew',
    definition:
      'The shape of a series of results with many moderate gains and a few very large losses.',
  },
  CORRELACION: SHARED_TERMS_EN.CORRELACION,
  VALOR_LIQUIDATIVO: SHARED_TERMS_EN.VALOR_LIQUIDATIVO,
  FUTUROS_ADMINISTRADOS: {
    id: 'futuros-administrados',
    term: 'Managed futures',
    definition:
      'Funds that buy and sell futures contracts on indexes, bonds, currencies or commodities according to rules or models, often trend-following ones.',
  },
  CONTRATO_DE_FUTUROS: {
    id: 'contrato-de-futuros',
    term: 'Futures contract',
    definition:
      'An exchange-traded agreement to buy or sell an asset on a future date at a price set today. It is traded by putting up only a margin deposit, not the full value.',
  },
  ETF: SHARED_TERMS_EN.ETF,
  GASTOS_CORRIENTES: SHARED_TERMS_EN.GASTOS_CORRIENTES,
  DIFERENCIAL: SHARED_TERMS_EN.DIFERENCIAL_DE_COMPRA_Y_VENTA,
  DOMICILIO: SHARED_TERMS_EN.DOMICILIO_DEL_FONDO,
  IMPUESTO_SUCESORIO: SHARED_TERMS_EN.IMPUESTO_SUCESORIO,
  BRECHA_COMPORTAMIENTO: SHARED_TERMS_EN.BRECHA_DE_COMPORTAMIENTO,
} satisfies Record<string, GlossaryTerm>
