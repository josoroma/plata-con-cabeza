import type {
  Confidence,
  CurrencyMode,
  DataCase,
  DeflationInput,
  Flaw,
  Frequency,
  HaircutInput,
  MetricsFieldId,
  OverfitFieldId,
  PersistenceDatum,
  ResampleMode,
  StwRow,
  TrackFieldId,
  TrackRecordInput,
  TurnoverFieldId,
  WindowKindStyle,
} from '@/app/(es)/backtesting/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'backtesting'

export const SECTIONS: LessonSectionLink[] = [
  {
    id: 'metricas',
    title: 'El número más vistoso de una prueba es el que menos se repite',
  },
  { id: 'intentos', title: 'Suficientes intentos fabrican un ganador' },
  { id: 'datos', title: 'Los datos pueden mentir antes de la primera orden' },
  {
    id: 'costos',
    title: 'Cada vuelta paga peaje, y la rotación lo multiplica',
  },
  { id: 'validacion', title: 'Los datos de prueba se apartan antes de mirar' },
  { id: 'historial', title: 'Creerle a un Sharpe toma años' },
  { id: 'repaso', title: 'Repaso' },
]

/* ── statistics ── */

/** Euler–Mascheroni constant, in the expected maximum of N normal draws. */
export const EULER_GAMMA = 0.5772156649015329

/** Trading days in a year of daily data. */
export const DAYS_PER_YEAR = 252

export const WEEKS_PER_YEAR = 52

export const MONTHS_PER_YEAR = 12

/** Skewness and kurtosis (not excess) of normal returns. */
export const NORMAL_SKEW = 0
export const NORMAL_KURTOSIS = 3

/** Bisection steps for the inverse problems; 80 halvings reach double precision. */
export const SOLVER_STEPS = 80

/* ── metrics: figures quoted in the prose ── */

/** Sharpe (1994): a 6% mean annual excess return with a 15% standard deviation. */
export const SHARPE_EXAMPLE = { excess: 0.06, deviation: 0.15 }

/** Wiecki, Campbell, Lent and Stauth (2016): algorithms submitted, and kept after the filters. */
export const QUANTOPIAN_SUBMITTED = 7152
export const QUANTOPIAN_KEPT = 888

/** Same study: R² between the backtest and out-of-sample values of each metric. */
export const PERSISTENCE: PersistenceDatum[] = [
  { id: 'volatilidad', label: 'Volatilidad', share: 0.67 },
  { id: 'caida', label: 'Caída máxima', share: 0.34 },
  { id: 'sharpe', label: 'Sharpe', share: 0.02 },
  { id: 'sortino', label: 'Sortino', share: 0.02 },
  { id: 'rendimiento', label: 'Rendimiento', share: 0.015 },
]

export const PERSISTENCE_SERIES: ChartSeries[] = [
  { key: 'share', label: 'Parte de la variación explicada', color: 'signal' },
]

export const METRIC_COLUMNS: CompareColumn[] = [
  { id: 'calculo', label: 'Cómo se calcula' },
  { id: 'esconde', label: 'Qué puede esconder' },
]

export const METRIC_ROWS: CompareRow[] = [
  {
    id: 'cagr',
    label: 'Crecimiento anual compuesto',
    cells: {
      calculo:
        'Valor final entre valor inicial, elevado a 1 entre los años de la prueba, menos 1.',
      esconde:
        'En una prueba corta lo deciden la fecha de inicio y la de cierre.',
    },
  },
  {
    id: 'volatilidad',
    label: 'Volatilidad anual',
    cells: {
      calculo: 'Desviación estándar de los rendimientos, llevada a un año.',
      esconde: 'Cuenta igual las subidas que las caídas.',
    },
  },
  {
    id: 'sharpe',
    label: 'Razón de Sharpe',
    cells: {
      calculo:
        'Rendimiento promedio por encima de una tasa de referencia, entre su desviación estándar. MetaTrader 5 usa una tasa de cero.',
      esconde:
        'Llevarla a un año supone que el rendimiento de un periodo no depende del anterior. No ve las pérdidas raras pero grandes que todavía no pasaron.',
    },
  },
  {
    id: 'sortino',
    label: 'Razón de Sortino',
    cells: {
      calculo:
        'Como la de Sharpe, pero en el denominador solo cuentan los rendimientos por debajo de un mínimo aceptable.',
      esconde:
        'Con pocas caídas en la muestra, el denominador queda chico y el número se infla.',
    },
  },
  {
    id: 'caida',
    label: 'Caída máxima',
    cells: {
      calculo: 'Mayor caída desde un máximo hasta el mínimo que le siguió.',
      esconde:
        'Solo puede crecer con el largo de la prueba: la de dos años no es la peor que puede venir.',
    },
  },
  {
    id: 'factor',
    label: 'Factor de beneficio',
    cells: {
      calculo: 'Suma de las ganancias entre suma de las pérdidas.',
      esconde: 'Arriba de 1 antes de costos puede quedar debajo de 1 después.',
    },
  },
  {
    id: 'esperanza',
    label: 'Esperanza por operación',
    cells: {
      calculo: 'Resultado promedio de cada operación, después de costos.',
      esconde: 'Con pocas operaciones, su margen de error es grande.',
    },
  },
  {
    id: 'aciertos',
    label: 'Porcentaje de aciertos',
    cells: {
      calculo: 'Operaciones ganadoras entre el total de operaciones.',
      esconde:
        'Puede ser de 90% con esperanza negativa si las pérdidas son grandes.',
    },
  },
  {
    id: 'operaciones',
    label: 'Número de operaciones',
    cells: {
      calculo: 'Cuántas operaciones tuvo la prueba.',
      esconde:
        'Es el tamaño de la muestra. Sin él, ningún otro número se puede juzgar.',
    },
  },
]

/* ── metrics lab ── */

export const METRICS_FIELDS: SliderDefinition<MetricsFieldId>[] = [
  {
    id: 'edge',
    label: 'Ventaja real por operación (supuesto)',
    min: 0,
    max: 0.01,
    step: 0.0005,
    initial: 0.002,
    format: 'percent-fine',
  },
  {
    id: 'volatility',
    label: 'Variación típica de cada operación (supuesto)',
    min: 0.005,
    max: 0.05,
    step: 0.0025,
    initial: 0.02,
    format: 'percent',
  },
  {
    id: 'trades',
    label: 'Operaciones en la prueba',
    min: 20,
    max: 500,
    step: 10,
    initial: 100,
    format: 'number',
  },
]

/** Assumed pace, about one trade a week, to turn trades into years. */
export const METRICS_TRADES_PER_YEAR = 50

export const METRICS_START = 100

/** Chosen so the first sample lands high in its band, as a lucky backtest would; the next one falls below zero. */
export const METRICS_SEED = 15014

/** A prime step between samples, so two samples never share their draws. */
export const METRICS_SEED_STEP = 7919

/** A trade cannot lose more than the account. */
export const WORST_TRADE = -0.99

/** Share of samples the Sharpe band in the reading covers. */
export const SHARPE_BAND_COVERAGE = 0.9

export const METRICS_SERIES: ChartSeries[] = [
  { key: 'cuenta', label: 'Cuenta de esta muestra', color: 'signal' },
  {
    key: 'esperada',
    label: 'Si cada operación diera justo la ventaja real',
    color: 'muted',
    dashed: true,
  },
]

/* ── trials: figures quoted in the prose ── */

/** Bailey, Borwein, López de Prado and Zhu (2014): the in-sample Sharpe ratio their examples fabricate. */
export const MINBTL_SHARPE = 1

/** Years of data in their two examples (45 and 7 trials), plus a decade worked out with their formula. */
export const MINBTL_YEARS = { long: 5, short: 2, decade: 10 }

/** A grid of three parameters with ten values each. */
export const GRID = { parameters: 3, values: 10 }

/** Bailey and López de Prado (2014): their worked example of the deflated Sharpe ratio. */
export const DSR_EXAMPLE: DeflationInput = {
  sharpe: 2.5,
  trials: 100,
  variance: 0.5,
  observations: 1250,
  skew: -3,
  kurtosis: 10,
  periodsPerYear: 250,
}

/** Same paper: the search would have passed at 46 trials, and at about 88 with normal returns. */
export const DSR_PASSING_TRIALS = 46
export const DSR_NORMAL_TRIALS = 88
export const DSR_CONFIDENCE = 0.95

/** Harvey and Liu (2015): 20 years of monthly returns, an annual Sharpe of 0.75, 200 tests. */
export const HAIRCUT_EXAMPLE: HaircutInput = {
  sharpe: 0.75,
  observations: 240,
  periodsPerYear: 12,
  tests: 200,
}

/** Same paper: ten tests turn a p-value of 0.05 into about 0.40. */
export const SMALL_SEARCH = { tests: 10, pValue: 0.05 }

