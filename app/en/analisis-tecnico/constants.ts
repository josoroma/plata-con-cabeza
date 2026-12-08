import type {
  AverageFieldId,
  AverageKind,
  Breadth,
  LevelFieldId,
  MarketOption,
  RsiFieldId,
  TrendChoice,
  TrendIndexPeriod,
  TrendRound,
} from '@/app/(es)/analisis-tecnico/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import { SHARED_TERMS_EN } from '@/lib/glossary/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import { SHARED_SOURCES_EN } from '@/lib/sources/constants'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'analisis-tecnico'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'supuestos', title: 'What it assumes and what it does not promise' },
  { id: 'tendencia', title: 'The trend lives in the highs and the lows' },
  { id: 'niveles', title: 'Levels: where the price already stopped' },
  { id: 'medias', title: 'Moving averages smooth and arrive late' },
  { id: 'osciladores', title: 'Oscillators measure speed' },
  { id: 'combinar', title: 'More indicators do not give more information' },
  { id: 'evidencia', title: 'What is left after counting costs and attempts' },
  { id: 'repaso', title: 'Review' },
]

/* ── what it assumes ── */

export const ASSUMPTION_COLUMNS: CompareColumn[] = [
  { id: 'supone', label: 'What it assumes' },
  { id: 'no-afirma', label: 'What it does not claim' },
]

export const ASSUMPTION_ROWS: CompareRow[] = [
  {
    id: 'precio',
    label: 'The price',
    cells: {
      supone:
        'It sums up what everyone who bought and sold did, with the information and the expectations they had at that moment.',
      'no-afirma':
        'That this price is the right one. News and financial statements keep moving it; the chart shows the effect.',
    },
  },
  {
    id: 'tendencia',
    label: 'The trend',
    cells: {
      supone:
        'A move under way tends to last somewhat longer than it would by pure chance.',
      'no-afirma': 'How long it will last or what price it will reach.',
    },
  },
  {
    id: 'repeticion',
    label: 'Repetition',
    cells: {
      supone:
        'Faced with similar situations, people react in similar ways, and that leaves recognisable shapes on the chart.',
      'no-afirma':
        'That a shape will end the same way as the last time. That is why every reading comes with the price that would invalidate it.',
    },
  },
]

/* ── trend ── */

export const TREND_CHOICES: TrendChoice[] = [
  {
    id: 'alcista',
    label: 'Bullish',
    rule: 'The marked highs rise, and so do the lows.',
  },
  {
    id: 'bajista',
    label: 'Bearish',
    rule: 'The marked highs fall, and so do the lows.',
  },
  {
    id: 'lateral',
    label: 'Sideways',
    rule: 'The highs repeat in the same zone, and so do the lows. Neither advances.',
  },
]

