import type {
  BreakoutFieldId,
  BreakoutSeries,
  Fund,
  LookbackId,
  MixStats,
  MomentumRule,
  PeriodResult,
  RankerAsset,
  TradeKeyItem,
  VolatilityFieldId,
  VolatilityPhase,
} from '@/app/(es)/tendencia-y-momentum/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type { CompareColumn, LessonSectionLink } from '@/lib/course/types'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'tendencia-y-momentum'

export const SECTIONS: LessonSectionLink[] = [
  {
    id: 'dos-medidas',
    title: 'El momentum compara un precio con su pasado o con los demás',
  },
  {
    id: 'un-siglo',
    title: 'Un siglo a favor en simulación y años disparejos en vivo',
  },
  {
    id: 'ruptura',
    title: 'Una ruptura de canal pone la tendencia en reglas escritas',
  },
  {
    id: 'volatilidad',
    title: 'Ajustar por volatilidad suaviza el camino más de lo que suma',
  },
  { id: 'caidas', title: 'El momentum cae fuerte cuando el mercado rebota' },
  {
    id: 'desde-costa-rica',
    title: 'Desde Costa Rica se llega con un fondo o con una regla propia',
  },
  { id: 'repaso', title: 'Repaso' },
]

/* ── momentum ranker ── */

export const RANKER_SEED = 205
export const RANKER_START = 100
export const RANKER_MONTHS = 12
/** Monthly noise added to every asset's drift. */
export const RANKER_NOISE = 0.008
/** Last month of each phase: months 1–6, 7–9 and 10–12. */
export const RANKER_PHASE_ENDS = [6, 9, 12]
/** How many assets the cross-sectional rule buys. */
export const RANKER_TOP = 2

export const RANKER_ASSETS: RankerAsset[] = [
  { id: 'a', label: 'A', drifts: [0.03, 0.045, -0.03] },
  { id: 'b', label: 'B', drifts: [0.02, -0.01, -0.02] },
  { id: 'c', label: 'C', drifts: [-0.015, 0.04, -0.02] },
  { id: 'd', label: 'D', drifts: [0.012, 0, -0.01] },
  { id: 'e', label: 'E', drifts: [-0.02, -0.02, -0.012] },
  { id: 'f', label: 'F', drifts: [0, -0.01, -0.04] },
]

export const LOOKBACKS: ChoiceOption<LookbackId>[] = [
  { value: '3', label: '3 meses' },
  { value: '6', label: '6 meses' },
  { value: '12', label: '12 meses' },
]

export const MOMENTUM_RULES: MomentumRule[] = [
  {
    value: 'serie',
    label: 'Contra su pasado',
    name: 'contra su propio pasado',
  },
  { value: 'transversal', label: 'Contra los demás', name: 'contra los demás' },
]

export const RANKER_SERIES: ChartSeries[] = [
  { key: 'cambio', label: 'Rendimiento', color: 'signal' },
]

export const RANKER_LEGEND: ChartSeries[] = [
  { key: 'compra', label: 'Lo compra la regla elegida', color: 'signal' },
  { key: 'fuera', label: 'Queda fuera', color: 'muted' },
]

export const RANKER_CAPTION =
  'Datos de ejemplo: seis activos inventados, con doce meses de precios generados al azar con una semilla fija. La regla contra su propio pasado reparte la cuenta en sextos y compra cada activo que subió en el periodo; el resto queda en efectivo. La regla contra los demás compra los dos primeros del orden, mitad y mitad. Las dos solo compran: las versiones académicas también venden en corto.'

/* ── breakout simulator ── */

export const BREAKOUT_SERIES: BreakoutSeries[] = [
  {
    value: 'tendencia',
    label: 'Con tendencia',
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
      'Dos tramos de subida separados por tramos laterales, y una bajada hacia el final.',
  },
  {
    value: 'rango',
    label: 'Sin tendencia',
    seed: 20,
    start: 100,
    pull: 0.05,
    segments: [{ bars: 380, drift: 0, vol: 0.012 }],
    description:
      'El precio va y viene alrededor del mismo nivel durante toda la serie.',
  },
]

/** Share of the session's volatility used for the opening gap. */
export const BREAKOUT_GAP = 0.25
/** Share of the session's volatility used for each wick. */
export const BREAKOUT_WICK = 0.4

export const BREAKOUT_FIELDS: SliderDefinition<BreakoutFieldId>[] = [
  {
    id: 'entry',
    label: 'Canal de entrada, en sesiones',
    min: 10,
    max: 60,
    step: 5,
    initial: 20,
    format: 'number',
  },
  {
    id: 'exit',
    label: 'Stop en el piso del canal, en sesiones',
    min: 5,
    max: 40,
    step: 5,
    initial: 10,
    format: 'number',
  },
]

export const BREAKOUT_ASSUMPTIONS =
  'Supuestos: la señal se lee al cierre y la orden se ejecuta en la apertura siguiente. Cada operación usa toda la cuenta, sin apalancamiento, sin costos y sin ventas en corto.'