/** Same paper: below 0.4 the haircut is almost always above half; above 1.0, a quarter at most. */
export const HAIRCUT_BANDS = {
  weak: 0.4,
  weakCut: 0.5,
  strong: 1,
  strongCut: 0.25,
}

/** Harvey, Liu and Zhu (2016): t-statistic a new factor should clear. */
export const NEW_FACTOR_T = 3

/** Sullivan, Timmermann and White (1999): rules tested, and the 26 of the earlier study. */
export const STW_RULES = 7846
export const STW_BASE_RULES = 26

export const STW_COLUMNS: CompareColumn[] = [
  { id: 'tramo', label: 'Tramo' },
  { id: 'rendimiento', label: 'Rendimiento anual de la mejor regla' },
  { id: 'nominal', label: 'Valor p sin corregir' },
  { id: 'corregido', label: 'Valor p corregido por la búsqueda' },
]

/** Same paper, Table III: the best rule by mean return. */
export const STW_ROWS: StwRow[] = [
  {
    id: 'dentro-pocas',
    label: '1897–1986, 26 reglas',
    stretch: 'Dentro de la muestra',
    bestReturn: 0.1011,
    nominal: 0,
    adjusted: 0,
  },
  {
    id: 'dentro-todas',
    label: '1897–1986, 7 846 reglas',
    stretch: 'Dentro de la muestra',
    bestReturn: 0.1865,
    nominal: 0,
    adjusted: 0,
  },
  {
    id: 'fuera-pocas',
    label: '1987–1996, 26 reglas',
    stretch: 'Fuera de la muestra',
    bestReturn: 0.0863,
    nominal: 0.055,
    adjusted: 0.154,
  },
  {
    id: 'fuera-todas',
    label: '1987–1996, 7 846 reglas',
    stretch: 'Fuera de la muestra',
    bestReturn: 0.1441,
    nominal: 0.004,
    adjusted: 0.341,
  },
  {
    id: 'futuros-pocas',
    label: 'Futuros, 1984–1996, 26 reglas',
    stretch: 'Futuros del S&P 500',
    bestReturn: 0.0425,
    nominal: 0.204,
    adjusted: 0.421,
  },
  {
    id: 'futuros-todas',
    label: 'Futuros, 1984–1996, 7 846 reglas',
    stretch: 'Futuros del S&P 500',
    bestReturn: 0.0943,
    nominal: 0.042,
    adjusted: 0.908,
  },
]

/* ── overfitting lab ── */

export const OVERFIT_FIELDS: SliderDefinition<OverfitFieldId>[] = [
  {
    id: 'trials',
    label: 'Variantes probadas, ninguna con ventaja',
    min: 1,
    max: 1000,
    step: 1,
    initial: 100,
    format: 'number',
  },
  {
    id: 'years',
    label: 'Años de datos para elegir la mejor',
    min: 1,
    max: 15,
    step: 1,
    initial: 5,
    format: 'years',
  },
  {
    id: 'reported',
    label: 'Sharpe anual que muestra un anuncio',
    min: 0,
    max: 3,
    step: 0.05,
    initial: 1.5,
    format: 'decimal',
  },
]

/** Years the chosen variant runs after the choice. */
export const OVERFIT_TEST_YEARS = 2

/** Assumed monthly volatility of every variant; with no edge it only sets the scale. */
export const OVERFIT_MONTHLY_VOLATILITY = 0.04

/** Chosen so the first search sits near the expected outcome: a best near the lucky Sharpe, then about zero. */
export const OVERFIT_SEED = 2702095

/** A prime step between searches, larger than any number of variants. */
export const OVERFIT_SEED_STEP = 100003

export const OVERFIT_START = 100

export const OVERFIT_SERIES: ChartSeries[] = [
  { key: 'dentro', label: 'Años en que se eligió', color: 'signal' },
  { key: 'fuera', label: 'Dos años después', color: 'alt' },
]

/* ── data: figures quoted in the prose ── */

/** Elton, Gruber and Blake (1995 working paper): survivors' alpha above the full sample's, a year. */
export const EGB_SURVIVOR_GAP = 0.009069

/** Carhart, Carpenter, Lynch and Musto (2002): yearly bias by sample length, 1962 to 1995. */
export const CCLM_BIAS = { one: 0.0007, five: 0.0037, long: 0.01 }
export const CCLM_PERIOD = { from: 1962, to: 1995 }

/** Same paper: yearly gap between funds that disappeared and survivors. */
export const CCLM_UNDERPERFORMANCE = 0.04

/** Shumway (1997): delistings since this year lack correct returns in CRSP. */
export const SHUMWAY_FROM = 1962

/** Yahoo's examples: a 2-for-1 split, and a $0.08 dividend on a $24.96 close. */
export const SPLIT_RATIO = 2
export const DIVIDEND_EXAMPLE = { dividend: 0.08, close: 24.96 }

/** TradingView's estimate of indicators that repaint in some form. */
export const REPAINT_SHARE = 0.95

/* ── data drill ── */

export const FLAWS: Flaw[] = [
  { id: 'ajustes', name: 'Ajustes por splits y dividendos' },
  { id: 'deslistadas', name: 'Faltan los que desaparecieron' },
  { id: 'fechas', name: 'Datos que todavía no existían' },
  { id: 'horarios', name: 'Relojes desalineados' },
  { id: 'repintado', name: 'Indicador que repinta' },
  { id: 'ejecucion', name: 'Ejecución demasiado optimista' },
]

export const DATA_CASES: DataCase[] = [
  {
    id: 'stop-ajustado',
    text: 'Mi regla vende si la acción toca $40. Para probarla usé la columna de cierre ajustado de toda la historia.',
    flaw: 'ajustes',
    explanation:
      'El cierre ajustado corrige hacia atrás los precios viejos por cada dividendo y cada split, así que ese $40 no es el precio que vio el mercado ese día. Los rendimientos se miden con la serie ajustada; un stop, un límite o un filtro en dólares se prueban con los precios que existieron.',
  },
  {
    id: 'split-sin-ajustar',
    text: 'La prueba usa cierres sin ajustar. Su mejor operación fue una venta en corto que ganó casi la mitad del precio de un día para otro, justo cuando la empresa dividió cada acción en dos.',
    flaw: 'ajustes',
    explanation:
      'Un split de 2 por 1 parte el precio a la mitad sin que nadie pierda plata. Sin ajustar, la serie muestra una caída que no existió y la prueba cobra una ganancia imposible.',
  },
  {
    id: 'indice-de-hoy',
    text: 'Descargué con yfinance los precios de las empresas que hoy forman el Russell 2000 y probé desde 2005 una regla que compra las que más cayeron en el mes.',
    flaw: 'deslistadas',
    explanation:
      'La lista de hoy no incluye a las empresas que quebraron o dejaron de cotizar desde 2005, que son justo las que más castigan a una regla que compra caídas. Y aunque tuviera la lista de entonces, una descarga basada en Yahoo probablemente no traería los precios de las que ya no cotizan.',
  },
  {
    id: 'fondos-vivos',
    text: 'Comparé contra su índice los fondos de acciones que existen hoy, con sus resultados de los últimos veinte años. Casi todos le ganaron.',
    flaw: 'deslistadas',
    explanation:
      'Los fondos que cerraron o se fusionaron, sobre todo por malos resultados, ya no aparecen en la lista. Cuanto más larga la muestra, más fondos faltan y más se infla el promedio de los que quedan.',
  },
  {
    id: 'utilidades-de-hoy',
    text: 'Cada trimestre, la regla compra las empresas con mejores utilidades según la base de datos contable que descargué este año.',
    flaw: 'fechas',
    explanation:
      'Las bases contables corrigen y reordenan cifras después de publicadas. Lo que dicen hoy no es lo que se sabía en la fecha de cada compra; para eso hacen falta datos guardados como estaban en cada fecha.',
  },
  {
    id: 'empleo-revisado',
    text: 'Compro bonos el día en que sale el dato de empleo de Estados Unidos, si viene débil. Tomé la serie de empleo tal como aparece hoy.',
    flaw: 'fechas',
    explanation:
      'El dato de empleo se revisa después de publicado. El que movió al mercado ese día puede ser distinto del que aparece hoy en la serie. ALFRED, de la Reserva Federal de San Luis, guarda cada versión con su fecha.',
  },
  {
    id: 'colones-de-hoy',
    text: 'Pasé a colones los resultados en dólares de 2015 a 2025 con el tipo de cambio de hoy, para ver cuánto habría ganado en colones.',
    flaw: 'fechas',
    explanation:
      'Cada compra y cada venta se habrían hecho al tipo de cambio de su fecha. Con el de hoy para todos los años, el resultado en colones usa un precio que entonces nadie conocía.',
  },
  {
    id: 'bitcoin-misma-fecha',
    text: 'Cuando el S&P 500 cierra al alza, la regla compra bitcoin en la apertura de la vela diaria que tiene esa misma fecha.',
    flaw: 'horarios',
    explanation:
      'Las velas diarias de bitcoin suelen fecharse en hora UTC, como hace Binance si no se le pide otra zona: la que dice lunes abre el domingo a las 6:00 p. m. en Costa Rica. La prueba compra en esa apertura con un cierre de Nueva York que llega casi un día después.',
  },
  {
    id: 'hora-fija',
    text: 'Mis barras de cinco minutos vienen en hora de Nueva York. Para cruzarlas con mis alertas, que anoto en hora de Costa Rica, les resté dos horas a todas, todo el año.',
    flaw: 'horarios',
    explanation:
      'Costa Rica no cambia la hora, pero Nueva York sí. Mientras Nueva York tiene horario de verano, de marzo a noviembre, restar dos horas es correcto. El resto del año la diferencia es de una hora, así que en esos meses cada barra quedó marcada una hora antes de cuando ocurrió, y la prueba usó precios que todavía no existían cuando sonó la alerta.',
  },
  {
    id: 'flechas-perfectas',
    text: 'El indicador que compré pone una flecha de compra justo en cada fondo del gráfico. En la prueba acierta casi siempre.',
    flaw: 'repintado',
    explanation:
      'Para marcar el fondo exacto, el indicador espera varias velas y dibuja la flecha hacia atrás. En vivo, la flecha aparece tarde o no aparece. El gráfico histórico se ve mejor de lo que se vio en el momento.',
  },
  {
    id: 'vela-abierta',
    text: 'La alerta salta cuando el RSI de la vela de una hora cruza 30, aunque la vela todavía no haya cerrado.',
    flaw: 'repintado',
    explanation:
      'En la prueba cada vela ya está cerrada y el cruce se ve una sola vez. En vivo, el RSI de la vela abierta puede cruzar y descruzar varias veces antes del cierre, y la alerta salta en cruces que la prueba nunca vio.',
  },
  {
    id: 'heikin-ashi',
    text: 'Probé la estrategia en TradingView sobre un gráfico Heikin Ashi, porque ahí las velas se ven más limpias.',
    flaw: 'ejecucion',
    explanation:
      'Las velas Heikin Ashi promedian precios, así que la prueba compra y vende a precios que no existieron. El manual de TradingView advierte que las estrategias sobre ese tipo de gráfico suelen dar resultados irreales.',
  },
  {
    id: 'mismo-cierre',
    text: 'Activé la opción que ejecuta cada orden al cierre de la misma vela que la generó.',
    flaw: 'ejecucion',
    explanation:
      'La prueba mira el cierre y compra a ese mismo precio en el mismo instante, algo que en vivo no se puede hacer. El manual de TradingView dice que esa opción suele ser poco realista; si no se activa, las órdenes se ejecutan en la apertura de la vela siguiente.',
  },
]