/** The rounds of the drill, in the order they are played. */
export const TREND_ROUNDS: TrendRound[] = [
  {
    id: 'alcista-clara',
    answer: 'alcista',
    start: 100,
    seed: 811,
    legs: [
      { to: 105, bars: 7 },
      { to: 102.5, bars: 4 },
      { to: 109, bars: 8 },
      { to: 106, bars: 4 },
      { to: 113, bars: 8 },
      { to: 110.2, bars: 4 },
      { to: 116, bars: 7 },
    ],
  },
  {
    id: 'lateral-amplio',
    answer: 'lateral',
    start: 100,
    seed: 812,
    legs: [
      { to: 103.2, bars: 6 },
      { to: 97, bars: 7 },
      { to: 103.5, bars: 8 },
      { to: 96.8, bars: 7 },
      { to: 103, bars: 7 },
      { to: 97.2, bars: 7 },
      { to: 102, bars: 5 },
    ],
  },
  {
    id: 'bajista-clara',
    answer: 'bajista',
    start: 100,
    seed: 813,
    legs: [
      { to: 95, bars: 7 },
      { to: 97.5, bars: 4 },
      { to: 91, bars: 8 },
      { to: 94, bars: 4 },
      { to: 87, bars: 8 },
      { to: 89.8, bars: 4 },
      { to: 84, bars: 7 },
    ],
  },
  {
    id: 'lateral-termina-arriba',
    answer: 'lateral',
    start: 100,
    seed: 814,
    legs: [
      { to: 96.5, bars: 6 },
      { to: 103, bars: 8 },
      { to: 97, bars: 7 },
      { to: 103.4, bars: 8 },
      { to: 96.6, bars: 7 },
      { to: 103.2, bars: 8 },
    ],
    note: 'The chart ends higher than where it started, but only because it finishes in the upper part of the range.',
  },
  {
    id: 'alcista-con-retroceso',
    answer: 'alcista',
    start: 100,
    seed: 815,
    legs: [
      { to: 108, bars: 9 },
      { to: 103, bars: 6 },
      { to: 112, bars: 9 },
      { to: 106.5, bars: 6 },
      { to: 116, bars: 9 },
      { to: 110.5, bars: 6 },
    ],
    note: 'The last candles fall, but the low they leave is still above the previous one.',
  },
  {
    id: 'bajista-con-rebotes',
    answer: 'bajista',
    start: 100,
    seed: 816,
    legs: [
      { to: 93, bars: 8 },
      { to: 97.5, bars: 5 },
      { to: 89, bars: 8 },
      { to: 94, bars: 5 },
      { to: 85.5, bars: 8 },
      { to: 90.5, bars: 5 },
    ],
    note: 'The bounces are strong and the last one is still under way, but none of them got past the previous high.',
  },
  {
    id: 'lateral-estrecho',
    answer: 'lateral',
    start: 100,
    seed: 817,
    legs: [
      { to: 101.6, bars: 5 },
      { to: 98.6, bars: 6 },
      { to: 101.8, bars: 6 },
      { to: 98.4, bars: 6 },
      { to: 101.5, bars: 6 },
      { to: 98.7, bars: 6 },
      { to: 101.2, bars: 5 },
    ],
  },
  {
    id: 'alcista-lenta',
    answer: 'alcista',
    start: 100,
    seed: 818,
    legs: [
      { to: 102.8, bars: 8 },
      { to: 100.9, bars: 5 },
      { to: 105, bars: 8 },
      { to: 103, bars: 5 },
      { to: 107.4, bars: 8 },
      { to: 105.3, bars: 5 },
      { to: 109.6, bars: 7 },
    ],
    note: 'The slope is gentle and there are plenty of red candles, but every high and every low ended up above the one before.',
  },
  {
    id: 'bajista-lenta',
    answer: 'bajista',
    start: 100,
    seed: 819,
    legs: [
      { to: 97.6, bars: 7 },
      { to: 99.1, bars: 4 },
      { to: 95.2, bars: 7 },
      { to: 96.9, bars: 4 },
      { to: 92.8, bars: 7 },
      { to: 94.4, bars: 4 },
      { to: 90.5, bars: 7 },
    ],
  },
]

export const TREND_DRILL_CAPTION =
  'Example data. Nine charts in a fixed order; after the last round, the series starts again.'

export const TREND_ANATOMY_CAPTION =
  'Example data. The green arrows mark higher and higher highs and lows, and the dotted line joins the lows. First a close falls below the line, then a lower high appears and finally a lower low. With that low, the bullish sequence is broken.'

/* ── levels ── */

export const LEVEL_FIELDS: SliderDefinition<LevelFieldId>[] = [
  {
    id: 'level',
    label: 'Price of the line',
    min: 96,
    max: 110,
    step: 0.25,
    initial: 104,
    format: 'price',
  },
]

/* ── moving averages and oscillators share two example markets ── */

export const MARKETS: MarketOption[] = [
  {
    value: 'tendencia',
    label: 'Trending',
    averageNote:
      'This series spends about 60 sessions with no direction, rises for about 90 and falls for another 60. The crossover gets in late and gets out late, but it keeps the middle of the rise and stays out of a good part of the fall.',
    rsiNote:
      'While the rise lasts, the RSI returns to the upper zone again and again and the price keeps advancing. The high reading describes the strength of the move.',
  },
  {
    value: 'lateral',
    label: 'Sideways',
    averageNote:
      'With no trend, the fast average crosses the slow one on every swing. The rule buys when the price has already risen and sells when it has already fallen, and every round trip pays costs.',
    rsiNote:
      'In a range, high readings tend to coincide with the upper edge, and from there the price turns back. The indicator calculates the same thing as in the trending series; what changed is the market, and that is only known afterwards.',
  },
]

export const AVERAGE_KINDS: ChoiceOption<AverageKind>[] = [
  { value: 'sma', label: 'Simple (SMA)' },
  { value: 'ema', label: 'Exponential (EMA)' },
]