export const BREAKOUT_CAPTION =
  'Datos de ejemplo: dos series de 380 sesiones generadas al azar con una semilla fija. El techo es el cierre más alto de las sesiones anteriores y el piso, el cierre más bajo. La regla compra cuando el precio cierra por encima del techo y vende cuando cierra por debajo del piso, que hace de stop y sube junto con el precio.'

export const BREAKOUT_TRADE_KEY: TradeKeyItem[] = [
  { id: 'compra', label: 'Flecha hacia arriba: compra', swatch: 'bg-signal' },
  {
    id: 'gano',
    label: 'Flecha hacia abajo verde: venta con ganancia',
    swatch: 'bg-bull',
  },
  {
    id: 'perdio',
    label: 'Flecha hacia abajo roja: venta con pérdida',
    swatch: 'bg-bear',
  },
]

export const BREAKOUT_TRADE_SERIES: ChartSeries[] = [
  { key: 'resultado', label: 'Resultado', color: 'signal' },
]

/* ── volatility lab ── */

export const VOLATILITY_SEED = 74
/** Sessions generated before the chart starts, so every window has history. */
export const VOLATILITY_WARMUP = 120
export const SESSIONS_PER_YEAR = 252
export const VOLATILITY_START = 10_000

export const VOLATILITY_PHASES: VolatilityPhase[] = [
  { sessions: 250, drift: 0.1, vol: 0.12 },
  { sessions: 60, drift: -1.2, vol: 0.5 },
  { sessions: 80, drift: 0.6, vol: 0.4 },
  { sessions: 250, drift: 0.1, vol: 0.12 },
]

export const VOLATILITY_FIELDS: SliderDefinition<VolatilityFieldId>[] = [
  {
    id: 'target',
    label: 'Volatilidad objetivo, anual',
    min: 0.05,
    max: 0.3,
    step: 0.01,
    initial: 0.15,
    format: 'percent',
  },
  {
    id: 'window',
    label: 'Ventana para medir la volatilidad, en sesiones',
    min: 10,
    max: 120,
    step: 10,
    initial: 20,
    format: 'number',
  },
]

export const VOLATILITY_ASSUMPTIONS =
  'Supuestos: la posición escalada nunca pasa de 100% de la cuenta, porque no usa plata prestada, y lo que no invierte queda en efectivo sin intereses. Cada sesión se ajusta con la volatilidad de las sesiones anteriores, sin costos.'

export const VOLATILITY_SERIES: ChartSeries[] = [
  { key: 'fijo', label: 'Tamaño fijo: toda la cuenta', color: 'muted' },
  { key: 'escalado', label: 'Tamaño por volatilidad', color: 'signal' },
]

/* ── the long record ── */

/**
 * 1880–2013 simulation in AQR's 2014 paper: a US 60/40 portfolio alone and
 * with 20% moved to the paper's simulated trend strategy.
 */
export const CENTURY_MIX: Record<'classic' | 'withTrend', MixStats> = {
  classic: { growth: 0.078, volatility: 0.108, drawdown: -0.623, sharpe: 0.38 },
  withTrend: {
    growth: 0.085,
    volatility: 0.088,
    drawdown: -0.502,
    sharpe: 0.54,
  },
}

export const CENTURY_COLUMNS: CompareColumn[] = [
  { id: 'clasica', label: 'Cartera 60/40' },
  { id: 'mezcla', label: '80% en 60/40 y 20% en tendencia' },
]

/**
 * Live results of two managed-futures indices. 2008 is the Barclay CTA Index
 * (Hedgeweek, secondary); the rest is the SG Trend Index: 2022 from The FullFX
 * (secondary), 2024 "about 2.6%" from Alternatives Watch, 2025 "about 2.4%"
 * from Fulcrum, 2026 to 27 November from Top Traders Unplugged. The full 2023
 * figure is unresolved in the research notes and is left out.
 */
export const LIVE_RECORD: PeriodResult[] = [
  { id: '2008', label: '2008', value: 0.139, digits: 0, isApproximate: true },
  { id: '2022', label: '2022', value: 0.2735, digits: 0, isApproximate: true },
  { id: '2024', label: '2024', value: 0.026, digits: 1, isApproximate: true },
  { id: '2025', label: '2025', value: 0.024, digits: 1, isApproximate: true },
  { id: '2026', label: '2026', value: 0.1115 },
]

export const LIVE_SERIES: ChartSeries[] = [
  { key: 'resultado', label: 'Resultado del año', color: 'signal' },
]

export const SG_TREND_2026_DATE = '2026-11-27'
/** Change of the SG Trend Index in November 2026 to the 27th. */
export const SG_TREND_NOVEMBER_2026 = -0.0285
/** SG Trend Index, first half of 2025 to 26 June (Alternatives Watch). */
export const SG_TREND_H1_2025 = -0.1048
export const SG_TREND_H1_2025_DATE = '2025-06-26'

/* ── crashes ── */