/** Fixes the order of the cases and of the options, the same on every render. */
export const DRILL_SEED = 20261207

/** The right flaw plus three others. */
export const DRILL_OPTION_COUNT = 4

/* ── costs ── */

export const TURNOVER_FIELDS: SliderDefinition<TurnoverFieldId>[] = [
  {
    id: 'edge',
    label: 'Ventaja bruta al año, antes de costos (supuesto)',
    min: 0,
    max: 0.2,
    step: 0.005,
    initial: 0.08,
    format: 'percent',
  },
  {
    id: 'trips',
    label: 'Vueltas al año: comprar y vender toda la cuenta',
    min: 1,
    max: 120,
    step: 1,
    initial: 24,
    format: 'number',
  },
  {
    id: 'account',
    label: 'Tamaño de cada orden',
    min: 100,
    max: 20000,
    step: 100,
    initial: 2000,
    format: 'dollars',
  },
  {
    id: 'commission',
    label: 'Comisión por orden',
    min: 0,
    max: 5,
    step: 0.05,
    initial: 1,
    format: 'dollars-cents',
  },
  {
    id: 'spread',
    label: 'Diferencial y deslizamiento por orden (supuesto)',
    min: 0,
    max: 0.01,
    step: 0.0005,
    initial: 0.001,
    format: 'percent-fine',
  },
]

export const CURRENCY_OPTIONS: ChoiceOption<CurrencyMode>[] = [
  { value: 'dolares', label: 'Tiene dólares' },
  { value: 'colones', label: 'Cambia colones cada año' },
]

export const TURNOVER_MAX_TRIPS = 120

export const TURNOVER_SERIES: ChartSeries[] = [
  {
    key: 'bruta',
    label: 'Ventaja bruta',
    color: 'muted',
    dashed: true,
  },
  { key: 'neta', label: 'Resultado después de costos', color: 'signal' },
]

/** Banco Nacional and Banco de Costa Rica at 4:30 p.m. on 3 December 2026 (El Observador). Colones per dollar. */
export const BANK_RATES = { date: '2026-12-03', buy: 434, sell: 448 }

/** IBKR Pro Fixed minimum per order for US stocks, read on 2026-12-06. Dollars. */
export const IBKR_MIN_ORDER = 1
export const IBKR_DATE = '2026-12-06'

/** The small order the minimum is measured against. Dollars. */
export const SMALL_ORDER = 100

/** iShares pages: 30-day median bid-ask spread as of 4 December 2026. */
export const ETF_SPREADS = { date: '2026-12-04', ivv: 0.0001, ilf: 0.0003 }

/** Entry-tier spot fees for orders that take liquidity, read on 2026-12-06. */
export const CRYPTO_TAKER = {
  date: '2026-12-06',
  binance: 0.001,
  kraken: 0.008,
}

export const COST_COLUMNS: CompareColumn[] = [
  { id: 'costo', label: 'Costo' },
  { id: 'como', label: 'Cómo se cuenta' },
  { id: 'fecha', label: 'Dato al' },
]

/* ── validation ── */

/** The walk-forward picture, in years of example data. */
export const WALK_SPAN = 10
export const WALK_TRAIN = 3.75
export const WALK_GAP = 0.25
export const WALK_TEST = 1
export const WALK_FOLDS = 5
export const WALK_TICK_STEP = 2

export const WALK_KINDS: WindowKindStyle[] = [
  { id: 'entrenar', label: 'Afinar la regla', className: 'bg-signal' },
  {
    id: 'descartar',
    label: 'Se descarta (purga)',
    className: 'bg-muted-foreground/40',
  },
  { id: 'probar', label: 'Probar una vez', className: 'bg-bull' },
  {
    id: 'reserva',
    label: 'Reserva final, se abre al terminar',
    className: 'bg-btc',
  },
]

/** Bailey, Borwein, López de Prado and Zhu (2017): blocks in their combinatorial example. */
export const CSCV_BLOCKS = 16

/** Same paper: synthetic example and the customary threshold. */
export const PBO_EXAMPLE = {
  inSamplePositive: 1,
  outOfSampleNegative: 0.78,
  probability: 0.74,
  threshold: 0.05,
}

export const PROTOCOL_STEPS = [
  'La hipótesis y su razón económica, por escrito, antes de mirar los datos.',
  'Los datos, el universo de activos, el modelo de costos y el máximo de variantes, fijados de antemano.',
  'Una reserva final que se abre una sola vez, al terminar.',
  'El desarrollo con walk-forward o con validación cruzada purgada.',
  'El número de variantes probadas, anotado, y el Sharpe descontado por esa búsqueda.',
  'Parámetros vecinos que funcionan casi igual de bien: una meseta y no un pico.',
  'Las operaciones remuestreadas, para ver el rango de caídas posibles.',
  'Una prueba en papel del mismo código, por un número de operaciones fijado antes, que juzga el proceso y no la ganancia.',
  'Si se pasa a operar en vivo, montos pequeños al principio.',
]

/** The example trade record: wins of 2R, losses of 1R, a cost on every trade. */
export const BOOTSTRAP_HISTORY = {
  trades: 100,
  winRate: 0.45,
  win: 2,
  loss: -1,
  cost: 0.1,
}

export const BOOTSTRAP_RESAMPLES = 1000

/** Chosen so the example history wins 45 of its 100 trades, its expected rate. */
export const BOOTSTRAP_SEED = 2020

/** A prime step between example histories. */
export const BOOTSTRAP_SEED_STEP = 7907

/** Width of each histogram bar, in R. */
export const BOOTSTRAP_BIN = 2

export const RESAMPLE_OPTIONS: ChoiceOption<ResampleMode>[] = [
  { value: 'barajar', label: 'Barajar el orden' },
  { value: 'reponer', label: 'Sacar con reposición' },
]

export const BOOTSTRAP_SERIES: ChartSeries[] = [
  { key: 'share', label: 'Historias remuestreadas', color: 'muted' },
]

/* ── track record ── */

/** Bailey and López de Prado (2012): an annual Sharpe of 2 tested against 1 at 95%. */
export const MINTRL_EXAMPLE: TrackRecordInput = {
  sharpe: 2,
  threshold: 1,
  alpha: 0.05,
  skew: 0,
  kurtosis: 3,
  periodsPerYear: 252,
}

