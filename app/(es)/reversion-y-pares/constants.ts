import type {
  CarryFieldId,
  Claim,
  CostaRicaRates,
  ExchangeLevels,
  FactorFund,
  MarkerKeyItem,
  PairsFieldId,
  PairsModel,
  PairsRegime,
  PatienceFieldId,
  ReversionFieldId,
  ReversionModel,
  ReversionRegime,
  VerdictOption,
} from '@/app/(es)/reversion-y-pares/types'
import type { ChartDatum, ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type { CompareColumn, LessonSectionLink } from '@/lib/course/types'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'reversion-y-pares'

export const SECTIONS: LessonSectionLink[] = [
  {
    id: 'reversion',
    title: 'El rebote de corto plazo le paga a quien da liquidez',
  },
  { id: 'pares', title: 'Un par rinde mientras la relación aguante' },
  {
    id: 'carry',
    title: 'El carry cobra la diferencia de tasas y carga el riesgo de cambio',
  },
  { id: 'primas', title: 'Las primas existen, pero se cobran en décadas' },
  {
    id: 'zoologico',
    title: 'De cientos de anomalías publicadas, muchas no resisten otra prueba',
  },
  { id: 'repaso', title: 'Repaso' },
]

/* ── reversion lab ── */

export const REVERSION_MODEL: ReversionModel = {
  seed: 21,
  sessions: 240,
  breakAt: 140,
  window: 20,
  pull: 0.3,
  noise: 0.005,
  drift: -0.002,
  start: 100,
}

export const REVERSION_FIELDS: SliderDefinition<ReversionFieldId>[] = [
  {
    id: 'entry',
    label: 'Entrada, en desviaciones estándar',
    min: 1,
    max: 3,
    step: 0.1,
    initial: 2,
    format: 'decimal',
  },
  {
    id: 'exit',
    label: 'Salida, en desviaciones estándar',
    min: 0,
    max: 1,
    step: 0.1,
    initial: 0.5,
    format: 'decimal',
  },
  {
    id: 'cost',
    label: 'Costo por operación completa (supuesto)',
    min: 0,
    max: 0.01,
    step: 0.0005,
    initial: 0.002,
    format: 'percent-fine',
  },
]

export const REVERSION_REGIMES: ChoiceOption<ReversionRegime>[] = [
  { value: 'resorte', label: 'Vuelve a su media' },
  { value: 'tendencia', label: 'Se vuelve tendencia' },
]

export const REVERSION_MARKER_KEY: MarkerKeyItem[] = [
  {
    id: 'abre',
    label: 'Azul: abre (hacia arriba compra, hacia abajo vende en corto)',
    swatch: 'bg-signal',
  },
  { id: 'gano', label: 'Verde: cierra con ganancia', swatch: 'bg-bull' },
  { id: 'perdio', label: 'Rojo: cierra con pérdida', swatch: 'bg-bear' },
  {
    id: 'cambio',
    label: 'Gris: la serie cambia de comportamiento',
    swatch: 'bg-muted-foreground',
  },
]

/** Lo-MacKinlay contrarian rule, average daily return before costs (Khandani and Lo). */
export const CONTRARIAN_RETURNS: ChartDatum[] = [
  { anio: '1995', rendimiento: 0.0138 },
  { anio: '2000', rendimiento: 0.0044 },
  { anio: '2007', rendimiento: 0.0013 },
]

export const CONTRARIAN_SERIES: ChartSeries[] = [
  {
    key: 'rendimiento',
    label: 'Rendimiento diario promedio, antes de costos',
    color: 'signal',
  },
]

/* ── pairs simulator ── */

export const PAIRS_MODEL: PairsModel = {
  seed: 21,
  sessions: 240,
  formation: 60,
  breakAt: 150,
  market: 0.012,
  gapNoise: 0.006,
  pull: 0.15,
  drift: 0.0025,
  start: 100,
  cost: 0.002,
}

export const PAIRS_FIELDS: SliderDefinition<PairsFieldId>[] = [
  {
    id: 'entry',
    label: 'Entrada, en desviaciones estándar',
    min: 1,
    max: 3,
    step: 0.1,
    initial: 2,
    format: 'decimal',
  },
  {
    id: 'exit',
    label: 'Salida, en desviaciones estándar',
    min: 0,
    max: 1.5,
    step: 0.1,
    initial: 0.5,
    format: 'decimal',
  },
]

export const PAIRS_REGIMES: ChoiceOption<PairsRegime>[] = [
  { value: 'estable', label: 'La relación aguanta' },
  { value: 'rota', label: 'Se rompe' },
]

export const PAIRS_MARKER_KEY: MarkerKeyItem[] = [
  {
    id: 'abre',
    label:
      'Azul: abre (hacia arriba compra A y vende B en corto; hacia abajo, al revés)',
    swatch: 'bg-signal',
  },
  { id: 'gano', label: 'Verde: cierra con ganancia', swatch: 'bg-bull' },
  { id: 'perdio', label: 'Rojo: cierra con pérdida', swatch: 'bg-bear' },
  {
    id: 'marcas',
    label: 'Gris: empieza a operar o se rompe la relación',
    swatch: 'bg-muted-foreground',
  },
]

/** Rad, Low and Faff (2016), mean monthly excess return by method (abstract, approximate). */
export const PAIRS_METHODS: ChartDatum[] = [
  { metodo: 'Distancia', antes: 0.0091, despues: 0.0038 },
  { metodo: 'Cointegración', antes: 0.0085, despues: 0.0033 },
  { metodo: 'Cópula', antes: 0.0043, despues: 0.0005 },
]

export const PAIRS_METHOD_SERIES: ChartSeries[] = [
  { key: 'antes', label: 'Antes de costos', color: 'muted' },
  { key: 'despues', label: 'Después de costos', color: 'signal' },
]

/* ── carry ── */

/** BCCR, Federal Reserve and Ley 9635 figures (see SOURCES). Rates as fractions. */
export const COSTA_RICA_RATES: CostaRicaRates = {
  month: '2026-09',
  colonesDeposit: 0.057,
  dollarsDeposit: 0.047,
  colonesLoan: 0.1067,
  dollarsLoan: 0.0713,
  withholding: 0.15,
  tpm: 0.0275,
  tpmSince: '2026-11-27',
  fedLow: 0.0375,
  fedHigh: 0.04,
  fedSince: '2026-09-17',
  premiumLatest: 0.02,
  premiumLatestMonth: '2026-09',
  premiumEarly: -3.23,
  premiumEarlyMonth: '2025-03',
}

/** Monex weighted averages and bank counter prices (La Nación, El Financiero). */
export const EXCHANGE_LEVELS: ExchangeLevels = {
  end2021: 642.34,
  peak: 696.76,
  peakDate: '2022-06-21',
  low: 442.47,
  lowDate: '2026-12-03',
  high2026: 499.39,
  low2026: 444.45,
  range2026To: '2026-11-19',
  low2023To2025: 488.06,
  counterBuy: 435.5,
  counterSell: 448,
  counterDate: '2026-12-05',
}

export const CARRY_FIELDS: SliderDefinition<CarryFieldId>[] = [
  {
    id: 'amount',
    label: 'Monto que ahorra',
    min: 1_000_000,
    max: 20_000_000,
    step: 500_000,
    initial: 5_000_000,
    format: 'colones',
  },
  {
    id: 'colones',
    label: 'Tasa bruta en colones, a un año',
    min: 0.03,
    max: 0.09,
    step: 0.001,
    initial: COSTA_RICA_RATES.colonesDeposit,
    format: 'percent',
  },
  {
    id: 'dollars',
    label: 'Tasa bruta en dólares, a un año',
    min: 0.02,
    max: 0.07,
    step: 0.001,
    initial: COSTA_RICA_RATES.dollarsDeposit,
    format: 'percent',
  },
  {
    id: 'withholding',
    label: 'Retención sobre los intereses',
    min: 0,
    max: 0.25,
    step: 0.01,
    initial: COSTA_RICA_RATES.withholding,
    format: 'percent',
  },
  {
    id: 'exchange',
    label: 'Variación del dólar en el año (supuesto)',
    min: -0.15,
    max: 0.15,
    step: 0.005,
    initial: 0,
    format: 'signed-percent',
  },
]

/** The exchange-rate moves the carry chart draws, as fractions. */
export const CARRY_CHART_RANGE = { from: -0.15, to: 0.15, step: 0.01 }

export const CARRY_SERIES: ChartSeries[] = [
  { key: 'colones', label: 'Ahorro en colones', color: 'signal' },
  {
    key: 'dolares',
    label: 'Ahorro en dólares, pasado a colones',
    color: 'alt',
  },
]

/* ── premiums ── */

export const PATIENCE_FIELDS: SliderDefinition<PatienceFieldId>[] = [
  {
    id: 'premium',
    label: 'Prima anual (supuesto)',
    min: 0,
    max: 0.06,
    step: 0.005,
    initial: 0.03,
    format: 'percent',
  },
  {
    id: 'volatility',
    label: 'Volatilidad anual de la prima (supuesto)',
    min: 0.02,
    max: 0.2,
    step: 0.01,
    initial: 0.1,
    format: 'percent',
  },
]

export const PATIENCE_YEARS = 20

/** Horizons shown in the stat row, in years. */
export const PATIENCE_MARKS = [1, 5, 10, 20]

export const PATIENCE_SERIES: ChartSeries[] = [
  {
    key: 'probabilidad',
    label: 'Probabilidad de que la prima acumulada siga negativa',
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
    factor: 'Calidad',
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
    factor: 'Volatilidad mínima',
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
    factor: 'Valor',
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
    factor: 'Valor en acciones pequeñas',
    expense: 0.0025,
    assets: null,
    inception: null,
    holdings: null,
    yearReturn: 0.1796,
    returnDate: '2026-11-30',
  },
]

export const FACTOR_FUND_COLUMNS: CompareColumn[] = [
  { id: 'mtum', label: 'MTUM' },
  { id: 'qual', label: 'QUAL' },
  { id: 'usmv', label: 'USMV' },
  { id: 'vlue', label: 'VLUE' },
  { id: 'avuv', label: 'AVUV' },
]

/** What a cell says when the issuer page did not show the figure. */
export const NOT_SHOWN = 'La página no lo mostró'

/* ── claim drill ── */

export const VERDICT_OPTIONS: VerdictOption[] = [
  { id: 'solida', name: 'Evidencia sólida' },
  { id: 'dudosa', name: 'Dudosa' },
  { id: 'ruido', name: 'Ruido' },
]

export const CLAIMS: Claim[] = [
  {
    id: 'valor',
    text: 'Las acciones baratas frente a su valor en libros rindieron más que las caras durante décadas, en muchos países, y la diferencia sobrevivió a los costos de un gestor institucional.',
    verdict: 'solida',
    reason:
      'Cumple lo que esta lección le pide a una prima: décadas de datos, réplicas en otros países y estudios de costos. Sólida no quiere decir constante: el valor pasó por una racha mala de 2007 a 2020.',
  },
  {
    id: 'fechas',
    text: 'Después de probar 8 000 combinaciones de fechas, un canal de inversiones encontró que comprar el tercer martes de cada mes y vender el jueves siguiente rindió 14% al año desde 1990.',
    verdict: 'ruido',
    reason:
      'Entre miles de reglas probadas, alguna sale ganadora por azar. Sin un ajuste por todas las combinaciones que se intentaron, ese 14% no distingue una regla buena de una afortunada.',
  },
  {
    id: 'factor-nuevo',
    text: 'Un factor publicado este año tiene un estadístico t de 2,2 en una sola muestra de acciones de Estados Unidos.',
    verdict: 'dudosa',
    reason:
      'Pasa la vara tradicional de 2, pero no la de 3 que proponen Harvey, Liu y Zhu después de cientos de factores probados. Falta verlo en otros países y en los años posteriores a su publicación.',
  },
  {
    id: 'rentabilidad',
    text: 'Las empresas con más ganancia bruta por cada dólar de activos rindieron más que las menos rentables, aunque solían ser más caras y más grandes.',
    verdict: 'solida',
    reason:
      'La rentabilidad bruta predijo los rendimientos casi tan bien como la razón entre valor en libros y precio y, sumada al valor, mejoró bastante esas estrategias, sobre todo entre las acciones grandes y líquidas. La calidad, que incluye la rentabilidad, apareció también en muchos países fuera de Estados Unidos.',
  },
  {
    id: 'reversion-diaria',
    text: 'Un backtest de reversión diaria en acciones pequeñas ganó 80% al año entre 2015 y 2025. No incluye comisiones ni el diferencial de compra y venta.',
    verdict: 'ruido',
    reason:
      'En acciones pequeñas, buena parte de ese rebote es el salto entre el precio de compra y el de venta, que el backtest regala. La reversión de corto plazo no sobrevivió a los costos ni siquiera para un gestor institucional.',
  },
  {
    id: 'feriados',
    text: 'Entre 1963 y 1982, el día antes de un feriado la bolsa de Estados Unidos rindió varias veces lo de un día normal.',
    verdict: 'dudosa',
    reason:
      'El dato existe para ese periodo, pero en la prueba de Sullivan, Timmermann y White los efectos calendario perdieron significancia al contar todas las reglas de fechas que se pudieron probar, y varios parecen haberse debilitado después de publicarse.',
  },
  {
    id: 'momentum',
    text: 'Las acciones que más subieron en los últimos 12 meses siguieron ganándole al resto en datos de casi un siglo, en muchos mercados, y el efecto sobrevivió a costos institucionales.',
    verdict: 'solida',
    reason:
      'Es el momentum de la lección anterior: datos largos, réplicas internacionales y estudios de costos. Sólida no quiere decir segura: el momentum ha tenido caídas bruscas cuando rebotan las acciones castigadas.',
  },
  {
    id: 'domingos',
    text: 'Bitcoin subió el domingo en 7 de las últimas 10 semanas, así que lo mejor es comprar los sábados.',
    verdict: 'ruido',
    reason:
      'Diez semanas no alcanzan para separar un patrón del azar: con una moneda al aire, 7 o más caras en 10 tiros salen más o menos una vez de cada seis.',
  },
  {
    id: 'tamano',
    text: 'Las acciones pequeñas rinden más que las grandes, y punto.',
    verdict: 'dudosa',
    reason:
      'Por sí solo, el efecto tamaño recibió críticas por un historial débil, y según Schwert parece haberse debilitado después de publicarse. Se volvió más estable cuando Asness y sus coautores controlaron por calidad, es decir, cuando separaron las empresas pequeñas buenas de las malas.',
  },
]

/* ── sources ── */

export const SOURCES = {
  KHANDANI_LO_2007: {
    id: 'khandani-lo-2007',
    short: 'Khandani y Lo',
    title: 'What happened to the quants in August 2007?',
    publisher: 'MIT, documento de trabajo',
    url: 'https://web.mit.edu/Alo/www/Papers/august07.pdf',
    published: '2007-09-20',
    accessed: '2026-12-07',
    note: 'Regla contraria de Lo y MacKinlay en acciones de Estados Unidos: rendimiento diario promedio en 1995, 2000 y 2007, y resultados del 7 al 10 de agosto de 2007, con y sin apalancamiento. Antes de costos. En el apalancamiento de 8 a 1, los autores suman lo comprado y lo vendido en corto, así que los resultados se multiplican por cuatro.',
  },
  KHANDANI_LO_2008: {
    id: 'khandani-lo-2008',
    short: 'Khandani y Lo',
    title:
      'What happened to the quants in August 2007? Evidence from factors and transactions data',
    publisher:
      'NBER, documento de trabajo 14465; Journal of Financial Markets, 14(1), 2011',
    url: 'https://www.nber.org/papers/w14465',
    published: '2008-11',
    accessed: '2026-12-07',
    note: 'Se leyó el resumen.',
  },
  LEHMANN_1990: {
    id: 'lehmann-1990',
    short: 'Lehmann',
    title: 'Fads, martingales, and market efficiency',
    publisher: 'The Quarterly Journal of Economics, 105(1), 1–28',
    url: 'https://ideas.repec.org/a/oup/qjecon/v105y1990i1p1-28..html',
    published: '1990',
    accessed: '2026-12-07',
    note: 'Reversiones semanales en acciones de Estados Unidos. Se leyó el resumen, no las tablas.',
  },
  LO_MACKINLAY_1990: {
    id: 'lo-mackinlay-1990',
    short: 'Lo y MacKinlay',
    title: 'When are contrarian profits due to stock market overreaction?',
    publisher: 'The Review of Financial Studies, 3(2), 175–205',
    url: 'https://nber.org/papers/w2977',
    published: '1990',
    accessed: '2026-12-07',
    note: 'Se leyó el resumen, en la página del documento de trabajo 2977 del NBER.',
  },
  NAGEL_2012: {
    id: 'nagel-2012',
    short: 'Nagel',
    title: 'Evaporating liquidity',
    publisher:
      'NBER, documento de trabajo 17653; The Review of Financial Studies, 25(7), 2012',
    url: 'https://www.nber.org/papers/w17653',
    published: '2011-12',
    accessed: '2026-12-07',
  },
  FRAZZINI_ISRAEL_MOSKOWITZ_2012: {
    id: 'frazzini-israel-moskowitz-2012',
    short: 'Frazzini et al.',
    title: 'Trading costs of asset pricing anomalies',
    publisher: 'AQR Capital Management, documento de trabajo',
    url: 'https://www.aqr.com/Insights/Research/Working-Paper/Trading-Costs-of-Asset-Pricing-Anomalies',
    published: '2012-12-05',
    accessed: '2026-12-07',
    note: 'Costos reales de operación de un gestor institucional aplicados al tamaño, el valor, el momentum y la reversión de corto plazo.',
  },
  CHONG_NG_LIEW_2014: {
    id: 'chong-ng-liew-2014',
    short: 'Chong et al.',
    title: 'Revisiting the performance of MACD and RSI oscillators',
    publisher: 'Journal of Risk and Financial Management, 7(1)',
    url: 'https://www.mdpi.com/1911-8074/7/1/1',
    published: '2014',
    accessed: '2026-12-07',
    note: 'Se leyó el artículo: precios de cierre diarios de enero de 1976 a diciembre de 2002 en cinco índices (Milan Comit General, S&P/TSX Composite, DAX 30, Dow Jones Industrials y Nikkei 225). Solo las reglas MACD(12,26,0) y RSI(21,50), que compra cuando el RSI cruza 50 hacia arriba, dieron ganancias anormales significativas de forma consistente, en Milán y Toronto.',
  },
  GATEV_2006: {
    id: 'gatev-goetzmann-rouwenhorst-2006',
    short: 'Gatev et al.',
    title: 'Pairs trading: performance of a relative-value arbitrage rule',
    publisher: 'The Review of Financial Studies, 19(3), 797–827',
    url: 'https://ideas.repec.org/a/oup/rfinst/v19y2006i3p797-827.html',
    published: '2006',
    accessed: '2026-12-07',
    note: 'Se leyó el resumen. Datos diarios de acciones de Estados Unidos, 1962–2002. Rendimientos en exceso de carteras que se financian solas, antes de costos. Cifra aproximada.',
  },
  DO_FAFF_2010: {
    id: 'do-faff-2010',
    short: 'Do y Faff',
    title: 'Does simple pairs trading still work?',
    publisher: 'Financial Analysts Journal, 66(4), 83–95',
    url: 'https://econpapers.repec.org/RePEc:taf:ufajxx:v:66:y:2010:i:4:p:83-95',
    published: '2010',
    accessed: '2026-12-07',
    note: 'Fuente secundaria para este curso: se leyeron fragmentos del resumen, no el artículo. Cifras aproximadas.',
  },
  DO_FAFF_2012: {
    id: 'do-faff-2012',
    short: 'Do y Faff',
    title: 'Are pairs trading profits robust to trading costs?',
    publisher: 'Journal of Financial Research, 35(2), 261–287',
    url: 'https://strathprints.strath.ac.uk/41722/',
    published: '2012',
    accessed: '2026-12-07',
    note: 'Fuente secundaria para este curso: resumen del repositorio de la Universidad de Strathclyde leído a través de un buscador. Cifras aproximadas.',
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
    note: 'Fuente secundaria para este curso: resumen leído a través de un buscador. Acciones de Estados Unidos, 1962–2014. Cifras aproximadas.',
  },
  FED_HISTORY_LTCM: {
    id: 'federal-reserve-history-ltcm',
    short: 'Federal Reserve History',
    title: 'Near failure of Long-Term Capital Management',
    publisher: 'Federal Reserve History (Fleming y Liu)',
    url: 'https://www.federalreservehistory.org/essays/ltcm-near-failure',
    published: '2013-11-22',
    accessed: '2026-12-07',
  },
  KOIJEN_2013: {
    id: 'koijen-moskowitz-pedersen-vrugt-2013',
    short: 'Koijen et al.',
    title: 'Carry',
    publisher:
      'NBER, documento de trabajo 19325; Journal of Financial Economics',
    url: 'https://www.nber.org/system/files/working_papers/w19325/w19325.pdf',
    published: '2013-08',
    accessed: '2026-12-07',
    note: 'Razones de Sharpe de las estrategias de carry por clase de activo y combinadas, con datos hasta setiembre de 2012, y las tres peores caídas del carry global. Los autores advierten que el carry enfrenta costos de transacción más altos que la estrategia pasiva.',
  },
  BRUNNERMEIER_2008: {
    id: 'brunnermeier-nagel-pedersen-2008',
    short: 'Brunnermeier et al.',
    title: 'Carry trades and currency crashes',
    publisher:
      'NBER, documento de trabajo 14473; NBER Macroeconomics Annual 2008',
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
    note: 'Estimación intermedia y aproximada de las posiciones de carry financiadas en yenes antes del episodio.',
  },
  REUTERS_NIKKEI_2024: {
    id: 'reuters-nikkei-2024-08-05',
    short: 'Reuters',
    title: 'Caída del Nikkei 225 del 5 de agosto de 2024',
    publisher: 'Reuters, en el Philippine Daily Inquirer',
    url: 'https://business.inquirer.net/?p=473120',
    published: '2024-08-05',
    accessed: '2026-12-07',
    note: 'Fuente secundaria: nota de agencia republicada. Las cifras del texto son aproximadas.',
  },
  SEC_DBV_2023: {
    id: 'sec-invesco-dbv-2023',
    short: 'SEC',
    title:
      'Invesco DB G10 Currency Harvest Fund: suplemento de prospecto 424B3',
    publisher: 'U.S. Securities and Exchange Commission',
    url: 'https://sec.gov/Archives/edgar/data/1354730/000119312523013247/d407214d424b3.htm',
    published: '2023-01',
    accessed: '2026-12-07',
    note: 'Fuente secundaria para este curso: la liquidación del fondo se tomó de un resumen del suplemento.',
  },
  BCCR_TPM_2026_11: {
    id: 'bccr-tpm-2026-11',
    short: 'BCCR, política monetaria',
    title:
      'Por unanimidad, la Junta Directiva del BCCR acordó reducir la Tasa de Política Monetaria en 25 puntos base para ubicarla en 2,75% anual',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/cr/es/noticias/comunicados-de-prensa/por-unanimidad-la-junta-directiva-del-bccr-acordo-reducir-la-tasa-de-politica-monetaria-en-25-puntos-base-para-ubicarla-en-2,75-porciento-anual.html',
    published: '2026-11-26',
    accessed: '2026-12-06',
    note: 'Meta de inflación de 3%.',
  },
  FED_OPEN_MARKET: {
    id: 'fed-operaciones-mercado-abierto',
    short: 'Reserva Federal',
    title: 'Open Market Operations: cambios del rango de fondos federales',
    publisher: 'Board of Governors of the Federal Reserve System',
    url: 'https://www.federalreserve.gov/monetarypolicy/openmarket.htm',
    published: '2026-09-17',
    accessed: '2026-12-06',
    note: 'Las fechas son las de entrada en vigencia, el día siguiente a cada decisión.',
  },
  BCCR_IMCE_2026_10: {
    id: 'bccr-imce-2026-10',
    short: 'BCCR, coyuntura',
    title: 'Informe mensual de coyuntura económica para octubre del 2026',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/content/dam/bccr/publicaciones/politica-monetaria-e-inflacion/informe-mensual-de-coyuntura-economica/informe-mensual-de-coyuntura-economica-para-octubre-del-2026.pdf',
    published: '2026-10',
    accessed: '2026-12-06',
    note: 'Riqueza financiera del sector privado (páginas 30 y 34), negociación en la Bolsa Nacional de Valores (páginas 38 y 43), Tasa Básica Pasiva y tasas activas y pasivas negociadas a setiembre de 2026 (páginas 45 y 47), premio por ahorrar en colones (página 48), y tasas de Tesoro Directo y TUDES (página 53).',
  },
  LEY_9635: {
    id: 'ley-9635',
    short: 'Ley 9635',
    title:
      'Ley de Fortalecimiento de las Finanzas Públicas, Alcance 202 a La Gaceta',
    publisher: 'Imprenta Nacional',
    url: 'https://www.imprentanacional.go.cr/pub/2018/12/04/ALCA202_04_12_2018.pdf',
    published: '2018-12-04',
    accessed: '2026-12-06',
    note: 'Texto original del capítulo XI de la Ley del Impuesto sobre la Renta. No se revisaron reformas posteriores a esos artículos, salvo la Ley 10381.',
  },
  BAC_CDP: {
    id: 'bac-cdp',
    short: 'BAC',
    title: 'Certificado de depósito a plazo',
    publisher: 'BAC Credomatic',
    url: 'https://www.baccredomatic.com/es-cr/personas/landing/certificado-de-deposito-plazo',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Plazos, pago de intereses y cancelación anticipada.',
  },
  EF_TIPO_DE_CAMBIO_2022: {
    id: 'el-financiero-tipo-de-cambio-2022',
    short: 'El Financiero',
    title: 'Tipo de cambio cayó 7,01% en 2022…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/tipo-de-cambio-cayo-701-en-2022-la-magnitud-de/JF2LDGIEUZE5NOJGCKZRIC7FQI/story/',
    published: '2023-01-03',
    accessed: '2026-12-06',
    note: 'Promedio ponderado de Monex: cierre de 2021, máximo del 21 de junio de 2022 y cierre de 2022. Prensa: las series del BCCR no se pudieron leer.',
  },
  DELFINO_TIPO_DE_CAMBIO_2018: {
    id: 'delfino-tipo-de-cambio-2018',
    short: 'Delfino.cr',
    title:
      'Colón se depreció casi 7% durante el 2018, tendencia podría continuar durante 2019',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2018/12/colon-se-deprecio-casi-7-durante-el-2018-tendencia-podria-continuar-durante-2019/',
    published: '2018-12-31',
    accessed: '2026-12-06',
  },
  NACION_TIPO_DE_CAMBIO_2026_11: {
    id: 'la-nacion-tipo-de-cambio-2026-11-20',
    short: 'La Nación',
    title: 'Del récord de casi 700 a caer bajo los 450…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/del-record-de-casi-700-a-caer-bajo-los-450-las/PCKNNW2XUVC3NB7N75YAK7F2G4/story/',
    published: '2026-11-20',
    accessed: '2026-12-07',
    note: 'Promedio ponderado de Monex: rangos de 2023 a 2025 y de 2026 hasta el 19 de noviembre. Prensa: las series del BCCR no se pudieron leer.',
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
  FAMA_FRENCH_1992: {
    id: 'fama-french-1992',
    short: 'Fama y French',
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
    note: 'Fuente secundaria para este curso: resumen leído a través de un buscador. Cifras aproximadas.',
  },
  FTSE_RUSSELL_2022: {
    id: 'ftse-russell-spotlight-2022-q4',
    short: 'FTSE Russell',
    title: 'US quarterly spotlight, Q4 2022',
    publisher: 'FTSE Russell (LSEG)',
    url: 'https://www.lseg.com/content/dam/ftse-russell/en_us/documents/research/us_russell_quarterly_spotlight_q4_2022_final_1.pdf',
    published: '2022',
    accessed: '2026-12-07',
    note: 'Fuente secundaria para este curso: los rendimientos de 2022 se tomaron de un resumen. Cifras aproximadas.',
  },
  NOVY_MARX_2010: {
    id: 'novy-marx-2010',
    short: 'Novy-Marx',
    title: 'The other side of value: the gross profitability premium',
    publisher:
      'NBER, documento de trabajo 15940; Journal of Financial Economics, 108(1), 2013',
    url: 'https://www.nber.org/papers/w15940',
    published: '2010-04',
    accessed: '2026-12-07',
  },
  QMJ_2018: {
    id: 'asness-frazzini-pedersen-2018',
    short: 'Asness et al., calidad',
    title: 'Quality minus junk',
    publisher: 'Review of Accounting Studies, 24(1), 34–112',
    url: 'https://link.springer.com/10.1007/s11142-018-9470-2',
    published: '2018-11-05',
    accessed: '2026-12-07',
    note: 'El número de países se tomó de una fuente secundaria.',
  },
  BAB_2010: {
    id: 'frazzini-pedersen-2010',
    short: 'Frazzini y Pedersen',
    title: 'Betting against beta',
    publisher: 'NBER, documento de trabajo 16601',
    url: 'https://www.nber.org/papers/w16601',
    published: '2010-12',
    accessed: '2026-12-07',
    note: 'Se leyó el resumen.',
  },
  NOVY_MARX_VELIKOV_2022: {
    id: 'novy-marx-velikov-2022',
    short: 'Novy-Marx y Velikov',
    title: 'Betting against betting against beta',
    publisher: 'Journal of Financial Economics, 143(1), 80–106',
    url: 'https://ideas.repec.org/a/eee/jfinec/v143y2022i1p80-106.html',
    published: '2022',
    accessed: '2026-12-07',
    note: 'Fuente secundaria para este curso: resumen leído a través de un buscador.',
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
    note: 'Fuente secundaria para este curso: resumen leído a través de un buscador. Cifras aproximadas, sin costos.',
  },
  ASNESS_SIZE_2018: {
    id: 'asness-et-al-2018-tamano',
    short: 'Asness et al., tamaño',
    title: 'Size matters, if you control your junk',
    publisher: 'Journal of Financial Economics, 129(3), 479–509',
    url: 'https://econpapers.repec.org/RePEc:eee:jfinec:v:129:y:2018:i:3:p:479-509',
    published: '2018',
    accessed: '2026-12-07',
    note: 'Fuente secundaria para este curso: resumen leído a través de un buscador. Cifras aproximadas.',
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
  ISHARES_QUAL: {
    id: 'ishares-qual',
    short: 'iShares QUAL',
    title: 'iShares MSCI USA Quality Factor ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/256101/ishares-msci-usa-quality-factor-etf',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Gasto anual, activos netos al 4 de diciembre de 2026, fecha de inicio, número de acciones y rendimiento del valor liquidativo en 2026 hasta el 3 de diciembre.',
  },
  ISHARES_USMV: {
    id: 'ishares-usmv',
    short: 'iShares USMV',
    title: 'iShares MSCI USA Min Vol Factor ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239695/ishares-msci-usa-minimum-volatility-etf',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Gasto anual, activos netos al 4 de diciembre de 2026, fecha de inicio, número de acciones y rendimiento del valor liquidativo en 2026 hasta el 3 de diciembre.',
  },
  ISHARES_VLUE: {
    id: 'ishares-vlue',
    short: 'iShares VLUE',
    title: 'iShares MSCI USA Value Factor ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/251616/ishares-msci-usa-value-factor-etf',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Gasto anual, activos netos al 4 de diciembre de 2026, fecha de inicio, número de acciones y rendimiento del valor liquidativo en 2026 hasta el 3 de diciembre.',
  },
  AVANTIS_AVUV: {
    id: 'avantis-avuv',
    short: 'Avantis AVUV',
    title: 'Avantis U.S. Small Cap Value ETF',
    publisher: 'Avantis Investors',
    url: 'https://www.avantisinvestors.com/avantis-investments/avantis-us-small-cap-value-etf/',
    published: '2026-11-30',
    accessed: '2026-12-07',
    note: 'Gasto anual al 1 de enero de 2026 y rendimiento en 2026 hasta el 30 de noviembre. La página no mostró los activos netos, la fecha de inicio ni el número de acciones.',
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
  HARVEY_LIU_ZHU_2014: {
    id: 'harvey-liu-zhu-2014',
    short: 'Harvey et al.',
    title: '…and the cross-section of expected returns',
    publisher:
      'NBER, documento de trabajo 20592; The Review of Financial Studies, 29(1), 2016',
    url: 'https://www.nber.org/papers/w20592',
    published: '2014-10',
    accessed: '2026-12-07',
    note: 'Se leyó el resumen.',
  },
  HOU_XUE_ZHANG_2017: {
    id: 'hou-xue-zhang-2017',
    short: 'Hou et al.',
    title: 'Replicating anomalies',
    publisher:
      'NBER, documento de trabajo 23394; The Review of Financial Studies, 33(5), 2020',
    url: 'https://www.nber.org/papers/w23394',
    published: '2017-05',
    accessed: '2026-12-07',
    note: 'Se leyó el resumen del documento de trabajo de 2017, con 447 anomalías: 286 (64%) no significativas al 5%, entre ellas 95 de 102 variables de liquidez, y 380 (85%) con t menor que 3. En el texto, cifras aproximadas. Las cifras de la versión publicada no se verificaron.',
  },
  JENSEN_KELLY_PEDERSEN_2021: {
    id: 'jensen-kelly-pedersen-2021',
    short: 'Jensen et al.',
    title: 'Is there a replication crisis in finance?',
    publisher:
      'NBER, documento de trabajo 28432; The Journal of Finance, 78(5), 2023',
    url: 'https://www.nber.org/papers/w28432',
    published: '2021-02',
    accessed: '2026-12-07',
    note: 'Se leyó el resumen.',
  },
  MCLEAN_PONTIFF_2016: {
    id: 'mclean-pontiff-2016',
    short: 'McLean y Pontiff',
    title: 'Does academic research destroy stock return predictability?',
    publisher: 'The Journal of Finance, 71(1)',
    url: 'https://ivey.uwo.ca/media/3775549/pontiff.pdf',
    published: '2016',
    accessed: '2026-12-06',
    note: '97 predictores publicados para acciones de Estados Unidos. Carteras teóricas, antes de costos.',
  },
  ARIEL_1990: {
    id: 'ariel-1990',
    short: 'Ariel',
    title:
      'High stock returns before holidays: existence and evidence on possible causes',
    publisher: 'The Journal of Finance, 45(5), 1611–1626',
    url: 'https://ideas.repec.org/a/bla/jfinan/v45y1990i5p1611-26.html',
    published: '1990',
    accessed: '2026-12-07',
    note: 'Se leyó el resumen. Cifras aproximadas.',
  },
  MCCONNELL_XU_2008: {
    id: 'mcconnell-xu-2008',
    short: 'McConnell y Xu',
    title: 'Equity returns at the turn of the month',
    publisher: 'Financial Analysts Journal, 64(2), 49–64',
    url: 'https://rpc.cfainstitute.org/research/financial-analysts-journal/2008/equity-returns-at-the-turn-of-the-month',
    published: '2008',
    accessed: '2026-12-07',
    note: 'Fuente secundaria para este curso: resumen leído a través de un buscador. Cifras aproximadas.',
  },
  SCHWERT_2002: {
    id: 'schwert-2002',
    short: 'Schwert',
    title: 'Anomalies and market efficiency',
    publisher:
      'NBER, documento de trabajo 9277; Handbook of the Economics of Finance, 2003',
    url: 'https://www.nber.org/papers/w9277',
    published: '2002',
    accessed: '2026-12-07',
    note: 'Fuente secundaria para este curso: resumen leído a través de un buscador.',
  },
  BOUMAN_JACOBSEN_2002: {
    id: 'bouman-jacobsen-2002',
    short: 'Bouman y Jacobsen',
    title: 'The Halloween indicator, “Sell in May and go away”: another puzzle',
    publisher: 'American Economic Review, 92(5), 1618–1635',
    url: 'https://repub.eur.nl/pub/53883',
    published: '2002',
    accessed: '2026-12-07',
    note: 'Fuente secundaria para este curso: registro del repositorio de la Universidad Erasmus y un resumen. Cifras aproximadas.',
  },
  ANDRADE_2013: {
    id: 'andrade-chhaochharia-fuerst-2013',
    short: 'Andrade et al.',
    title: '“Sell in May and go away” just won’t go away',
    publisher: 'Financial Analysts Journal, 69(4), 94–105',
    url: 'https://ideas.repec.org/a/taf/ufajxx/v69y2013i4p94-105.html',
    published: '2013',
    accessed: '2026-12-07',
    note: 'Fuente secundaria para este curso: resumen leído a través de un buscador. Cifras aproximadas.',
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
    note: 'Fuente secundaria para este curso: resumen leído a través de un buscador. El número de reglas es el del documento de trabajo.',
  },
} satisfies Record<string, Source>

/* ── glossary ── */

export const TERMS = {
  REVERSION_A_LA_MEDIA: {
    id: 'reversion-a-la-media',
    term: 'Reversión a la media',
    definition:
      'Familia de estrategias que apuesta a que un precio alejado de su promedio vuelve a él. En inglés, mean reversion.',
  },
  REVERSION_DE_CORTO_PLAZO: {
    id: 'reversion-de-corto-plazo',
    term: 'Reversión de corto plazo',
    definition:
      'Tendencia de las acciones que más cayeron en una semana o un mes a recuperar parte de la caída en el periodo siguiente, y de las que más subieron a devolver parte de la subida. En inglés, short-term reversal.',
  },
  PROVEEDOR_DE_LIQUIDEZ: {
    id: 'proveedor-de-liquidez',
    term: 'Proveedor de liquidez',
    definition:
      'Quien compra cuando otro necesita vender rápido, o vende cuando otro necesita comprar, y cobra esa inmediatez en el precio.',
  },
  VENTA_EN_CORTO: {
    id: 'venta-en-corto',
    term: 'Venta en corto',
    definition:
      'Vender acciones prestadas para recomprarlas después y devolverlas. Gana si el precio baja y pierde, sin un límite natural, si sube. Mientras dura, se paga el préstamo de las acciones y los dividendos que reparta la empresa.',
  },
  PUNTAJE_Z: {
    id: 'puntaje-z',
    term: 'Puntaje z',
    definition:
      'Distancia entre un valor y su promedio, medida en desviaciones estándar. Un puntaje z de −2 dice que el valor está dos desviaciones por debajo de su promedio. En inglés, z-score.',
  },
  APALANCAMIENTO: {
    id: 'apalancamiento',
    term: 'Apalancamiento',
    definition:
      'Uso de plata prestada por la plataforma para controlar una posición mayor que el capital propio. Con 10 a 1, las ganancias y las pérdidas se multiplican por diez.',
  },
  ARBITRAJE_ESTADISTICO: {
    id: 'arbitraje-estadistico',
    term: 'Arbitraje estadístico',
    definition:
      'Familia de estrategias que compra y vende a la vez activos parecidos para apostar a que las distancias entre sus precios vuelven a lo normal. No es un arbitraje sin riesgo: depende de que la relación se mantenga. En inglés, statistical arbitrage.',
  },
  TRADING_DE_PARES: {
    id: 'trading-de-pares',
    term: 'Trading de pares',
    definition:
      'Estrategia que busca dos acciones cuyos precios se han movido juntos y, cuando se separan, compra la que quedó barata y vende en corto la que quedó cara, para cerrar cuando vuelvan a acercarse. En inglés, pairs trading.',
  },
  COINTEGRACION: {
    id: 'cointegracion',
    term: 'Cointegración',
    definition:
      'Relación entre dos precios que pueden moverse sin límite cada uno, pero cuya combinación fija (por ejemplo, el precio de A menos 1,3 veces el de B) vuelve una y otra vez a un mismo promedio. Pide más que la correlación, que solo mide si se movieron juntos.',
  },
  CARRY: {
    id: 'carry',
    term: 'Carry',
    definition:
      'Lo que rinde un activo si su precio no cambia: la diferencia de tasas entre dos monedas, el dividendo de una acción o lo que se gana al renovar un futuro. Una estrategia de carry compra lo que más carry paga y se financia con lo que menos paga.',
  },
  TPM: {
    id: 'tpm',
    term: 'Tasa de Política Monetaria (TPM)',
    definition:
      'Tasa de referencia que fija el Banco Central de Costa Rica para los préstamos a un día entre entidades financieras.',
  },
  RETENCION_EN_LA_FUENTE: {
    id: 'retencion-en-la-fuente',
    term: 'Retención en la fuente',
    definition:
      'Impuesto que rebaja quien paga un ingreso (el banco, el emisor o el fondo) antes de entregarlo, y que traslada al fisco a nombre de quien lo recibe.',
  },
  PREMIO_POR_AHORRAR_EN_COLONES: {
    id: 'premio-por-ahorrar-en-colones',
    term: 'Premio por ahorrar en colones',
    definition:
      'Indicador del Banco Central de Costa Rica: la tasa de los depósitos en colones menos la de los depósitos en dólares, después de pasar esta última a colones con la variación del tipo de cambio que espera el mercado.',
  },
  MONEX: {
    id: 'monex',
    term: 'Monex',
    definition:
      'Mercado de Monedas Extranjeras del Banco Central, donde se negocian dólares al por mayor. Su promedio ponderado del día es la referencia más citada del tipo de cambio.',
  },
  INVERSION_POR_FACTORES: {
    id: 'inversion-por-factores',
    term: 'Inversión por factores',
    definition:
      'Inclinar una cartera hacia acciones con un rasgo (baratas, rentables, poco volátiles, pequeñas) que la investigación asoció con rendimientos promedio más altos durante periodos largos. En inglés, factor investing.',
  },
  ACCIONES_DE_VALOR: {
    id: 'acciones-de-valor',
    term: 'Acciones de valor',
    definition:
      'Acciones baratas en relación con una medida contable, como el valor en libros o las ganancias. La prima de valor es lo que rindieron de más frente a las caras, llamadas de crecimiento.',
  },
  BETA: {
    id: 'beta',
    term: 'Beta',
    definition:
      'Cuánto se mueve una acción, en promedio, cuando el mercado se mueve 1%. Con una beta de 1,5, la acción tiende a moverse 1,5% por cada 1% del mercado.',
  },
  ZOOLOGICO_DE_FACTORES: {
    id: 'zoologico-de-factores',
    term: 'Zoológico de factores',
    definition:
      'Nombre que dan los investigadores a los cientos de factores y anomalías publicados para explicar los rendimientos de las acciones, muchos de los cuales no se sostienen en una segunda prueba. En inglés, factor zoo.',
  },
  EFECTO_CALENDARIO: {
    id: 'efecto-calendario',
    term: 'Efecto calendario',
    definition:
      'Patrón de rendimientos atado a una fecha: el día antes de un feriado, el cambio de mes, enero o la temporada de noviembre a abril.',
  },
} satisfies Record<string, GlossaryTerm>

/* ── review ── */

export const KEY_POINTS: string[] = [
  'La reversión de corto plazo le paga a quien da liquidez cuando otros necesitan vender. Esa paga se encogió con la competencia, no sobrevivió a los costos de un gestor institucional, y la regla puede perder de golpe cuando la liquidez se retira, como en agosto de 2007.',
  'Un par gana mientras la relación entre los dos precios se mantenga. Cuando se rompe, la pérdida crece sin un límite natural, y con apalancamiento puede hundir un fondo entero, como casi le pasó a LTCM en 1998.',
  'El carry cobra una diferencia de tasas a cambio de un riesgo que llega de golpe. En Costa Rica, ahorrar en colones o endeudarse en dólares es una decisión de carry, y un movimiento pequeño del tipo de cambio puede borrar la diferencia de un año.',
  'Las primas de valor, rentabilidad y baja volatilidad tienen décadas de evidencia, pero pueden pasar más de diez años en contra. Quien compra el factor después de su mejor año y vende en la racha mala se queda con lo peor de los dos momentos.',
  'Muchas anomalías publicadas no pasaron una segunda prueba exigente, y en promedio rindieron bastante menos después de su publicación. Una regla de calendario o un factor nuevo necesitan más que un buen backtest.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'liquidez',
    prompt:
      'Según Nagel, ¿qué es, sobre todo, la ganancia de una regla de reversión de corto plazo?',
    options: [
      {
        id: 'a',
        text: 'Un error de los índices al calcular los precios de cierre.',
      },
      {
        id: 'b',
        text: 'El pago por dar liquidez a quien necesita vender o comprar con prisa.',
      },
      {
        id: 'c',
        text: 'La recompensa por adivinar las noticias de la semana siguiente.',
      },
      {
        id: 'd',
        text: 'Un dividendo extra que pagan las acciones que más cayeron.',
      },
    ],
    answer: 'b',
    explanation:
      'Quien compra lo que otros venden con urgencia cobra un premio cuando el precio se recupera, como un creador de mercado. Por eso esa ganancia subió cuando la liquidez escaseó, como entre 2007 y 2009, y la competencia de firmas rápidas la fue achicando con los años.',
  },
  {
    id: 'par-roto',
    prompt:
      'En el simulador de pares, ¿qué pasa cuando la relación entre las dos acciones se rompe?',
    options: [
      {
        id: 'a',
        text: 'La regla deja de operar sola porque detecta el cambio.',
      },
      {
        id: 'b',
        text: 'Las pérdidas quedan limitadas porque un lado compensa al otro.',
      },
      {
        id: 'c',
        text: 'La regla sigue apostando a que la distancia vuelve y la pérdida abierta crece.',
      },
      {
        id: 'd',
        text: 'La distancia vuelve siempre, solo que más tarde.',
      },
    ],
    answer: 'c',
    explanation:
      'La regla no sabe si la relación sigue viva: ve una distancia grande y la toma como oportunidad. Cuando la distancia deja de volver, la pérdida crece a medida que la distancia se abre. Do y Faff atribuyeron buena parte de la caída de las ganancias de pares a pares que nunca se reencontraron.',
  },
  {
    id: 'carry-tico',
    prompt:
      'Una persona gana su salario en colones y saca un préstamo en dólares porque la tasa es más baja. En los términos de esta lección, ¿qué está haciendo?',
    options: [
      {
        id: 'a',
        text: 'Una cobertura completa contra el tipo de cambio.',
      },
      {
        id: 'b',
        text: 'Una inversión sin riesgo, porque la tasa en dólares es más baja.',
      },
      {
        id: 'c',
        text: 'Una apuesta a que el colón se va a depreciar.',
      },
      {
        id: 'd',
        text: 'Un carry trade: se financia en la moneda de tasa baja y su ingreso está en la de tasa alta.',
      },
    ],
    answer: 'd',
    explanation:
      'Es la estructura del carry trade de libro: pedir prestado en la moneda de tasa baja y vivir en la de tasa alta. Gana mientras el colón se mantiene o se aprecia, como pasó entre 2022 y 2026, y pierde si el colón se deprecia de golpe, porque entonces cada cuota en dólares cuesta más colones.',
  },
  {
    id: 'paciencia',
    prompt:
      'En el laboratorio de paciencia, con una prima supuesta de 3% al año y una volatilidad de 10%, ¿qué muestra el modelo a 10 años?',
    options: [
      {
        id: 'a',
        text: 'Que queda cerca de una probabilidad en seis de que la prima acumulada siga negativa.',
      },
      {
        id: 'b',
        text: 'Que la prima queda garantizada después de cinco años.',
      },
      {
        id: 'c',
        text: 'Que la probabilidad de perder sube con el plazo.',
      },
      {
        id: 'd',
        text: 'Que diez años en contra prueban que la prima desapareció.',
      },
    ],
    answer: 'a',
    explanation:
      'Con esos supuestos, la probabilidad baja con el plazo, pero despacio: cerca de 17% a 10 años y cerca de 9% a 20. Una racha mala larga cabe dentro de una prima real, así que diez años en contra no prueban por sí solos que desapareció, ni diez años a favor garantizan que siga.',
  },
  {
    id: 'vara-de-3',
    prompt:
      'Harvey, Liu y Zhu proponen que un factor nuevo supere un estadístico t de 3 en vez de 2. ¿Por qué?',
    options: [
      {
        id: 'a',
        text: 'Porque los datos de hoy son de peor calidad que los de antes.',
      },
      {
        id: 'b',
        text: 'Porque un t de 3 garantiza que el factor sobreviva a los costos.',
      },
      {
        id: 'c',
        text: 'Porque se han probado cientos de factores, y con tantos intentos algunos pasan la vara de 2 por azar.',
      },
      {
        id: 'd',
        text: 'Porque los factores con un t de 2 son siempre fraudes.',
      },
    ],
    answer: 'c',
    explanation:
      'Con un solo intento, un t de 2 deja poco espacio al azar. Con cientos de factores probados, la misma vara deja pasar muchos falsos hallazgos, y subirla a 3 compensa esa búsqueda. Pasar la vara tampoco dice nada sobre los costos ni sobre lo que pasa después de publicar.',
  },
]