/** The ten worst months of the winners-minus-losers portfolio, 1927–2013 (Daniel and Moskowitz, table 2), in date order. */
export const CRASH_MONTHS: PeriodResult[] = [
  { id: '1932-07', label: 'jul 1932', value: -0.6098 },
  { id: '1932-08', label: 'ago 1932', value: -0.7436 },
  { id: '1933-04', label: 'abr 1933', value: -0.4314 },
  { id: '1938-06', label: 'jun 1938', value: -0.3336 },
  { id: '1939-09', label: 'set 1939', value: -0.4383 },
  { id: '2001-01', label: 'ene 2001', value: -0.4919 },
  { id: '2002-11', label: 'nov 2002', value: -0.3704 },
  { id: '2009-03', label: 'mar 2009', value: -0.4228 },
  { id: '2009-04', label: 'abr 2009', value: -0.4552 },
  { id: '2009-08', label: 'ago 2009', value: -0.3054 },
]

export const CRASH_SERIES: ChartSeries[] = [
  { key: 'resultado', label: 'Resultado del mes', color: 'bear' },
]

/** MTUM calendar-year returns at net asset value; 2026 runs to MTUM_YTD_DATE. */
export const MTUM_YEARS: PeriodResult[] = [
  { id: '2021', label: '2021', value: 0.1345 },
  { id: '2022', label: '2022', value: -0.1823 },
  { id: '2023', label: '2023', value: 0.091 },
  { id: '2024', label: '2024', value: 0.3288 },
  { id: '2025', label: '2025', value: 0.221 },
  { id: '2026', label: '2026', value: 0.0901 },
]

export const MTUM_YTD_DATE = '2026-12-03'

export const MTUM_SERIES: ChartSeries[] = [
  { key: 'resultado', label: 'Rendimiento del año', color: 'signal' },
]

/* ── funds and Costa Rica ── */

/** US-listed examples, not recommendations. Each figure carries its own date. */
export const FUNDS: Fund[] = [
  {
    id: 'dbmf',
    ticker: 'DBMF',
    holds:
      'Futuros elegidos para imitar el resultado, antes de comisiones, de los fondos de futuros administrados más grandes. No compra esos fondos.',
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
      '22 contratos de futuros: 11 de materias primas, 6 de divisas y 5 de bonos de gobierno. Sin futuros de acciones.',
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
      'Futuros de materias primas y de tasas de interés, comprados o vendidos según un modelo. Sin futuros de acciones.',
    fee: 0.0086,
    grossFee: 0.0091,
    waiverUntil: '2027-10-31',
    assets: 1_064_443_617,
    assetsDate: '2026-12-04',
    since: '2022-03-07',
    ytd: -0.0197,
    ytdDate: '2026-11-30',
    ytdNote:
      'La página también muestra un encabezado del 30 de setiembre de 2026, así que la fecha de corte es algo ambigua.',
  },
  {
    id: 'mtum',
    ticker: 'MTUM',
    holds:
      'Unas 125 acciones de Estados Unidos con más momentum según un índice de MSCI. Solo compra.',
    fee: 0.0015,
    assets: 16_532_012_258,
    assetsDate: '2026-12-04',
    since: '2013-04-16',
    ytd: 0.0901,
    ytdDate: '2026-12-03',
  },
]

/** Difference between the best and the worst SG Trend fund in a typical year (Man Group). */
export const MAN_DISPERSION_POINTS = 10

/** Bank counter prices of the dollar on 5 December 2026 (La Nación). */
export const BANK_RATES = { buy: 435.5, sell: 448, date: '2026-12-05' }

/** US estate tax filing threshold for non-residents (IRS). */
export const ESTATE_THRESHOLD = 60_000

export const KMLM_DISTRIBUTION = { amount: 1.303457, exDate: '2025-12-22' }

/** Behaviour gap per year in the least and most volatile funds (Morningstar, Mind the Gap 2026). */
export const BEHAVIOUR_GAP = { calm: 0.004, wild: 0.02 }

/* ── review ── */