export const AVERAGE_FIELDS: SliderDefinition<AverageFieldId>[] = [
  {
    id: 'fast',
    label: 'Fast average (sessions)',
    min: 3,
    max: 15,
    step: 1,
    initial: 10,
    format: 'number',
  },
  {
    id: 'slow',
    label: 'Slow average (sessions)',
    min: 20,
    max: 60,
    step: 5,
    initial: 30,
    format: 'number',
  },
  {
    id: 'cost',
    label: 'Assumed cost per trade',
    min: 0,
    max: 0.005,
    step: 0.0005,
    initial: 0.001,
    format: 'percent-fine',
  },
]

export const AVERAGE_CAPTION =
  'Example data. Both series were built on purpose: one with a long rise and a long fall, the other with no direction. The rule buys and sells at the close of the crossover session and, if it ends up holding a position, the position is valued at the last close. Green arrows: upward crossovers. Red arrows: downward crossovers.'

export const RSI_CAPTION =
  'Example data: the same two series as in the moving average lab. The red arrows mark each time the RSI enters overbought, and the green ones each time it enters oversold.'

export const RSI_FIELDS: SliderDefinition<RsiFieldId>[] = [
  {
    id: 'period',
    label: 'RSI period (sessions)',
    min: 5,
    max: 30,
    step: 1,
    initial: 14,
    format: 'number',
  },
]

/* ── overfitting ── */

export const BREADTHS: Breadth[] = [
  {
    value: 'pocas',
    label: '6 combinations',
    kinds: ['sma'],
    fasts: [5, 10],
    slows: [20, 30, 40],
  },
  {
    value: 'medianas',
    label: '30 combinations',
    kinds: ['sma'],
    fasts: [3, 5, 8, 10, 12, 15],
    slows: [20, 25, 30, 40, 50],
  },
  {
    value: 'muchas',
    label: '120 combinations',
    kinds: ['sma', 'ema'],
    fasts: [3, 4, 5, 6, 7, 8, 10, 12, 14, 16],
    slows: [20, 25, 30, 35, 40, 50],
  },
]

/* ── evidence ── */

/**
 * SG Trend Index by period. Each figure comes from the press report cited in
 * the figure caption; the index provider's own page could not be opened.
 * 2022 (secondary), 2024 and 2025 ("about") are quoted as approximate. The
 * full 2023 figure is unresolved in the research notes and is left out.
 */
export const TREND_INDEX: TrendIndexPeriod[] = [
  {
    id: '2022',
    label: '2022',
    value: 0.2735,
    digits: 0,
    isApproximate: true,
    note: 'The index’s best year since it was first calculated, in 2000.',
  },
  {
    id: '2024',
    label: '2024',
    value: 0.026,
    digits: 1,
    isApproximate: true,
    note: 'Full year, according to the July 2025 report.',
  },
  {
    id: '2025-s1',
    label: '2025, as of June 26',
    value: -0.1048,
    digits: 2,
    isApproximate: false,
    note: 'Partial result for the first half of the year.',
  },
  {
    id: '2025',
    label: '2025, full year',
    value: 0.024,
    digits: 1,
    isApproximate: true,
    note: 'The second half made up for the fall in the first.',
  },
  {
    id: '2026',
    label: '2026, as of November 27',
    value: 0.1115,
    digits: 2,
    isApproximate: false,
    note: 'Provisional estimate, after losing 2.85% so far in November. The rest of the year is still to come.',
  },
]

export const TREND_INDEX_COLUMNS: CompareColumn[] = [
  { id: 'resultado', label: 'Result' },
  { id: 'detalle', label: 'Detail' },
]

export const TOOL_COLUMNS: CompareColumn[] = [
  { id: 'pregunta', label: 'Question it answers' },
  { id: 'herramientas', label: 'Tools' },
  { id: 'falla', label: 'When it fails' },
]