/** Same paper: monthly returns shaped like the hedge-fund index they used. */
export const HEDGE_SHAPE = { skew: -0.72, kurtosis: 5.78 }

/** Same paper: hedge-fund style indices with a Sharpe above 0.5 at 95%, January 2000 to May 2011. */
export const HEDGE_INDICES_PASSING = 9
export const HEDGE_INDICES_SHARPE = 0.5

/** Annual Sharpe ratios the prose works out for daily data at 95%. */
export const QUOTED_SHARPES = { modest: 0.5, good: 1 }

export const TRACK_FIELDS: SliderDefinition<TrackFieldId>[] = [
  {
    id: 'sharpe',
    label: 'Sharpe anual que se quiere demostrar',
    min: 0.25,
    max: 3,
    step: 0.05,
    initial: 0.5,
    format: 'decimal',
  },
  {
    id: 'skew',
    label: 'Asimetría de los rendimientos (0 si son normales)',
    min: -3,
    max: 1,
    step: 0.1,
    initial: 0,
    format: 'decimal',
  },
  {
    id: 'kurtosis',
    label: 'Curtosis de los rendimientos (3 si son normales)',
    min: 3,
    max: 15,
    step: 0.5,
    initial: 3,
    format: 'decimal',
  },
  {
    id: 'years',
    label: 'Años de historial que ya tiene',
    min: 1,
    max: 20,
    step: 1,
    initial: 3,
    format: 'years',
  },
]

export const FREQUENCY_OPTIONS: Frequency[] = [
  {
    value: 'diaria',
    label: 'Datos diarios',
    periodsPerYear: 252,
    unit: 'días',
    adjective: 'diarios',
  },
  {
    value: 'semanal',
    label: 'Semanales',
    periodsPerYear: 52,
    unit: 'semanas',
    adjective: 'semanales',
  },
  {
    value: 'mensual',
    label: 'Mensuales',
    periodsPerYear: 12,
    unit: 'meses',
    adjective: 'mensuales',
  },
]

export const CONFIDENCE_OPTIONS: Confidence[] = [
  { value: '90', label: '90%', alpha: 0.1 },
  { value: '95', label: '95%', alpha: 0.05 },
  { value: '99', label: '99%', alpha: 0.01 },
]

/** Sharpe ratios the chart compares with the reader's. */
export const TRACK_REFERENCE_SHARPES = [0.5, 0.75, 1, 1.5, 2]

export const TRACK_SERIES: ChartSeries[] = [
  { key: 'years', label: 'Años de historial necesarios', color: 'muted' },
]

/** QuantConnect Researcher plan, read on 2026-12-07. Dollars a month and a year. */
export const QUANTCONNECT_RESEARCHER = { month: 84, year: 844 }

export const TOOL_COLUMNS: CompareColumn[] = [
  { id: 'que', label: 'Qué es' },
  { id: 'precio', label: 'Licencia o precio' },
  { id: 'version', label: 'Última versión o cambio' },
  { id: 'revisar', label: 'Qué revisar' },
]

/** Read on 2026-12-07 from each project's page, GitHub and PyPI. */
export const TOOL_ROWS: CompareRow[] = [
  {
    id: 'quantconnect',
    label: 'QuantConnect',
    cells: {
      que: 'Motor LEAN, de código abierto, y plataforma en la nube.',
      precio:
        'LEAN: Apache-2.0. Nube: plan gratuito para probar; papel y vivo desde $84 al mes.',
      version: 'LEAN cambió por última vez el 4 de diciembre de 2026.',
      revisar: 'El plan gratuito no incluye operar en papel ni en vivo.',
    },
  },
  {
    id: 'backtesting-py',
    label: 'backtesting.py',
    cells: {
      que: 'Biblioteca de Python.',
      precio: 'AGPL-3.0.',
      version: '0.6.6, del 22 de julio de 2026.',
      revisar:
        'Comisión y diferencial en cero por defecto. Ejecuta las órdenes en la apertura de la vela siguiente.',
    },
  },
  {
    id: 'vectorbt',
    label: 'vectorbt',
    cells: {
      que: 'Biblioteca de Python. PRO es una membresía aparte.',
      precio:
        'Apache 2.0 con Commons Clause: gratis, pero no se puede revender. PRO: $25 al mes, $225 al año o $500 de por vida.',
      version: '1.2.2, del 28 de noviembre de 2026.',
      revisar: 'La página de PRO no detalla qué funciones son solo de pago.',
    },
  },
  {
    id: 'zipline',
    label: 'Zipline-reloaded',
    cells: {
      que: 'Motor de Python por eventos. Fue el motor de Quantopian.',
      precio: 'Apache-2.0.',
      version: '3.2.1, del 25 de octubre de 2026.',
      revisar:
        'Recibe correcciones de errores y de compatibilidad. Los datos de ejemplo piden una clave gratuita de NASDAQ Data Link, con cuenta.',
    },
  },
  {
    id: 'nautilus',
    label: 'NautilusTrader',
    cells: {
      que: 'Plataforma por eventos, con núcleo en Rust.',
      precio: 'LGPL-3.0.',
      version: 'Estable 1.231.0, del 2 de agosto de 2026.',
      revisar:
        'Corre el mismo código en prueba y en vivo, pero advierte que lo vivo difiere.',
    },
  },
  {
    id: 'backtrader',
    label: 'Backtrader',
    cells: {
      que: 'Biblioteca de Python.',
      precio: 'GPL-3.0.',
      version: 'Ninguna versión ni cambio desde el 19 de abril de 2023.',
      revisar: 'En la práctica, sin mantenimiento.',
    },
  },
  {
    id: 'tradingview',
    label: 'TradingView',
    cells: {
      que: 'Gráficos con probador de estrategias en Pine Script.',
      precio: 'Plan Basic gratis; de $12,95 a $199,95 al mes con pago anual.',
      version: 'Servicio web.',
      revisar:
        'Deep Backtesting y Bar Magnifier, solo en Premium y Ultimate. Sin comisión si no se configura.',
    },
  },
  {
    id: 'metatrader',
    label: 'MetaTrader 5',
    cells: {
      que: 'Plataforma con probador de estrategias.',
      precio: 'No se verificó para este curso.',
      version: 'No se revisó.',
      revisar:
        'Cinco modos de simulación. El modo en pips deja por fuera comisiones y swaps.',
    },
  },
]

export const DATA_COLUMNS: CompareColumn[] = [
  { id: 'precio', label: 'Precio' },
  { id: 'deslistadas', label: 'Empresas que ya no cotizan' },
  { id: 'condiciones', label: 'Condiciones y límites' },
]

/** Read on 2026-12-07 from each provider's pages. */
export const DATA_ROWS: CompareRow[] = [
  {
    id: 'yfinance',
    label: 'yfinance',
    cells: {
      precio: 'Gratis. Versión 1.8.0, del 3 de noviembre de 2026.',
      deslistadas:
        'Parece que no: su código trata como probablemente retirado de bolsa un símbolo sin zona horaria.',
      condiciones:
        'No es oficial ni lo avala Yahoo. Su README dice que la API de Yahoo es solo para uso personal.',
    },
  },
  {
    id: 'alpha-vantage',
    label: 'Alpha Vantage',
    cells: {
      precio: 'Gratis con 25 consultas al día; planes desde $49,99 al mes.',
      deslistadas: 'No se verificó.',
      condiciones:
        'La serie diaria ajustada por splits y dividendos es solo para planes de pago.',
    },
  },
  {
    id: 'tiingo',
    label: 'Tiingo',
    cells: {
      precio: 'Gratis con límites; plan Power de $30 al mes.',
      deslistadas: 'Su documentación no lo dice.',
      condiciones:
        'Uso interno o personal. No permite mostrar ni compartir los datos.',
    },
  },
  {
    id: 'massive',
    label: 'Massive',
    cells: {
      precio:
        'Stocks Advanced, $199 al mes. La página no mostró los planes menores.',
      deslistadas: 'Sí: las conserva marcadas como inactivas.',
      condiciones:
        'Un símbolo puede pasar a otra empresa, así que hay que revisar las fechas.',
    },
  },
  {
    id: 'norgate',
    label: 'Norgate Data',
    cells: {
      precio: 'Platinum, $630 al año; Diamond, $787,50 al año.',
      deslistadas: 'Sí en Platinum y Diamond; no en Silver ni Gold.',
      condiciones:
        'Platinum y Diamond incluyen también los miembros pasados de los índices.',
    },
  },
  {
    id: 'french',
    label: 'Biblioteca de Kenneth French',
    cells: {
      precio: 'Descarga directa. La página no indica precio.',
      deslistadas: 'Sí: los datos de Estados Unidos salen de CRSP.',
      condiciones: 'Son carteras teóricas, antes de costos.',
    },
  },
]

/* ── review ── */

