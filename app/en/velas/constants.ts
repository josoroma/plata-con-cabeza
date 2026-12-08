import type {
  CandleFieldId,
  Pattern,
  PatternFilter,
  Timeframe,
} from '@/app/(es)/velas/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type { LessonSectionLink } from '@/lib/course/types'
import { SHARED_TERMS_EN } from '@/lib/glossary/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'velas'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'anatomia', title: 'Four prices in one drawing' },
  { id: 'temporalidad', title: 'The same story at another scale' },
  { id: 'patrones', title: 'The most common patterns' },
  { id: 'contexto', title: 'Where it appears matters more than its shape' },
  { id: 'evidencia', title: 'What a signal is worth' },
  { id: 'practica', title: 'Practice' },
  { id: 'repaso', title: 'Review' },
]

export const CANDLE_FIELDS: SliderDefinition<CandleFieldId>[] = [
  {
    id: 'open',
    label: 'Open',
    min: 90,
    max: 110,
    step: 0.5,
    initial: 97,
    format: 'price',
  },
  {
    id: 'close',
    label: 'Close',
    min: 90,
    max: 110,
    step: 0.5,
    initial: 104,
    format: 'price',
  },
  {
    id: 'upper',
    label: 'Upper wick',
    min: 0,
    max: 8,
    step: 0.5,
    initial: 1.5,
    format: 'price',
  },
  {
    id: 'lower',
    label: 'Lower wick',
    min: 0,
    max: 8,
    step: 0.5,
    initial: 2,
    format: 'price',
  },
]

export const TIMEFRAMES: Timeframe[] = [
  {
    value: 'm5',
    label: '5 minutes',
    group: 1,
    reading:
      'One hundred and twenty 5-minute candles: ten hours of trading in full detail, including the feints that came to nothing.',
  },
  {
    value: 'm15',
    label: '15 minutes',
    group: 3,
    reading:
      'Each candle merges three of the previous ones. It keeps the open of the first, the close of the last and the extremes of the group.',
  },
  {
    value: 'h1',
    label: '1 hour',
    group: 12,
    reading:
      'Ten candles tell the same ten hours. The feints ended up inside the wicks, and only the big move is visible.',
  },
]

export const PATTERN_FILTERS: ChoiceOption<PatternFilter>[] = [
  { value: 'todas', label: 'All' },
  { value: 'una', label: '1 candle' },
  { value: 'dos', label: '2 candles' },
  { value: 'tres', label: '3 candles' },
]

/** Badge text for each bias; the ids stay as in the Spanish edition. */
export const BIAS_LABELS: Record<Pattern['bias'], string> = {
  alcista: 'bullish',
  bajista: 'bearish',
  indecisión: 'indecision',
}

/**
 * The fourteen patterns in English. `english` holds the name a reader meets
 * on Spanish-language platforms, shown as "In Spanish".
 */