export const TOOL_ROWS: CompareRow[] = [
  {
    id: 'direccion',
    label: 'Direction',
    cells: {
      pregunta: 'Which way is the price moving?',
      herramientas: 'Sequence of highs and lows, trendlines, moving averages.',
      falla:
        'In a range: the averages cross on every swing and the sequence does not advance.',
    },
  },
  {
    id: 'lugar',
    label: 'Location',
    cells: {
      pregunta: 'Where did it stop before?',
      herramientas: 'Support and resistance.',
      falla:
        'When the line is drawn from a single touch, or after seeing how far the price went.',
    },
  },
  {
    id: 'velocidad',
    label: 'Speed',
    cells: {
      pregunta: 'How strongly is it moving?',
      herramientas: 'RSI, stochastic, MACD. One is enough.',
      falla:
        'In a strong trend: they show overbought for weeks while the price keeps rising.',
    },
  },
  {
    id: 'respaldo',
    label: 'Backing',
    cells: {
      pregunta: 'How much trading came with the move?',
      herramientas: 'Volume.',
      falla:
        'In markets with no central exchange, where the platform only sees its own volume.',
    },
  },
]

/* ── review ── */

export const KEY_POINTS = [
  'Technical analysis describes what price and volume have already done. It is useful for laying out scenarios, each with the price that would invalidate it.',
  'An uptrend leaves higher and higher highs and lows, and a downtrend lower and lower ones. It ends when that sequence breaks.',
  'A useful level gathers several touches in the same zone and few closes on the other side. If the price breaks it on volume, the old resistance can go on to act as support, and the other way round.',
  'Moving averages follow trends and give false signals in ranges. Oscillators come from the same price, and in a strong trend overbought describes strength without being, on its own, a sell signal.',
  'A rule tuned on past data usually does worse on new data. In the strictest tests, the edge of simple technical rules disappeared once costs and the number of rules tested were taken into account.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'secuencia',
    prompt:
      'A chart leaves highs at 104, 107 and 110 and lows at 101, 103 and 106. By the definition of a trend, that is…',
    options: [
      {
        id: 'a',
        text: 'A sideways range, because it goes up and down all the time.',
      },
      {
        id: 'b',
        text: 'A downtrend, because the price falls after every high.',
      },
      {
        id: 'c',
        text: 'An uptrend, because every high and every low ends up above the previous one.',
      },
      {
        id: 'd',
        text: 'Impossible to classify without a moving average.',
      },
    ],
    answer: 'c',
    explanation:
      'The trend is defined by the sequence of turns. Rising highs and lows are an uptrend even with pullbacks along the way. It stops being one when a lower high appears, followed by a lower low.',
  },
  {
    id: 'cambio-de-papel',
    prompt:
      'The price breaks a resistance at 50 on heavy volume, and days later it comes back to 50. What role reversal suggests is that this level…',
    options: [
      {
        id: 'a',
        text: 'May now act as support, and a clear close below it would rule out the breakout.',
      },
      { id: 'b', text: 'No longer means anything, because it was broken.' },
      { id: 'c', text: 'Is still a resistance, just as before.' },
      { id: 'd', text: 'Guarantees that the price will bounce.' },
    ],
    answer: 'a',
    explanation:
      'Those who sold near 50 ended up on the wrong side, and those who did not buy are waiting for another chance at that price. That is the usual explanation of why the zone can hold the price up when it comes back. If the price closes clearly below it, the breakout failed.',
  },
  {
    id: 'periodo',
    prompt:
      'You swap a 50-session moving average for a 10-session one on the same chart. The new average…',
    options: [
      { id: 'a', text: 'Eliminates false signals.' },
      {
        id: 'b',
        text: 'Reacts later and gives fewer signals.',
      },
      { id: 'c', text: 'Predicts tomorrow’s price better.' },
      {
        id: 'd',
        text: 'Follows the price more closely and gives more signals, many of them false.',
      },
    ],
    answer: 'd',
    explanation:
      'A short average averages fewer closes: it has less lag and more noise. A long one has less noise and more lag. No period removes both at once.',
  },
  {
    id: 'sobrecompra',
    prompt:
      'In a strong uptrend, the RSI has been above 70 for ten sessions. That reading says that…',
    options: [
      { id: 'a', text: 'The price will fall in the next few days.' },
      {
        id: 'b',
        text: 'Recent rises were much larger than the falls. On its own it is not a sell signal.',
      },
      { id: 'c', text: 'The asset is expensive relative to its earnings.' },
      { id: 'd', text: 'Volume is decreasing.' },
    ],
    answer: 'b',
    explanation:
      'The RSI compares the size of recent rises and falls. In a strong trend it stays high for weeks while the price advances. The word overbought describes speed, and the indicator knows nothing about the value of the asset.',
  },
  {
    id: 'sobreajuste',
    prompt:
      'You test 120 combinations of moving averages on the last two years of a chart, and the best one would have made 40%. The most reasonable expectation is that, on new data, that combination will…',
    options: [
      {
        id: 'a',
        text: 'Repeat the 40%, because it has already been proven.',
      },
      {
        id: 'b',
        text: 'Improve, because it is now optimised.',
      },
      {
        id: 'c',
        text: 'Return quite a bit less: part of that 40% is the luck of having searched among 120.',
      },
      {
        id: 'd',
        text: 'Work better on five-minute charts, because it will have more signals.',
      },
    ],
    answer: 'c',
    explanation:
      'Among 120 rules tested on the same data, one almost always turns up that fits the past by chance. Bajgrowicz and Scaillet corrected for the number of rules tested on more than a century of Dow Jones data, and the edge disappeared once costs were taken out. The honest test uses data that played no part in the search.',
  },
]