export const KEY_POINTS = [
  'El momentum de serie temporal compara cada activo con su propio pasado y puede quedarse en efectivo. El transversal compara los activos entre sí y siempre compra los primeros del orden, aunque todos hayan bajado.',
  'La tendencia en futuros tiene más de un siglo de simulaciones a favor, con caídas de hasta 26,3% y décadas flojas. En vivo, el SG Trend Index ganó cerca de 27% en 2022 y menos de 3% en cada uno de 2024 y 2025.',
  'En el simulador, la regla de ruptura perdió en la mayoría de sus operaciones y ganó con unas pocas grandes. En la serie sin tendencia acumuló señales falsas y perdió.',
  'Ajustar el tamaño por volatilidad redujo las caídas en el ejemplo y casi eliminó los desplomes del momentum en un estudio; en 103 estrategias, aplicado en tiempo real, no mejoró el resultado de forma sistemática.',
  'Los tres ETF de futuros administrados de la lección cobraban entre 0,85% y 0,90% al año en diciembre de 2026, y a fines de noviembre KMLM y CTA llevaban resultados muy distintos en el año. Desde Costa Rica se suman el costo de cambiar colones y las reglas fiscales de Estados Unidos para quien tiene fondos domiciliados allá.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'todo-bajo',
    prompt:
      'En los últimos doce meses, los seis activos de un grupo bajaron. ¿Qué hace cada regla de momentum?',
    options: [
      {
        id: 'a',
        text: 'Las dos compran los activos que bajaron menos.',
      },
      {
        id: 'b',
        text: 'La de serie temporal queda en efectivo y la transversal compra los que bajaron menos.',
      },
      {
        id: 'c',
        text: 'La de serie temporal compra los que bajaron menos y la transversal queda en efectivo.',
      },
      { id: 'd', text: 'Las dos quedan en efectivo.' },
    ],
    answer: 'b',
    explanation:
      'La regla de serie temporal compara cada activo con su propio pasado: si su rendimiento fue negativo, no lo compra, y en la versión académica apuesta a la baja. La transversal solo mira el orden, así que siempre tiene algún activo arriba de la lista, aunque ese activo haya bajado.',
  },
  {
    id: 'simulacion-o-real',
    prompt:
      '¿Qué separa la evidencia de 1880 a 2016 sobre el seguimiento de tendencia del récord reciente del SG Trend Index?',
    options: [
      {
        id: 'a',
        text: 'La primera es una simulación con costos estimados; el segundo resume fondos que operaron con plata de clientes.',
      },
      {
        id: 'b',
        text: 'La primera estudia acciones de Estados Unidos y el segundo, bonos.',
      },
      {
        id: 'c',
        text: 'Las dos son simulaciones, pero la segunda es más reciente.',
      },
      {
        id: 'd',
        text: 'La primera descuenta impuestos y el segundo no.',
      },
    ],
    answer: 'a',
    explanation:
      'Hurst, Ooi y Pedersen aplicaron reglas de hoy a precios de más de un siglo, con costos estimados y comisiones supuestas. El SG Trend Index sigue a fondos que operaron con plata de clientes. Las dos sirven, pero solo la segunda muestra lo que vivieron quienes invirtieron en esos fondos: un 2022 muy bueno y, en 2024 y 2025, ganancias de menos de 3% por año.',
  },
  {
    id: 'pocas-grandes',
    prompt:
      'En el simulador, la ruptura de canal sobre la serie con tendencia perdió en la mayoría de sus operaciones y aun así terminó ganando. ¿Por qué?',
    options: [
      {
        id: 'a',
        text: 'Porque las pérdidas no cuentan hasta que se vende.',
      },
      {
        id: 'b',
        text: 'Porque el stop garantiza que ninguna pérdida pase de 1%.',
      },
      {
        id: 'c',
        text: 'Porque unas pocas operaciones ganadoras fueron mucho más grandes que las pérdidas.',
      },
      {
        id: 'd',
        text: 'Porque en una serie con tendencia no hay señales falsas.',
      },
    ],
    answer: 'c',
    explanation:
      'La regla sale en cuanto el precio cierra por debajo del piso del canal, así que las pérdidas quedan chicas, y deja correr la operación mientras la tendencia sigue. Con una ganancia media varias veces mayor que la pérdida media, acertar menos de la mitad de las veces alcanza. En la serie sin tendencia faltan las ganancias grandes y quedan las señales falsas.',
  },
  {
    id: 'meta-de-volatilidad',
    prompt:
      'Una persona ajusta su posición para mantener una volatilidad objetivo de 15% anual, sin plata prestada. El mercado pasa de moverse a un ritmo de 10% anual a uno de 30%. ¿Qué hace la regla?',
    options: [
      {
        id: 'a',
        text: 'Deja la posición igual, porque la meta no cambió.',
      },
      {
        id: 'b',
        text: 'Duplica la posición para recuperar lo perdido.',
      },
      {
        id: 'c',
        text: 'Vende todo y espera a que la volatilidad vuelva a 10%.',
      },
      {
        id: 'd',
        text: 'Baja la posición a la mitad de la cuenta.',
      },
    ],
    answer: 'd',
    explanation:
      'El tamaño es la meta dividida entre la volatilidad medida: 15% entre 30% da 0,5. Con 10% de volatilidad, la regla pediría 150% de la cuenta, pero sin plata prestada se queda en 100%. El ajuste baja el riesgo en los tramos agitados; en 103 estrategias aplicadas en tiempo real, Cederburg y sus coautores no encontraron una mejora sistemática del resultado.',
  },
  {
    id: 'cuando-cae',
    prompt:
      'Según Daniel y Moskowitz, ¿cuándo sufrió sus peores meses la cartera que compra las acciones ganadoras y vende en corto las perdedoras?',
    options: [
      {
        id: 'a',
        text: 'En mercados alcistas tranquilos, cuando todas las acciones suben parecido.',
      },
      {
        id: 'b',
        text: 'Cuando el mercado rebotó después de una caída fuerte, con la volatilidad alta.',
      },
      {
        id: 'c',
        text: 'Cada enero, por las ventas de fin de año.',
      },
      {
        id: 'd',
        text: 'Cuando las tasas de interés subieron.',
      },
    ],
    answer: 'b',
    explanation:
      'En esos rebotes, las perdedoras del año anterior subieron mucho más que las ganadoras, y eran justo las que la cartera tenía vendidas en corto. Agosto de 1932 y marzo y abril de 2009 fueron rebotes así. Escalar la exposición según la volatilidad reciente ayudó a contener esos desplomes.',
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
    note: 'Copia en PDF del artículo, publicada en la página de un curso de Yale. 58 contratos de futuros y a plazo, con datos de 1965 a 2009.',
  },
  HURST_2017_PDF: {
    id: 'hurst-ooi-pedersen-2017-pdf',
    short: 'Hurst et al.',
    title: 'A century of evidence on trend-following investing',
    publisher: 'The Journal of Portfolio Management, 44(1)',
    url: 'https://fairmodel.econ.yale.edu/ec439/hurst.pdf',
    published: '2017',
    accessed: '2026-12-07',
    note: 'Copia en PDF del artículo, publicada en la página de un curso de Yale. Simulación sobre 67 mercados, de 1880 a 2016, hecha por una gestora que vende la estrategia.',
  },
  AQR_CENTURY_2014: {
    id: 'aqr-century-trend-2014',
    short: 'AQR',
    title:
      'A century of evidence on trend-following investing (versión de 2014)',
    publisher: 'AQR Capital Management, copia publicada por Oxford Strat',
    url: 'https://oxfordstrat.com/coasdfASD32/uploads/2016/03/A-Century-of-Evidence-on-Trend-Following-Investing.pdf',
    published: '2014',
    accessed: '2026-12-07',
    note: 'Documento de la gestora, del otoño de 2014. Simulación de enero de 1880 a diciembre de 2013 con costos de transacción estimados y comisiones supuestas de 2% anual más 20% de las ganancias.',
  },
  BARCLAY_CTA_2008: {
    id: 'hedgeweek-barclay-cta-2008',
    short: 'Hedgeweek',
    title: 'Resultado del Barclay CTA Index en 2008',
    publisher: 'Hedgeweek',
    url: 'https://hedgeweek.com/news/barclay-cta-index-gained-139-cent-2008',
    published: '2008',
    accessed: '2026-12-07',
    note: 'Fuente secundaria (una nota de prensa), por eso la cifra se da como aproximada. La nota no tiene fecha: se indica el año al que se refiere el dato. El título es una descripción.',
  },
  FULLFX_2022: {
    id: 'the-full-fx-sg-trend-2022',
    short: 'The FullFX',
    title: 'Resultado del SG Trend Index en 2022',
    publisher: 'The FullFX',
    url: 'https://thefullfx.com/year-end-drop-fails-to-dampen-stellar-2022-for-trend-followers/',
    published: '2023-01',
    accessed: '2026-12-07',
    note: 'Fuente secundaria (prensa especializada), por eso la cifra se da como aproximada. El título es una descripción.',
  },
  SG_TREND_DESCRIPTION: {
    id: 'transtrend-sg-trend-index',
    short: 'Transtrend',
    title: 'Descripción del SG Trend Index',
    publisher: 'Transtrend',
    url: 'https://transtrend.com/en/strategies/dtp/description-indices/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha; se indica el mes de consulta. El título es una descripción. Explica cómo se compone el índice.',
  },
  SG_TREND_2025_H1: {
    id: 'alternatives-watch-sg-trend-2025-s1',
    short: 'Alternatives Watch',
    title:
      'Pérdida del índice de fondos de tendencia de Société Générale en el primer semestre de 2025',
    publisher: 'Alternatives Watch',
    url: 'https://www.alternativeswatch.com/2025/07/01/trend-following-hedge-funds-loss-h1-societe-generale-index/',
    published: '2025-07-01',
    accessed: '2026-12-06',
    note: 'Fuente secundaria (prensa especializada); el título es una descripción. Resultado del índice en 2024, que se da como aproximado, y en lo que iba de 2025 al 26 de junio.',
  },
  SG_TREND_2025: {
    id: 'fulcrum-sg-trend-2025',
    short: 'Fulcrum',
    title: 'Balance de 2025 de una estrategia de tendencia en varios mercados',
    publisher: 'Fulcrum Asset Management',
    url: 'https://fulcrumasset.com/insights/investment-insights/fulcrum-multi-asset-trend-mat-2025/',
    published: '2025',
    accessed: '2026-12-06',
    note: 'Fuente secundaria: lo escribe una gestora de fondos de tendencia, no el proveedor del índice, y la cifra se da como aproximada. El título es una descripción; la fecha indica el año al que se refiere el dato.',
  },
  SG_TREND_2026: {
    id: 'top-traders-unplugged-sg-trend-2026-11',
    short: 'Top Traders Unplugged',
    title:
      'Resumen semanal de los fondos de tendencia al 27 de noviembre de 2026',
    publisher: 'Top Traders Unplugged',
    url: 'https://www.toptradersunplugged.com/trend-following-week-in-review-november-27-2026/',
    published: '2026-11-27',
    accessed: '2026-12-06',
    note: 'Fuente secundaria: resumen semanal que reproduce la estimación provisional de Société Générale para el año en curso. El título es una descripción.',
  },
  MAN_TREND_2025: {
    id: 'man-group-trend-deep-dive-2025',
    short: 'Man Group',
    title: 'A trend following deep dive',
    publisher: 'Man Group',
    url: 'https://www.man.com/insights/deep-dive-trend-following',
    published: '2025-09-03',
    accessed: '2026-12-07',
    note: 'Lo escribe una gestora de fondos de tendencia. Diferencia típica entre el mejor y el peor fondo del SG Trend Index en un año.',
  },
  FRENCH_MOMENTUM: {
    id: 'kenneth-french-factor-momentum',
    short: 'Kenneth French',
    title: 'Descripción del factor de momentum (Mom)',
    publisher: 'Kenneth R. French Data Library, Tuck School of Business',
    url: 'https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/det_mom_factor.html',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Página sin fecha; se indica el mes de consulta. El título es una descripción. Explica cómo se arma el factor cada mes.',
  },
  DANIEL_MOSKOWITZ_2014: {
    id: 'daniel-moskowitz-2014',
    short: 'Daniel y Moskowitz',
    title: 'Momentum crashes',
    publisher:
      'National Bureau of Economic Research, documento de trabajo 20439',
    url: 'https://www.nber.org/system/files/working_papers/w20439/w20439.pdf',
    published: '2014-08',
    accessed: '2026-12-07',
    note: 'Versión de trabajo del artículo publicado en el Journal of Financial Economics en 2016. Acciones de Estados Unidos, de enero de 1927 a marzo de 2013.',
  },
  ASNESS_2013: {
    id: 'asness-moskowitz-pedersen-2013',
    short: 'Asness et al.',
    title: 'Value and momentum everywhere',
    publisher: 'The Journal of Finance (versión de trabajo de junio de 2012)',
    url: 'https://www.johnhcochrane.com/s/Value-and-Momentum-Everywhere.pdf',
    published: '2012-06',
    accessed: '2026-12-07',
    note: 'Versión de trabajo en PDF; el artículo se publicó en 2013. Ocho mercados y clases de activos, con datos hasta julio de 2011.',
  },
  BARROSO_2015: {
    id: 'barroso-santa-clara-2015',
    short: 'Barroso y Santa-Clara',
    title: 'Momentum has its moments',
    publisher: 'Journal of Financial Economics, 116(1), 111–120',
    url: 'https://ideas.repec.org/a/eee/jfinec/v116y2015i1p111-120.html',
    published: '2015',
    accessed: '2026-12-07',
    note: 'Ficha del artículo con su resumen. Las cifras del texto completo no se consultaron.',
  },
  MOREIRA_MUIR_2016: {
    id: 'moreira-muir-2016',
    short: 'Moreira y Muir',
    title: 'Volatility-managed portfolios',
    publisher:
      'National Bureau of Economic Research, documento de trabajo 22208',
    url: 'https://www.nber.org/system/files/working_papers/w22208/w22208.pdf',
    published: '2016',
    accessed: '2026-12-07',
    note: 'Versión de trabajo del artículo publicado en The Journal of Finance en 2017. Mercado de acciones de Estados Unidos de 1926 a 2015.',
  },
  CEDERBURG_2020: {
    id: 'cederburg-odoherty-wang-yan-2020',
    short: 'Cederburg et al.',
    title: 'On the performance of volatility-managed portfolios',
    publisher: 'Journal of Financial Economics, 138(1), 95–117',
    url: 'https://ideas.repec.org/a/eee/jfinec/v138y2020i1p95-117.html',
    published: '2020',
    accessed: '2026-12-07',
    note: 'Ficha del artículo con su resumen. Compara 103 estrategias de acciones con y sin ajuste por volatilidad.',
  },
  HEDGEWEEK_MOMENTUM_2026: {
    id: 'hedgeweek-momentum-2026-07',
    short: 'Hedgeweek',
    title: 'Caída de las estrategias de momentum en julio de 2026',
    publisher: 'Hedgeweek, con datos de Bloomberg',
    url: 'https://hedgeweek.com/news/quant-funds-suffer-steepest-momentum-drawdown-since-2023-amid-factor-rotation',
    published: '2026-07-07',
    accessed: '2026-12-07',
    note: 'Prensa especializada; el título es una descripción. Cita datos de S&P Global y de Goldman Sachs.',
  },
  ISHARES_MTUM_FACT_SHEET: {
    id: 'ishares-mtum-hoja-2026-09',
    short: 'iShares MTUM',
    title: 'iShares MSCI USA Momentum Factor ETF, hoja informativa',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/literature/fact-sheet/mtum-ishares-msci-usa-momentum-factor-etf-fund-fact-sheet-en-us.pdf',
    published: '2026-09-30',
    accessed: '2026-12-07',
    note: 'Rendimientos por año calendario según el valor liquidativo, de 2021 a 2025.',
  },
  ISHARES_MTUM: {
    id: 'ishares-mtum',
    short: 'iShares MTUM',
    title: 'iShares MSCI USA Momentum Factor ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/251614/ishares-msci-usa-momentum-factor-etf',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Gasto anual, activos netos al 4 de diciembre de 2026, fecha de inicio, número de acciones y rendimiento del valor liquidativo en 2026 hasta el 3 de diciembre.',
  },
  PIONLINE_DBMF: {
    id: 'pionline-dbmf-2026-12',
    short: 'P&I, DBMF',
    title: 'iMGP DBi Managed Futures Strategy ETF (DBMF)',
    publisher: 'Pensions & Investments',
    url: 'https://etf.pionline.com/fund/ARCX:DBMF',
    published: '2026-12-01',
    accessed: '2026-12-07',
    note: 'Datos de un proveedor de información, porque la página del emisor no se pudo consultar. Comisión, activos y rendimiento del último mes al 1 de diciembre de 2026.',
  },
  KRANESHARES_KMLM: {
    id: 'kraneshares-kmlm',
    short: 'KraneShares KMLM',
    title: 'KraneShares Mount Lucas Managed Futures Index Strategy ETF (KMLM)',
    publisher: 'KraneShares',
    url: 'https://kraneshares.com/kmlm/',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Composición, comisión, activos al 4 de diciembre de 2026, rendimiento del año al 30 de noviembre y distribución de diciembre de 2025.',
  },
  SIMPLIFY_CTA: {
    id: 'simplify-cta',
    short: 'Simplify CTA',
    title: 'Simplify Managed Futures Strategy ETF (CTA)',
    publisher: 'Simplify Asset Management',
    url: 'https://www.simplify.us/etfs/cta-simplify-managed-futures-strategy-etf',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Comisión y activos al 4 de diciembre de 2026. La página también muestra un encabezado del 30 de setiembre de 2026, así que la fecha de corte del rendimiento del año es algo ambigua.',
  },
  NACION_TIPO_DE_CAMBIO_2026_12: {
    id: 'la-nacion-tipo-de-cambio-2026-12-05',
    short: 'La Nación',
    title: 'Tipo de cambio del dólar cierra a la baja en…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/tipo-de-cambio-del-dolar-cierra-a-la-baja-en/BIL2P6JYRJFLBHKTKFWG7AHAHM/story/',
    published: '2026-12-05',
    accessed: '2026-12-06',
    note: 'Mínimo de Monex del 3 de diciembre de 2026 y precios de ventanilla del 5 de diciembre.',
  },
  IRS_SUCESIONES: {
    id: 'irs-sucesiones-no-residentes',
    short: 'IRS, sucesiones',
    title: 'Some nonresidents with U.S. assets must file estate tax returns',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/individuals/international-taxpayers/some-nonresidents-with-us-assets-must-file-estate-tax-returns',
    published: '2026-11-23',
    accessed: '2026-12-06',
  },
  MORNINGSTAR_GAP: {
    id: 'morningstar-mind-the-gap-2026',
    short: 'Morningstar',
    title: 'Mind the Gap 2026',
    publisher: 'Morningstar',
    url: 'https://www.morningstar.com/content/cs-assets/v3/assets/blt9415ea4cc4157833/blt852a4301adc2f5db/6a7373d51f7b5ae2da78e1e8/US_Mind_the_Gap_2026.pdf',
    published: '2026-08-06',
    accessed: '2026-12-06',
    note: 'Unos 23 mil fondos y ETF de Estados Unidos, diez años al 31 de diciembre de 2025.',
  },
} satisfies Record<string, Source>