export const KEY_POINTS = [
  'Los números de una prueba no se repiten por igual. En 888 algoritmos de Quantopian, la volatilidad y la caída máxima del backtest anticiparon bastante las de después; el Sharpe y el rendimiento, casi nada.',
  'Cada variante probada cuenta como un intento. Con 5 años de datos, unas 45 variantes independientes y sin ninguna ventaja bastan para esperar que la mejor muestre un Sharpe anual de 1. El Sharpe deflactado y los recortes de Harvey y Liu descuentan esa búsqueda.',
  'Los datos pueden arruinar una prueba antes de que la regla opere: listas sin las empresas que desaparecieron, precios ajustados usados como precios reales, cifras revisadas, relojes desalineados e indicadores que repintan.',
  'Los costos se cobran en cada vuelta, así que más rotación pide más ventaja bruta. Desde Costa Rica, cambiar colones a dólares y pagar comisiones mínimas puede costar más que el diferencial de un fondo grande.',
  'Los datos de prueba se apartan antes de empezar y se abren una vez. Aun así, un historial corto prueba poco: con datos diarios, un Sharpe real de 0,5 necesita cerca de 11 años para distinguirse de la suerte con 95% de confianza.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'quantopian',
    prompt:
      'En el estudio de 888 algoritmos de Quantopian, ¿qué medida del backtest anticipó mejor la que cada algoritmo tuvo después, fuera de la muestra?',
    options: [
      { id: 'a', text: 'El Sharpe.' },
      { id: 'b', text: 'El rendimiento anual.' },
      { id: 'c', text: 'La volatilidad anual.' },
      { id: 'd', text: 'El Sortino.' },
    ],
    answer: 'c',
    explanation:
      'La volatilidad del backtest explicó cerca de dos tercios de la variación de la volatilidad posterior, y la caída máxima cerca de un tercio. El Sharpe, el Sortino y el rendimiento explicaron 2% o menos. En ese grupo, el backtest anticipó mejor qué tan movido sería el camino que cuánto iba a ganar cada algoritmo.',
  },
  {
    id: 'mejor-de-cien',
    prompt:
      'Alguien prueba 100 variantes de una regla, independientes entre sí, sobre 5 años de datos y se queda con la mejor. Ninguna tiene ventaja real. ¿Qué Sharpe anual es de esperar en la mejor, solo por suerte?',
    options: [
      { id: 'a', text: 'Cerca de 0, porque ninguna tiene ventaja.' },
      { id: 'b', text: 'Cerca de 0,2.' },
      { id: 'c', text: 'Cerca de 5.' },
      { id: 'd', text: 'Cerca de 1,1.' },
    ],
    answer: 'd',
    explanation:
      'El máximo esperado de 100 resultados al azar queda unas 2,5 desviaciones estándar arriba del promedio. Con 5 años de datos, la desviación estándar del Sharpe anual medido ronda 1 ÷ √5, cerca de 0,45, así que lo esperable es que la mejor de las 100 muestre cerca de 1,1 sin tener ninguna ventaja. Fuera de la muestra, lo esperable es 0. Si las variantes se parecen entre sí, cuentan como menos intentos y el máximo esperado baja.',
  },
  {
    id: 'precio-ajustado',
    prompt:
      'Una regla vende si la acción toca $40. ¿Con qué precios se prueba ese stop?',
    options: [
      {
        id: 'a',
        text: 'Con los precios que existieron en cada fecha; los rendimientos, con la serie ajustada.',
      },
      {
        id: 'b',
        text: 'Con los cierres ajustados por splits y dividendos, porque son los correctos.',
      },
      { id: 'c', text: 'Con cualquiera de los dos: dan el mismo resultado.' },
      { id: 'd', text: 'Con el precio de hoy, que es el más reciente.' },
    ],
    answer: 'a',
    explanation:
      'El ajuste reescribe los precios viejos cada vez que hay un dividendo o un split. Sirve para medir rendimientos, pero el $40 ajustado no es el $40 que vio el mercado ese día. Una condición en dólares, como un stop, un límite o un filtro de precio, se prueba con los precios originales.',
  },
  {
    id: 'rotacion',
    prompt:
      'Suponga que una estrategia tiene una ventaja bruta de 8% al año y que cada vuelta completa (comprar y vender toda la cuenta) le cuesta 0,4%. ¿Con cuántas vueltas al año queda en cero?',
    options: [
      { id: 'a', text: '8' },
      { id: 'b', text: '20' },
      { id: 'c', text: '32' },
      { id: 'd', text: 'Con ninguna: con 8% de ventaja siempre gana.' },
    ],
    answer: 'b',
    explanation:
      'Cada vuelta resta 0,4%, así que 8% ÷ 0,4% = 20 vueltas se comen toda la ventaja. Con más rotación, el resultado neto es negativo aunque la regla tenga ventaja bruta. Entre las anomalías que estudiaron Novy-Marx y Velikov, solo dos con rotación mensual de más de 50% siguieron dando ganancias significativas después de costos.',
  },
  {
    id: 'historial',
    prompt:
      'Una estrategia con un Sharpe real de 0,5 opera todos los días y sus rendimientos son normales. ¿Cuánto historial hace falta para descartar, con 95% de confianza, que su Sharpe real sea 0?',
    options: [
      { id: 'a', text: 'Unos 6 meses.' },
      { id: 'b', text: 'Unos 2 años.' },
      { id: 'c', text: 'Un año, si todos los meses terminan en positivo.' },
      { id: 'd', text: 'Cerca de 11 años.' },
    ],
    answer: 'd',
    explanation:
      'Con datos diarios y rendimientos normales, el error estándar del Sharpe anual medido ronda 1 ÷ √años. Para descartar 0 con 95% de confianza, el Sharpe tiene que quedar a 1,645 errores estándar de 0 o más, así que uno de 0,5 necesita unos (1,645 ÷ 0,5)² años, cerca de 10,8. La fórmula del historial mínimo de Bailey y López de Prado da lo mismo. Un Sharpe de 1 necesita unos 2,7 años. Un año ganador dice muy poco sobre una ventaja modesta.',
  },
]

/* ── sources ── */