export const PATTERNS: Pattern[] = [
  {
    id: 'doji',
    name: 'Doji',
    english: 'Doji',
    candles: 1,
    bias: 'indecisión',
    shape:
      'The open and the close are at almost the same price. The body is a line, and the wicks can be long or short.',
    meaning:
      'Buyers and sellers ended up tied. After a long rise or fall, it warns that the momentum is running out.',
    caution:
      'In a sideways market doji appear all the time and say nothing. On its own it does not point in any direction.',
  },
  {
    id: 'peonza',
    name: 'Spinning top',
    english: 'Peonza',
    candles: 1,
    bias: 'indecisión',
    shape:
      'A small body in the middle, with wicks of similar length above and below.',
    meaning:
      'The price moved both ways and came back near where it started. It shows doubt, with a bit more body than a doji.',
    caution:
      'It is one of the most common candles. It only matters when it interrupts a run of long candles in the same direction.',
  },
  {
    id: 'marubozu',
    name: 'Marubozu',
    english: 'Marubozu',
    candles: 1,
    bias: 'alcista',
    shape:
      'A long body with no wicks, or tiny ones: it opened at one extreme and closed at the other.',
    meaning:
      'One side was in charge for the whole period. In green it shows sustained buying; in red, sustained selling.',
    caution:
      'At the end of a very stretched move it can be the last push before a pause. Check the volume.',
  },
  {
    id: 'martillo',
    name: 'Hammer',
    english: 'Martillo',
    candles: 1,
    bias: 'alcista',
    shape:
      'A small body near the top, a lower wick at least twice the body and almost no upper wick.',
    meaning:
      'After a fall, the price kept dropping and was pushed back up before the close. It is a failed attempt to keep falling.',
    caution:
      'Without a prior fall it is not a hammer. Wait for the next candle to close above the body.',
  },
  {
    id: 'hombre-colgado',
    name: 'Hanging man',
    english: 'Hombre colgado',
    candles: 1,
    bias: 'bajista',
    shape:
      'The same shape as the hammer, but at the end of a rise: a small body at the top and a long lower wick.',
    meaning:
      'During the session, heavy selling showed up for the first time in the rise. Buyers closed it high, but the warning stayed.',
    caution:
      'It is weaker than the hammer. It needs the next candle to close below its body.',
  },
  {
    id: 'estrella-fugaz',
    name: 'Shooting star',
    english: 'Estrella fugaz',
    candles: 1,
    bias: 'bajista',
    shape:
      'A small body near the bottom, an upper wick at least twice the body and almost no lower wick.',
    meaning:
      'After a rise, the price set a new high and was rejected. Whoever bought at the top was trapped.',
    caution:
      'The same shape after a fall is called an inverted hammer and reads the other way.',
  },
  {
    id: 'envolvente-alcista',
    name: 'Bullish engulfing',
    english: 'Envolvente alcista',
    candles: 2,
    bias: 'alcista',
    shape:
      'A small red candle followed by a green one whose body completely covers the body of the previous one.',
    meaning:
      'After a fall, buyers erased in one period everything lost in the previous one, and then some.',
    caution:
      'If the green candle is huge, the entry is far from the low and the stop gets expensive.',
  },
  {
    id: 'envolvente-bajista',
    name: 'Bearish engulfing',
    english: 'Envolvente bajista',
    candles: 2,
    bias: 'bajista',
    shape:
      'A small green candle followed by a red one whose body completely covers the body of the previous one.',
    meaning:
      'After a rise, sellers undid the gain of the previous period and closed below its open.',
    caution:
      'Inside a sideways range, engulfing patterns repeat with no consequence.',
  },
  {
    id: 'harami',
    name: 'Bullish harami',
    english: 'Harami alcista',
    candles: 2,
    bias: 'alcista',
    shape:
      'A long red candle followed by a small candle whose body sits inside the body of the first.',
    meaning:
      'The fall lost strength from one period to the next. It is a pause that sometimes turns into a reversal.',
    caution:
      'It is a soft signal. The bearish version is the same with the colours swapped, after a rise.',
  },
  {
    id: 'pauta-penetrante',
    name: 'Piercing pattern',
    english: 'Pauta penetrante',
    candles: 2,
    bias: 'alcista',
    shape:
      'A long red candle, then a green one that opens below the previous low and closes above the middle of the red body.',
    meaning:
      'The market opened with more selling, found no one to keep selling and recovered more than half of the earlier fall.',
    caution:
      'If the close does not get past the middle of the red body, the signal does not count.',
  },
  {
    id: 'nube-oscura',
    name: 'Dark cloud cover',
    english: 'Nube oscura',
    candles: 2,
    bias: 'bajista',
    shape:
      'A long green candle, then a red one that opens above the previous high and closes below the middle of the green body.',
    meaning:
      'The enthusiasm of the open did not last. Sellers gave back more than half of the earlier rise.',
    caution:
      'In markets that rarely open with a gap, such as crypto, it is rare to see it complete.',
  },
  {
    id: 'estrella-de-la-manana',
    name: 'Morning star',
    english: 'Estrella de la mañana',
    candles: 3,
    bias: 'alcista',
    shape:
      'A long red candle, then a small-bodied candle that opens lower, and finally a green one that closes well inside the body of the first.',
    meaning:
      'Fall, pause and recovery over three periods. It is one of the most complete reversal patterns because it brings its own confirmation.',
    caution:
      'By the time it has finished forming, a good part of the bounce has already happened.',
  },
  {
    id: 'estrella-del-atardecer',
    name: 'Evening star',
    english: 'Estrella del atardecer',
    candles: 3,
    bias: 'bajista',
    shape:
      'A long green candle, then a small-bodied candle that opens higher, and finally a red one that closes well inside the body of the first.',
    meaning:
      'Rise, pause and fall over three periods. It is the mirror image of the morning star.',
    caution:
      'It needs a clear prior rise. In a sideways range it means nothing.',
  },
  {
    id: 'tres-soldados',
    name: 'Three white soldiers',
    english: 'Tres soldados blancos',
    candles: 3,
    bias: 'alcista',
    shape:
      'Three green candles in a row with wide bodies, each opening inside the previous body and closing near its high.',
    meaning:
      'Sustained buying for three periods after a fall or a base. The bearish mirror is called three black crows.',
    caution:
      'If the candles keep getting smaller or leave long upper wicks, the advance is tiring.',
  },
]