export const TERMS = {
  SEGUIR_TENDENCIA: {
    id: 'seguimiento-de-tendencia',
    term: 'Seguimiento de tendencia',
    definition:
      'Familia de estrategias que compra lo que ya sube, o vende lo que ya baja, y mantiene la posición mientras el movimiento siga. En inglés, trend following.',
  },
  MOMENTUM_SERIE: {
    id: 'momentum-de-serie-temporal',
    term: 'Momentum de serie temporal',
    definition:
      'Regla que compara un activo con su propio pasado: lo compra si su rendimiento en un periodo fijo fue positivo y sale, o apuesta a la baja, si fue negativo. En inglés, time-series momentum.',
  },
  MOMENTUM_TRANSVERSAL: {
    id: 'momentum-transversal',
    term: 'Momentum transversal',
    definition:
      'Regla que ordena un grupo de activos por su rendimiento pasado y compra los primeros del orden, aunque todos hayan bajado. Las versiones académicas también venden en corto los últimos. En inglés, cross-sectional momentum.',
  },
  RAZON_DE_SHARPE: {
    id: 'razon-de-sharpe',
    term: 'Razón de Sharpe',
    definition:
      'Rendimiento por encima de la tasa sin riesgo dividido entre la volatilidad de ese rendimiento: cuánto se ganó por cada unidad de vaivén.',
  },
  FUERA_DE_MUESTRA: {
    id: 'fuera-de-muestra',
    term: 'Fuera de muestra',
    definition:
      'Tramo de datos que se aparta desde el principio y no se usa para afinar la regla, solo para probarla al final. En inglés, out-of-sample.',
  },
  CAIDA_MAXIMA: {
    id: 'caida-maxima',
    term: 'Caída máxima',
    definition:
      'Mayor pérdida desde un punto alto hasta el punto más bajo que le siguió. En inglés, maximum drawdown.',
  },
  CANAL: {
    id: 'canal-de-precios',
    term: 'Canal de precios',
    definition:
      'Banda entre el cierre más alto y el más bajo de las últimas sesiones. Una ruptura del canal ocurre cuando el precio cierra fuera de esa banda. Se le conoce también como canal de Donchian.',
  },
  RUPTURA: {
    id: 'ruptura',
    term: 'Ruptura',
    definition:
      'Cierre del precio al otro lado de un soporte, una resistencia o una línea de tendencia. En inglés, breakout.',
  },
  SENAL_FALSA: {
    id: 'senal-falsa',
    term: 'Señal falsa',
    definition:
      'Señal que el precio desmiente poco después, de modo que la operación se cierra con pérdida. En inglés, whipsaw.',
  },
  STOP_LOSS: {
    id: 'stop-loss',
    term: 'Stop (stop loss)',
    definition:
      'Orden que cierra la posición cuando el precio llega a un nivel fijado de antemano. No garantiza el precio de ejecución.',
  },
  MEDIA_MOVIL: {
    id: 'media-movil',
    term: 'Media móvil',
    definition:
      'Promedio de los últimos cierres, recalculado en cada sesión. La simple pesa todos los cierres por igual y en las plataformas aparece como SMA, por simple moving average.',
  },
  VOLATILIDAD: {
    id: 'volatilidad',
    term: 'Volatilidad',
    definition:
      'Medida de cuánto varían los rendimientos de un activo. Se expresa como desviación estándar anualizada.',
  },
  VOLATILIDAD_OBJETIVO: {
    id: 'volatilidad-objetivo',
    term: 'Volatilidad objetivo',
    definition:
      'Regla que ajusta el tamaño de una posición para mantener su volatilidad cerca de una meta: la achica cuando el mercado se agita y la agranda cuando se calma. En inglés, volatility targeting.',
  },
  APALANCAMIENTO: {
    id: 'apalancamiento',
    term: 'Apalancamiento',
    definition:
      'Uso de plata prestada por la plataforma para controlar una posición mayor que el capital propio. Con 10 a 1, las ganancias y las pérdidas se multiplican por diez.',
  },
  ASIMETRIA_NEGATIVA: {
    id: 'asimetria-negativa',
    term: 'Asimetría negativa',
    definition:
      'Forma de una serie de resultados con muchas ganancias moderadas y unas pocas pérdidas muy grandes. En inglés, negative skew.',
  },
  CORRELACION: {
    id: 'correlacion',
    term: 'Correlación',
    definition:
      'Medida de qué tan parecido se mueven dos activos, de −1 (opuestos) a 1 (idénticos).',
  },
  VALOR_LIQUIDATIVO: {
    id: 'valor-liquidativo',
    term: 'Valor liquidativo (NAV)',
    definition:
      'Valor de todos los títulos de un fondo, menos sus deudas, dividido entre el número de participaciones. En inglés, net asset value. En los fondos locales se le llama valor de la participación.',
  },
  FUTUROS_ADMINISTRADOS: {
    id: 'futuros-administrados',
    term: 'Futuros administrados',
    definition:
      'Fondos que compran y venden contratos de futuros de índices, bonos, divisas o materias primas según reglas o modelos, a menudo de seguimiento de tendencia. En inglés, managed futures.',
  },
  CONTRATO_DE_FUTUROS: {
    id: 'contrato-de-futuros',
    term: 'Contrato de futuros',
    definition:
      'Acuerdo negociado en bolsa para comprar o vender un activo en una fecha futura a un precio fijado hoy. Se opera depositando solo una garantía, no el valor completo.',
  },
  ETF: {
    id: 'etf',
    term: 'ETF',
    definition:
      'Fondo cotizado en bolsa (exchange-traded fund): un fondo de inversión cuyas participaciones se compran y se venden en una bolsa como si fueran acciones.',
  },
  GASTOS_CORRIENTES: {
    id: 'gastos-corrientes',
    term: 'Gastos corrientes (TER)',
    definition:
      'Porcentaje del patrimonio que un fondo cobra cada año por administrarlo. En Estados Unidos se llama expense ratio. Se descuenta del valor del fondo día a día.',
  },
  DIFERENCIAL: {
    id: 'diferencial-de-compra-y-venta',
    term: 'Diferencial de compra y venta',
    definition:
      'Distancia entre el mejor precio al que alguien ofrece vender y el mejor al que alguien ofrece comprar. En inglés, bid-ask spread.',
  },
  DOMICILIO: {
    id: 'domicilio-del-fondo',
    term: 'Domicilio del fondo',
    definition:
      'País donde está constituido un fondo. Define qué regulación lo cubre y qué impuestos se retienen entre los valores de la cartera y el inversionista.',
  },
  IMPUESTO_SUCESORIO: {
    id: 'impuesto-sucesorio',
    term: 'Impuesto sucesorio',
    definition:
      'Impuesto sobre los bienes de una persona fallecida. El de Estados Unidos alcanza a extranjeros no residentes por los bienes situados en ese país, como acciones de empresas estadounidenses.',
  },
  BRECHA_COMPORTAMIENTO: {
    id: 'brecha-de-comportamiento',
    term: 'Brecha de comportamiento',
    definition:
      'Diferencia entre el rendimiento de un fondo y lo que ganan en promedio quienes invierten en él, por el momento en que meten y sacan plata.',
  },
} satisfies Record<string, GlossaryTerm>