export const SOURCES = {
  WIECKI_2016: {
    id: 'wiecki-campbell-lent-stauth-2016',
    short: 'Wiecki y otros',
    title:
      'All that glitters is not gold: Comparing backtest and out-of-sample performance on a large cohort of trading algorithms',
    publisher: 'Quantopian, documento de trabajo (SSRN 2745220)',
    url: 'https://c.mql5.com/forextsd/forum/208/All%20that%20Glitters%20Is%20Not%20Gold%20-%20Comparing%20Backtest%20and%20Out-of-Sample%20Performance%20on%20a%20Large%20Cohort%20o.pdf',
    published: '2016',
    accessed: '2026-12-07',
    note: 'Copia del artículo alojada en mql5.com; la página de SSRN no abrió. 888 algoritmos de acciones de Estados Unidos.',
  },
  SHARPE_1994: {
    id: 'sharpe-1994',
    short: 'Sharpe',
    title: 'The Sharpe Ratio',
    publisher:
      'The Journal of Portfolio Management, otoño de 1994; copia en el sitio del autor',
    url: 'https://web.stanford.edu/~wfsharpe/art/sr/sr.htm',
    published: '1994',
    accessed: '2026-12-07',
  },
  MT5_REPORT: {
    id: 'metatrader-5-informe-de-prueba',
    short: 'MetaTrader 5, informe',
    title: 'Testing Report',
    publisher: 'MetaQuotes, ayuda de MetaTrader 5',
    url: 'https://www.metatrader5.com/en/terminal/help/algotrading/testing_report',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Definiciones de las medidas del informe.',
  },
  MT5_TESTER: {
    id: 'metatrader-5-probador',
    short: 'MetaTrader 5, probador',
    title: 'Strategy Testing',
    publisher: 'MetaQuotes, ayuda de MetaTrader 5',
    url: 'https://www.metatrader5.com/en/terminal/help/algotrading/testing',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Modos de simulación, retrasos y prueba hacia adelante.',
  },
  BAILEY_2014: {
    id: 'bailey-borwein-lopez-de-prado-zhu-2014',
    short: 'Bailey y otros',
    title:
      'Pseudo-Mathematics and Financial Charlatanism: The Effects of Backtest Overfitting on Out-of-Sample Performance',
    publisher: 'Notices of the American Mathematical Society, 61(5)',
    url: 'https://carmamaths.org/jon/backtest.pdf',
    published: '2014-05',
    accessed: '2026-12-07',
    note: 'Versión de trabajo del 1 de abril de 2014.',
  },
  BAILEY_DSR_2014: {
    id: 'bailey-lopez-de-prado-2014',
    short: 'Bailey y López de Prado',
    title:
      'The Deflated Sharpe Ratio: Correcting for Selection Bias, Backtest Overfitting and Non-Normality',
    publisher: 'The Journal of Portfolio Management',
    url: 'https://www.davidhbailey.com/dhbpapers/deflated-sharpe.pdf',
    published: '2014',
    accessed: '2026-12-07',
    note: 'Versión de los autores del 31 de julio de 2014 (SSRN 2460551).',
  },
  BAILEY_MINTRL_2012: {
    id: 'bailey-lopez-de-prado-2012',
    short: 'Bailey y López de Prado',
    title: 'The Sharpe Ratio Efficient Frontier',
    publisher: 'Journal of Risk',
    url: 'https://www.davidhbailey.com/dhbpapers/sharpe-frontier.pdf',
    published: '2012',
    accessed: '2026-12-07',
    note: 'Versión de los autores de julio de 2012 (SSRN 1821643).',
  },
  BAILEY_PBO_2017: {
    id: 'bailey-borwein-lopez-de-prado-zhu-2017',
    short: 'Bailey y otros',
    title: 'The Probability of Backtest Overfitting',
    publisher: 'Journal of Computational Finance, 20(4)',
    url: 'https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf',
    published: '2017-04',
    accessed: '2026-12-07',
    note: 'Versión de los autores revisada en febrero de 2015.',
  },
  HARVEY_LIU_2015: {
    id: 'harvey-liu-2015',
    short: 'Harvey y Liu',
    title: 'Backtesting',
    publisher: 'The Journal of Portfolio Management, otoño de 2015',
    url: 'https://people.duke.edu/~charvey/Research/Published_Papers/P120_Backtesting.PDF',
    published: '2015',
    accessed: '2026-12-07',
  },
  HARVEY_LIU_ZHU_2016: {
    id: 'harvey-liu-zhu-2016',
    short: 'Harvey, Liu y Zhu',
    title: '… and the Cross-Section of Expected Returns',
    publisher: 'The Review of Financial Studies, 29(1), 5–68',
    url: 'https://ideas.repec.org/a/oup/rfinst/v29y2016i1p5-68..html',
    published: '2016',
    accessed: '2026-12-07',
    note: 'Resumen del artículo en IDEAS/RePEc.',
  },
  STW_1999: {
    id: 'sullivan-timmermann-white-1999',
    short: 'Sullivan, Timmermann y White',
    title:
      'Data-Snooping, Technical Trading Rule Performance, and the Bootstrap',
    publisher: 'The Journal of Finance, 54(5), 1647–1691',
    url: 'https://bashtage.github.io/kevinsheppard.com/files/teaching/mfe/advanced-econometrics/Sullivan_Timmermann_White.pdf',
    published: '1999-10',
    accessed: '2026-12-07',
    note: 'Copia del artículo publicado, alojada por Kevin Sheppard para sus cursos. Dow Jones Industrial Average, 1897 a 1996.',
  },
  BAJGROWICZ_2012: {
    id: 'bajgrowicz-scaillet-2012',
    short: 'Bajgrowicz y Scaillet',
    title:
      'Technical trading revisited: False discoveries, persistence tests, and transaction costs',
    publisher: 'Journal of Financial Economics, 106(3), 473–491',
    url: 'https://econpapers.repec.org/RePEc:eee:jfinec:v:106:y:2012:i:3:p:473-491',
    published: '2012',
    accessed: '2026-12-06',
    note: 'Resumen del artículo en EconPapers. Dow Jones Industrial Average, datos diarios de 1897 a 2011.',
  },
  EGB_1995: {
    id: 'elton-gruber-blake-1995',
    short: 'Elton, Gruber y Blake',
    title: 'Survivorship Bias and Mutual Fund Performance',
    publisher: 'NYU Stern, documento de trabajo FIN-94-027',
    url: 'https://archive.nyu.edu/handle/2451/27234',
    published: '1995-03',
    accessed: '2026-12-07',
    note: 'Cifras de la versión de trabajo. La versión publicada en The Review of Financial Studies en 1996 puede diferir un poco.',
  },
  CCLM_2002: {
    id: 'carhart-carpenter-lynch-musto-2002',
    short: 'Carhart y otros',
    title: 'Mutual Fund Survivorship',
    publisher: 'The Review of Financial Studies, 15(5), 1439–1463',
    url: 'https://pages.stern.nyu.edu/~jcarpen0/pdfs/CarhartCarpenterLynchMusto.pdf',
    published: '2002',
    accessed: '2026-12-07',
    note: 'Todos los fondos diversificados de acciones de Estados Unidos, de 1962 a 1995.',
  },
  SHUMWAY_1997: {
    id: 'shumway-1997',
    short: 'Shumway',
    title: 'The Delisting Bias in CRSP Data',
    publisher: 'The Journal of Finance, 52(1), 327–340',
    url: 'https://ideas.repec.org/a/bla/jfinan/v52y1997i1p327-40.html',
    published: '1997',
    accessed: '2026-12-07',
    note: 'Resumen del artículo en IDEAS/RePEc.',
  },
  YAHOO_ADJUSTED: {
    id: 'yahoo-cierre-ajustado',
    short: 'Yahoo',
    title: 'Adjusted close',
    publisher: 'Yahoo, centro de ayuda (SLN28256)',
    url: 'https://help.yahoo.com/kb/SLN28256.html',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026.',
  },
  YFINANCE_CODE: {
    id: 'yfinance-historial',
    short: 'yfinance, código',
    title: 'yfinance/scrapers/history.py',
    publisher: 'ranaroussi/yfinance en GitHub',
    url: 'https://github.com/ranaroussi/yfinance/blob/main/yfinance/scrapers/history.py',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Código de la rama principal, leído en diciembre de 2026. Que las descargas no vean empresas retiradas de bolsa es una lectura del código, no una declaración del proyecto.',
  },
  YFINANCE: {
    id: 'yfinance',
    short: 'yfinance',
    title: 'ranaroussi/yfinance',
    publisher: 'GitHub',
    url: 'https://github.com/ranaroussi/yfinance',
    published: '2026-11-03',
    accessed: '2026-12-07',
    note: 'Fecha de la versión 1.8.0. Licencia y condiciones de uso en el README.',
  },
  MASSIVE_RENAME: {
    id: 'massive-cambio-de-nombre',
    short: 'Massive',
    title: 'Polygon.io is now Massive',
    publisher: 'Massive, blog',
    url: 'https://massive.com/blog/polygon-is-now-massive',
    published: '2025-10-30',
    accessed: '2026-12-07',
    note: 'El título es una descripción.',
  },
  MASSIVE_DELISTED: {
    id: 'massive-acciones-deslistadas',
    short: 'Massive, retiradas de bolsa',
    title: 'What does Massive do with delisted tickers?',
    publisher: 'Massive, base de conocimiento',
    url: 'https://massive.com/knowledge-base/article/what-does-polygon-do-with-delisted-tickers',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026.',
  },
  MASSIVE_PRICING: {
    id: 'massive-precios',
    short: 'Massive, precios',
    title: 'Pricing',
    publisher: 'Massive',
    url: 'https://massive.com/pricing',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Solo mostró el plan Stocks Advanced.',
  },
  NORGATE: {
    id: 'norgate-paquetes',
    short: 'Norgate Data',
    title: 'Stock Market Packages',
    publisher: 'Norgate Data',
    url: 'https://norgatedata.com/stockmarketpackages.php',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Precios en dólares por 12 meses.',
  },
  ALFRED: {
    id: 'alfred-fed-st-louis',
    short: 'ALFRED',
    title: 'ALFRED, datos económicos tal como se publicaron en cada fecha',
    publisher: 'Federal Reserve Bank of St. Louis',
    url: 'https://alfred.stlouisfed.org/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. El título es una descripción.',
  },
  LYLE_2024: {
    id: 'lyle-siano-yohn-2024',
    short: 'Lyle, Siano y Yohn',
    title: 'Re-Standardized Financial Statement Data',
    publisher: 'Documento de trabajo, alojado por Yale School of Management',
    url: 'https://som.yale.edu/sites/default/files/2024-07/Re-Standardized%20Financial%20Statement%20Data.pdf',
    published: '2024-07',
    accessed: '2026-12-07',
  },
  TV_REPAINT: {
    id: 'tradingview-repintado',
    short: 'TradingView, repintado',
    title: 'Pine Script v6 User Manual: Repainting',
    publisher: 'TradingView',
    url: 'https://www.tradingview.com/pine-script-docs/concepts/repainting/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026.',
  },
  TV_STRATEGIES: {
    id: 'tradingview-estrategias',
    short: 'TradingView, estrategias',
    title: 'Pine Script v6 User Manual: Strategies',
    publisher: 'TradingView',
    url: 'https://www.tradingview.com/pine-script-docs/concepts/strategies/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Supuestos del emulador de bróker.',
  },
  TV_PRICING: {
    id: 'tradingview-precios',
    short: 'TradingView, precios',
    title: 'Pricing',
    publisher: 'TradingView',
    url: 'https://www.tradingview.com/pricing/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Precios por mes con pago anual; los de pago mensual no se mostraron.',
  },
  NYSE_HOURS: {
    id: 'nyse-horario-2026',
    short: 'NYSE',
    title: 'Holidays and Trading Hours',
    publisher: 'New York Stock Exchange',
    url: 'https://www.nyse.com/markets/hours-calendars',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Sesión principal y feriados de 2026.',
  },
  TIME_COSTA_RICA: {
    id: 'timeanddate-costa-rica',
    short: 'timeanddate.com',
    title: 'Zona horaria de Costa Rica',
    publisher: 'timeanddate.com',
    url: 'https://www.timeanddate.com/time/zone/costa-rica',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Sitio de referencia, no una fuente oficial. El título es una descripción.',
  },
  TIME_NEW_YORK: {
    id: 'timeanddate-nueva-york-2026',
    short: 'timeanddate.com',
    title: 'Cambios de hora de 2026 en Nueva York',
    publisher: 'timeanddate.com',
    url: 'https://www.timeanddate.com/time/change/usa/new-york',
    published: '2026',
    accessed: '2026-12-07',
    note: 'Sitio de referencia, no una fuente oficial. El título es una descripción.',
  },
  BINANCE_KLINES: {
    id: 'binance-api-velas',
    short: 'Binance, API',
    title: 'Market Data endpoints',
    publisher: 'Binance, documentación de la API al contado',
    url: 'https://developers.binance.com/docs/binance-spot-api-docs/rest-api/market-data-endpoints',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Velas identificadas por su hora de apertura, en UTC por defecto.',
  },
  NMV_2014: {
    id: 'novy-marx-velikov-2014',
    short: 'Novy-Marx y Velikov',
    title: 'A Taxonomy of Anomalies and Their Trading Costs',
    publisher: 'NBER, documento de trabajo 20721',
    url: 'https://www.nber.org/papers/w20721',
    published: '2014-12',
    accessed: '2026-12-07',
    note: 'Versión de trabajo. El artículo salió en The Review of Financial Studies en 2016.',
  },
  BACKTESTING_PY: {
    id: 'backtesting-py',
    short: 'backtesting.py',
    title: 'backtesting.py, código fuente',
    publisher: 'kernc/backtesting.py en GitHub',
    url: 'https://github.com/kernc/backtesting.py/blob/master/backtesting/backtesting.py',
    published: '2026-07-22',
    accessed: '2026-12-07',
    note: 'Fecha de la versión 0.6.6. Valores por defecto de comisión, diferencial y ejecución de órdenes.',
  },
  OBSERVADOR_FX: {
    id: 'el-observador-tipo-de-cambio-2026-12-03',
    short: 'El Observador',
    title: 'Bancos públicos ya venden el dólar por debajo de ₡450',
    publisher: 'El Observador',
    url: 'https://observador.cr/bancos-publicos-ya-venden-el-dolar-por-debajo-de-450/',
    published: '2026-12-03',
    accessed: '2026-12-07',
    note: 'Nota de prensa con los tipos de cambio de las 4:30 p. m.; la tabla del BCCR no abrió el 7 de diciembre de 2026. El título se tomó de la dirección de la nota.',
  },
  IBKR_COMMISSIONS: {
    id: 'ibkr-comisiones-acciones',
    short: 'IBKR, comisiones',
    title: 'Commissions: stocks, ETFs and warrants',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/pricing/commissions-stocks.php',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Plan IBKR Pro de precio fijo para acciones y ETF de Estados Unidos.',
  },
  ISHARES_IVV: {
    id: 'ishares-ivv',
    short: 'iShares IVV',
    title: 'iShares Core S&P 500 ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239726/ishares-core-sp-500-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
    note: 'Comisión, fecha de inicio y diferencial mediano de 30 días.',
  },
  ISHARES_ILF: {
    id: 'ishares-ilf',
    short: 'iShares ILF',
    title: 'iShares Latin America 40 ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239761/ishares-latin-america-40-etf',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Diferencial mediano de 30 días.',
  },
  BINANCE_FEES: {
    id: 'binance-comisiones',
    short: 'Binance',
    title: 'Comisiones de negociación al contado',
    publisher: 'Binance',
    url: 'https://www.binance.com/en/fee/trading',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  KRAKEN_FEES: {
    id: 'kraken-comisiones',
    short: 'Kraken',
    title: 'Kraken Pro: comisiones',
    publisher: 'Kraken',
    url: 'https://www.kraken.com/pro/fees',
    published: '2026-12-06',
    accessed: '2026-12-06',
  },
  SKLEARN_SPLIT: {
    id: 'scikit-learn-timeseriessplit',
    short: 'scikit-learn',
    title: 'TimeSeriesSplit',
    publisher: 'scikit-learn, documentación de la versión 1.9.1',
    url: 'https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026.',
  },
  QC_WALK_FORWARD: {
    id: 'quantconnect-walk-forward',
    short: 'QuantConnect, walk-forward',
    title: 'Walk Forward Optimization',
    publisher: 'QuantConnect, documentación',
    url: 'https://www.quantconnect.com/docs/v2/writing-algorithms/optimization/walk-forward-optimization',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026.',
  },
  QC_PRICING: {
    id: 'quantconnect-precios',
    short: 'QuantConnect, precios',
    title: 'Pricing',
    publisher: 'QuantConnect',
    url: 'https://www.quantconnect.com/pricing',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026, también en su versión en Markdown. Precios en dólares.',
  },
  LEAN: {
    id: 'quantconnect-lean',
    short: 'LEAN',
    title: 'QuantConnect/Lean',
    publisher: 'GitHub',
    url: 'https://github.com/QuantConnect/Lean',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Fecha del último cambio en el código.',
  },
  BACKTRADER: {
    id: 'backtrader',
    short: 'Backtrader',
    title: 'backtrader',
    publisher: 'PyPI',
    url: 'https://pypi.org/project/backtrader/',
    published: '2023-04-19',
    accessed: '2026-12-07',
    note: 'Fecha de la última versión, 1.9.78.123, que coincide con el último cambio en GitHub.',
  },
  VECTORBT: {
    id: 'vectorbt',
    short: 'vectorbt',
    title: 'polakowo/vectorbt',
    publisher: 'GitHub',
    url: 'https://github.com/polakowo/vectorbt',
    published: '2026-11-28',
    accessed: '2026-12-07',
    note: 'Fecha de la versión 1.2.2.',
  },
  VECTORBT_PRO: {
    id: 'vectorbt-pro',
    short: 'VectorBT PRO',
    title: 'VectorBT PRO',
    publisher: 'vectorbt.pro',
    url: 'https://vectorbt.pro/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Precios de la membresía en dólares.',
  },
  ZIPLINE: {
    id: 'zipline-reloaded',
    short: 'Zipline-reloaded',
    title: 'stefan-jansen/zipline-reloaded',
    publisher: 'GitHub',
    url: 'https://github.com/stefan-jansen/zipline-reloaded',
    published: '2026-10-25',
    accessed: '2026-12-07',
    note: 'Fecha de la versión 3.2.1.',
  },
  NAUTILUS: {
    id: 'nautilus-trader',
    short: 'NautilusTrader',
    title: 'nautechsystems/nautilus_trader',
    publisher: 'GitHub',
    url: 'https://github.com/nautechsystems/nautilus_trader',
    published: '2026-08-02',
    accessed: '2026-12-07',
    note: 'Fecha de la versión estable 1.231.0.',
  },
  ALPHA_VANTAGE_PLANS: {
    id: 'alpha-vantage-planes',
    short: 'Alpha Vantage, planes',
    title: 'Premium API Key',
    publisher: 'Alpha Vantage',
    url: 'https://www.alphavantage.co/premium/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026.',
  },
  ALPHA_VANTAGE_DOCS: {
    id: 'alpha-vantage-documentacion',
    short: 'Alpha Vantage, API',
    title: 'API Documentation',
    publisher: 'Alpha Vantage',
    url: 'https://www.alphavantage.co/documentation/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026.',
  },
  TIINGO: {
    id: 'tiingo-precios',
    short: 'Tiingo',
    title: 'Pricing',
    publisher: 'Tiingo',
    url: 'https://www.tiingo.com/about/pricing',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026.',
  },
  FRENCH: {
    id: 'french-data-library',
    short: 'French',
    title: 'Kenneth R. French Data Library',
    publisher: 'Tuck School of Business, Dartmouth College',
    url: 'https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html',
    published: '2026-09',
    accessed: '2026-12-07',
    note: 'Fecha de la tabla de rendimientos de los factores en la página.',
  },
  CFTC_4_41: {
    id: 'cftc-regla-4-41',
    short: 'CFTC',
    title: '17 CFR 4.41, resultados simulados o hipotéticos',
    publisher:
      'Commodity Futures Trading Commission, en el Legal Information Institute',
    url: 'https://www.law.cornell.edu/cfr/text/17/4.41',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Texto vigente el día de la consulta.',
  },
} satisfies Record<string, Source>

/* ── glossary ── */

export const TERMS = {
  BACKTEST: {
    id: 'backtest',
    term: 'Backtest',
    definition:
      'Prueba de una regla sobre precios pasados para ver qué operaciones habría tomado y con qué resultado.',
  },
  CAGR: {
    id: 'tasa-de-crecimiento-anual-compuesta',
    term: 'Tasa de crecimiento anual compuesta',
    definition:
      'Rendimiento anual constante que llevaría del valor inicial al valor final en el mismo tiempo. En inglés, CAGR.',
  },
  VOLATILIDAD: {
    id: 'volatilidad',
    term: 'Volatilidad',
    definition:
      'Medida de cuánto varían los rendimientos de un activo. Se expresa como desviación estándar anualizada.',
  },
  SHARPE: {
    id: 'razon-de-sharpe',
    term: 'Razón de Sharpe',
    definition:
      'Rendimiento por encima de la tasa sin riesgo dividido entre la volatilidad de ese rendimiento: cuánto se ganó por cada unidad de vaivén.',
  },
  SORTINO: {
    id: 'razon-de-sortino',
    term: 'Razón de Sortino',
    definition:
      'Variante de la razón de Sharpe que en el denominador solo cuenta los rendimientos por debajo de un mínimo aceptable. En inglés, Sortino ratio.',
  },
  CAIDA_MAXIMA: {
    id: 'caida-maxima',
    term: 'Caída máxima',
    definition:
      'Mayor pérdida desde un punto alto hasta el punto más bajo que le siguió. En inglés, maximum drawdown.',
  },
  FACTOR_DE_BENEFICIO: {
    id: 'factor-de-beneficio',
    term: 'Factor de beneficio',
    definition:
      'Suma de las ganancias de las operaciones ganadoras dividida entre la suma de las pérdidas de las perdedoras. Arriba de 1, se ganó más de lo que se perdió. En inglés, profit factor.',
  },
  ESPERANZA: {
    id: 'esperanza-matematica',
    term: 'Esperanza matemática',
    definition:
      'Resultado promedio de una operación: aciertos por ganancia promedio, menos fallos por pérdida promedio, menos costos. En inglés, expectancy.',
  },
  FUERA_DE_MUESTRA: {
    id: 'fuera-de-muestra',
    term: 'Fuera de muestra',
    definition:
      'Tramo de datos que se aparta desde el principio y no se usa para afinar la regla, solo para probarla al final. En inglés, out-of-sample.',
  },
  SELECCION: {
    id: 'sesgo-de-seleccion',
    term: 'Sesgo de selección',
    definition:
      'Error de quedarse con la mejor de muchas variantes probadas sobre los mismos datos y presentarla como si fuera la única. Cuando la búsqueda reusa los mismos datos, en inglés se le llama data snooping.',
  },
  SOBREAJUSTE: {
    id: 'sobreajuste',
    term: 'Sobreajuste',
    definition:
      'Afinar una regla hasta que calza con los datos pasados, incluido su ruido, de modo que rinde peor con datos nuevos. En inglés, overfitting.',
  },
  SHARPE_DEFLACTADO: {
    id: 'razon-de-sharpe-deflactada',
    term: 'Razón de Sharpe deflactada',
    definition:
      'Probabilidad de que el Sharpe real de una estrategia sea mayor que cero, después de descontar cuántas variantes se probaron y la forma de sus rendimientos. En inglés, deflated Sharpe ratio.',
  },
  VALOR_P: {
    id: 'valor-p',
    term: 'Valor p',
    definition:
      'Probabilidad de ver un resultado al menos tan extremo como el observado si en realidad no hubiera ningún efecto. Cuanto más bajo, más difícil es explicar el resultado solo con suerte. En inglés, p-value.',
  },
  SUPERVIVENCIA: {
    id: 'sesgo-de-supervivencia',
    term: 'Sesgo de supervivencia',
    definition:
      'Error de una muestra que solo incluye lo que llegó hasta hoy: las empresas que no quebraron, los fondos que no cerraron. En inglés, survivorship bias.',
  },
  PRECIO_AJUSTADO: {
    id: 'precio-ajustado',
    term: 'Precio ajustado',
    definition:
      'Serie de precios corregida hacia atrás por splits y dividendos para que el rendimiento entre dos fechas salga bien. Sus precios viejos no son los que se cotizaron ese día. En inglés, adjusted close.',
  },
  RENDIMIENTO_TOTAL: {
    id: 'rendimiento-total',
    term: 'Rendimiento total',
    definition:
      'Rendimiento que suma al cambio de precio los dividendos, suponiendo que se reinvierten. Una serie de solo precio los deja fuera.',
  },
  DATOS_DE_CADA_FECHA: {
    id: 'datos-de-cada-fecha',
    term: 'Datos de cada fecha',
    definition:
      'Datos guardados tal como se conocían en cada fecha, antes de las correcciones y revisiones posteriores. En inglés, point-in-time data.',
  },
  ANTICIPACION: {
    id: 'sesgo-de-anticipacion',
    term: 'Sesgo de anticipación',
    definition:
      'Error de una prueba que usa un dato que en vivo todavía no se conocía, como el cierre del día antes de que el mercado cierre. En inglés, look-ahead bias.',
  },
  REPINTADO: {
    id: 'repintado',
    term: 'Repintado',
    definition:
      'Diferencia entre lo que un indicador muestra sobre la historia y lo que mostró en tiempo real, de modo que el gráfico pasado se ve mejor que lo que se vio en el momento. En inglés, repainting.',
  },
  TIPO_DE_CAMBIO: {
    id: 'tipo-de-cambio',
    term: 'Tipo de cambio',
    definition:
      'Precio de una moneda medido en otra. En este curso, cuántos colones cuesta un dólar.',
  },
  DIFERENCIAL: {
    id: 'diferencial-de-compra-y-venta',
    term: 'Diferencial de compra y venta',
    definition:
      'Distancia entre el mejor precio al que alguien ofrece vender y el mejor al que alguien ofrece comprar. En inglés, bid-ask spread.',
  },
  DESLIZAMIENTO: {
    id: 'deslizamiento',
    term: 'Deslizamiento',
    definition:
      'Diferencia entre el precio que se esperaba y el precio al que la orden se ejecuta. En inglés, slippage.',
  },
  ROTACION: {
    id: 'rotacion-de-cartera',
    term: 'Rotación de cartera',
    definition:
      'Parte de la cartera que se vende y se reemplaza en un periodo. Una rotación mensual de 50% cambia la mitad de las posiciones cada mes. En inglés, turnover.',
  },
  WALK_FORWARD: {
    id: 'analisis-walk-forward',
    term: 'Análisis walk-forward',
    definition:
      'Prueba que afina la regla en una ventana de datos, la prueba en el tramo siguiente, que no vio, y repite el proceso corriendo la ventana hacia adelante.',
  },
  PURGA_Y_EMBARGO: {
    id: 'purga-y-embargo',
    term: 'Purga y embargo',
    definition:
      'Descartar los datos de entrenamiento que se traslapan con el tramo de prueba (purga) y un margen justo después de ese tramo (embargo), para que la información no se filtre de uno al otro.',
  },
  REMUESTREO: {
    id: 'remuestreo',
    term: 'Remuestreo',
    definition:
      'Técnica que arma muchas historias alternativas sacando al azar elementos de la historia real, para ver cuánto podría variar un resultado. En inglés, bootstrap.',
  },
  MULTIPLO_R: {
    id: 'multiplo-r',
    term: 'Múltiplo R',
    definition:
      'Resultado de una operación dividido entre la plata que se arriesgó en ella. Tocar el stop es −1R; ganar el doble de lo arriesgado es +2R.',
  },
  HISTORIAL_MINIMO: {
    id: 'historial-minimo',
    term: 'Historial mínimo',
    definition:
      'Cantidad de datos que hace falta para poder decir, con la confianza elegida, que el Sharpe real de una estrategia supera a un Sharpe de referencia, a partir del que se midió. En inglés, minimum track record length.',
  },
  ASIMETRIA: {
    id: 'asimetria',
    term: 'Asimetría',
    definition:
      'Medida de hacia qué lado caen los rendimientos extremos. Una estrategia que gana poco muy seguido y pierde mucho de vez en cuando tiene asimetría negativa. En inglés, skewness.',
  },
  CURTOSIS: {
    id: 'curtosis',
    term: 'Curtosis',
    definition:
      'Medida de qué tan seguido aparecen rendimientos extremos. Una distribución normal tiene curtosis 3; por encima de 3, las sorpresas grandes son más frecuentes. En inglés, kurtosis.',
  },
  OPERAR_EN_PAPEL: {
    id: 'operar-en-papel',
    term: 'Operar en papel',
    definition:
      'Practicar compras y ventas con plata ficticia para ensayar un método sin arriesgar nada. En inglés, paper trading.',
  },
} satisfies Record<string, GlossaryTerm>