export const KEY_POINTS = [
  'A candle shows the open, high, low and close of a period. The body runs from the open to the close, and the wicks reach the extremes.',
  'Reversal patterns only make sense after a trend they can reverse.',
  'The same pattern is worth more on a support or a resistance, and more still if the next candle confirms it.',
  'Studies find little or no edge in trading isolated patterns once costs are taken out.',
  'Every pattern comes with its invalidation point. That is where the stop goes.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'cuerpo-largo',
    prompt: 'A green candle with a long body and almost no wicks means that…',
    options: [
      {
        id: 'a',
        text: 'The price opened near the low and closed near the high.',
      },
      { id: 'b', text: 'Buyers and sellers ended up tied.' },
      { id: 'c', text: 'Little volume was traded.' },
      { id: 'd', text: 'The price closed where it opened.' },
    ],
    answer: 'a',
    explanation:
      'With no wicks, the open and the close match the extremes of the period: buyers were in charge from start to finish.',
  },
  {
    id: 'martillo-colgado',
    prompt: 'What tells a hammer apart from a hanging man?',
    options: [
      { id: 'a', text: 'The colour of the body.' },
      { id: 'b', text: 'The trend that comes before them.' },
      { id: 'c', text: 'The length of the upper wick.' },
      { id: 'd', text: 'The timeframe of the chart.' },
    ],
    answer: 'b',
    explanation:
      'The shape is the same. After a fall it is called a hammer and suggests a turn up; after a rise it is called a hanging man and warns of the opposite.',
  },
  {
    id: 'agrupar',
    prompt:
      'If you switch a 15-minute chart to 1-hour candles, each new candle…',
    options: [
      { id: 'a', text: 'Averages the closes of four candles.' },
      {
        id: 'b',
        text: 'Takes the open of the first of four candles, the close of the last and the extremes of the group.',
      },
      { id: 'c', text: 'Uses only the candle with the most volume.' },
      { id: 'd', text: 'Shows different prices from the shorter chart.' },
    ],
    answer: 'b',
    explanation:
      'Grouping does not change the data. Four 15-minute candles are summed up in one 1-hour candle with the first open, the last close, the highest high and the lowest low.',
  },
  {
    id: 'sin-contexto',
    prompt:
      'A bullish engulfing appears halfway down a fall, far from any support and on low volume. The most prudent move is to…',
    options: [
      { id: 'a', text: 'Buy right away: the pattern is bullish.' },
      {
        id: 'b',
        text: 'Wait for confirmation and for a level that gives the entry a reason.',
      },
      { id: 'c', text: 'Sell short against the pattern.' },
      { id: 'd', text: 'Double the usual position size.' },
    ],
    answer: 'b',
    explanation:
      'The shape without context is worth little. It lacks a reference level, it lacks volume and it lacks a next candle that confirms it.',
  },
  {
    id: 'evidencia',
    prompt:
      'According to the studies cited in this lesson, trading candlestick patterns on their own…',
    options: [
      { id: 'a', text: 'Guarantees profits in large stocks.' },
      {
        id: 'b',
        text: 'Did not show a clear edge in the strictest tests.',
      },
      { id: 'c', text: 'Only works with cryptocurrencies.' },
      { id: 'd', text: 'Works best on one-minute charts.' },
    ],
    answer: 'b',
    explanation:
      'The broadest test among those cited found no profits above what chance would produce. A pattern is useful as part of a plan, not as the whole plan.',
  },
]