export const SOURCES = {
  BROCK_1992: {
    id: 'brock-lakonishok-lebaron-1992',
    short: 'Brock et al.',
    title:
      'Simple technical trading rules and the stochastic properties of stock returns',
    publisher: 'The Journal of Finance, 47(5), 1731–1764',
    url: 'https://ideas.repec.org/a/bla/jfinan/v47y1992i5p1731-64.html',
    published: '1992',
    accessed: '2026-12-06',
    note: 'Dow Jones Industrial Average, daily data from 1897 to 1986. Does not take out transaction costs.',
  },
  PARK_IRWIN_2007: {
    id: 'park-irwin-2007',
    short: 'Park and Irwin',
    title: 'What do we know about the profitability of technical analysis?',
    publisher: 'Journal of Economic Surveys, 21(4), 786–826',
    url: 'https://ideas.repec.org/a/bla/jecsur/v21y2007i4p786-826.html',
    published: '2007',
    accessed: '2026-12-06',
    note: 'Review of 95 modern studies on technical rules.',
  },
  BAJGROWICZ_2012: SHARED_SOURCES_EN.BAJGROWICZ_SCAILLET_2012,
  OSLER_2000: {
    id: 'osler-2000',
    short: 'Osler',
    title:
      'Support for resistance: Technical analysis and intraday exchange rates',
    publisher: 'Federal Reserve Bank of New York, Economic Policy Review',
    url: 'https://www.newyorkfed.org/research/epr/00v06n2/0007osle.html',
    published: '2000',
    accessed: '2026-12-06',
    note: 'Levels published by six firms, compared with minute-by-minute currency quotes. Measures pauses in the price, not profits.',
  },
  OSLER_2003: SHARED_SOURCES_EN.OSLER_2003,
  MOSKOWITZ_2012: {
    id: 'moskowitz-ooi-pedersen-2012',
    short: 'Moskowitz et al.',
    title: 'Time series momentum',
    publisher: 'Journal of Financial Economics, 104(2), 228–250',
    url: 'https://papers.ssrn.com/abstract=2089463',
    published: '2012',
    accessed: '2026-12-06',
    note: '58 futures and forward contracts, with data from 1965 to 2009; the diversified portfolio starts in 1985. Results before commissions.',
  },
  HURST_2017: SHARED_SOURCES_EN.HURST_OOI_PEDERSEN_2017,
  MCLEAN_PONTIFF_2016: SHARED_SOURCES_EN.MCLEAN_PONTIFF_2016,
  SG_TREND_DESCRIPTION: SHARED_SOURCES_EN.TRANSTREND_SG_TREND_INDEX,
  SG_TREND_2022: {
    id: 'hedgeweek-sg-trend-2022',
    short: 'Hedgeweek',
    title: 'Results of trend-following funds in 2022',
    publisher: 'Hedgeweek',
    url: 'https://hedgeweek.com/news/trend-followers-turn-leaders-ctas-deliver-record-returns-2022',
    published: '2023-01-27',
    accessed: '2026-12-06',
    note: 'Secondary source (specialist press), which is why the figure is given as approximate. The title is a description. Result of the SG Trend Index in 2022.',
  },
  SG_TREND_2025_H1: SHARED_SOURCES_EN.ALTERNATIVES_WATCH_SG_TREND_2025_S1,
  SG_TREND_2025: SHARED_SOURCES_EN.FULCRUM_SG_TREND_2025,
  SG_TREND_2026: SHARED_SOURCES_EN.TOP_TRADERS_UNPLUGGED_SG_TREND_2026_11,
  CFTC_4_41: SHARED_SOURCES_EN.CFTC_REGLA_4_41,
  CHAGUE_2020: SHARED_SOURCES_EN.CHAGUE_DE_LOSSO_GIOVANNETTI_2020,
  BARBER_2014: SHARED_SOURCES_EN.BARBER_LEE_LIU_ODEAN_2014,
  SUGEVAL_FOREX_2018: SHARED_SOURCES_EN.SUGEVAL_ADVERTENCIA_FOREX_2018,
  SUGEVAL_EDUCACION_2021: SHARED_SOURCES_EN.SUGEVAL_PLATAFORMAS_EDUCACION_2021,
} satisfies Record<string, Source>

export const TERMS = {
  ANALISIS_TECNICO: {
    id: 'analisis-tecnico',
    term: 'Technical analysis',
    definition:
      'The study of the price and volume already traded, to describe how a market behaves and to lay out scenarios.',
  },
  TENDENCIA: {
    id: 'tendencia',
    term: 'Trend',
    definition:
      'The sustained direction of the price. It is bullish when highs and lows keep rising and bearish when they keep falling.',
  },
  RANGO: {
    id: 'rango',
    term: 'Range',
    definition:
      'A stretch in which the price rises and falls between two zones without advancing. Also called a sideways market.',
  },
  LINEA_DE_TENDENCIA: {
    id: 'linea-de-tendencia',
    term: 'Trendline',
    definition:
      'A straight line that joins the lows of an uptrend or the highs of a downtrend.',
  },
  RUPTURA: SHARED_TERMS_EN.RUPTURA,
  CAMBIO_DE_PAPEL: {
    id: 'cambio-de-papel',
    term: 'Role reversal',
    definition:
      'A resistance that the price breaks and that later holds it up as support, or a broken support that later stops it as resistance.',
  },
  VOLUMEN: {
    id: 'volumen',
    term: 'Volume',
    definition:
      'The number of shares, contracts or coins that changed hands in a period.',
  },
  MEDIA_MOVIL: SHARED_TERMS_EN.MEDIA_MOVIL,
  MEDIA_EXPONENCIAL: {
    id: 'media-movil-exponencial',
    term: 'Exponential moving average',
    definition:
      'A moving average that gives more weight to recent closes, so it reacts sooner than the simple one. Abbreviated EMA.',
  },
  CRUCE_DE_MEDIAS: {
    id: 'cruce-de-medias',
    term: 'Moving average crossover',
    definition:
      'The moment a short moving average passes above or below a longer one. Many rules use it as a buy or sell signal.',
  },
  SENAL_FALSA: SHARED_TERMS_EN.SENAL_FALSA,
  OSCILADOR: {
    id: 'oscilador',
    term: 'Oscillator',
    definition:
      'An indicator drawn in a separate panel that rises and falls around a centre line or between two limits.',
  },
  RSI: {
    id: 'rsi',
    term: 'RSI',
    definition:
      'Relative Strength Index. It compares the size of recent rises and falls on a scale from 0 to 100.',
  },
  ESTOCASTICO: {
    id: 'estocastico',
    term: 'Stochastic oscillator',
    definition:
      'An oscillator that shows where the close landed within the range between the recent high and low, from 0 to 100.',
  },
  MACD: {
    id: 'macd',
    term: 'MACD',
    definition:
      'The difference between a short and a long exponential moving average (Moving Average Convergence Divergence), shown with an average of that difference that serves as a signal line.',
  },
  SOBRECOMPRA: {
    id: 'sobrecompra',
    term: 'Overbought',
    definition:
      'A high reading on an oscillator, such as an RSI above 70. It shows that recent rises were strong. The equivalent low reading is called oversold.',
  },
  DIVERGENCIA: {
    id: 'divergencia',
    term: 'Divergence',
    definition:
      'Disagreement between the price and an oscillator: the price makes a higher high and the oscillator a lower one, or the reverse at the lows.',
  },
  SOBREAJUSTE: SHARED_TERMS_EN.SOBREAJUSTE,
  COMPRAR_Y_MANTENER: SHARED_TERMS_EN.COMPRAR_Y_MANTENER,
} satisfies Record<string, GlossaryTerm>