export const SOURCES = {
  MARSHALL_2006: {
    id: 'marshall-young-rose-2006',
    short: 'Marshall et al.',
    title:
      'Candlestick technical trading strategies: Can they create value for investors?',
    publisher: 'Journal of Banking & Finance, 30(8), 2303–2323',
    url: 'https://econpapers.repec.org/RePEc:eee:jbfina:v:30:y:2006:i:8:p:2303-2323',
    published: '2006',
    accessed: '2026-12-06',
    note: 'Stocks in the Dow Jones Industrial Average, 1992–2002.',
  },
  DUVINAGE_2013: {
    id: 'duvinage-mazza-petitjean-2013',
    short: 'Duvinage et al.',
    title:
      'The intra-day performance of market timing strategies and trading systems based on Japanese candlesticks',
    publisher: 'Quantitative Finance, 13(7), 1059–1070',
    url: 'https://ideas.repec.org/a/taf/quantf/v13y2013i7p1059-1070.html',
    published: '2013',
    accessed: '2026-12-06',
    note: 'Five-minute candles on the 30 Dow Jones stocks.',
  },
  CAGINALP_1998: {
    id: 'caginalp-laurent-1998',
    short: 'Caginalp and Laurent',
    title: 'The predictive power of price patterns',
    publisher: 'Applied Mathematical Finance, 5(3–4), 181–205',
    url: 'https://ideas.repec.org/a/taf/apmtfi/v5y1998i3-4p181-205.html',
    published: '1998',
    accessed: '2026-12-06',
    note: 'S&P 500 stocks, 1992–1996.',
  },
} satisfies Record<string, Source>

export const TERMS = {
  VELA: {
    id: 'vela',
    term: 'Candle',
    definition:
      'A drawing that sums up the open, high, low and close of the price over one period.',
  },
  CUERPO: {
    id: 'cuerpo',
    term: 'Body',
    definition:
      'The thick part of a candle, between the opening price and the closing price.',
  },
  MECHA: {
    id: 'mecha',
    term: 'Wick',
    definition:
      'The thin line that runs from the body of a candle to the high or the low of the period. Also called a shadow.',
  },
  TEMPORALIDAD: SHARED_TERMS_EN.TEMPORALIDAD,
  CONFIRMACION: {
    id: 'confirmacion',
    term: 'Confirmation',
    definition:
      'A move after a signal that goes in the direction the signal suggested, such as a higher close after a bullish pattern.',
  },
  SOPORTE: {
    id: 'soporte',
    term: 'Support',
    definition: 'A price zone where buying has stopped falls more than once.',
  },
  RESISTENCIA: {
    id: 'resistencia',
    term: 'Resistance',
    definition: 'A price zone where selling has stopped rises more than once.',
  },
} satisfies Record<string, GlossaryTerm>
