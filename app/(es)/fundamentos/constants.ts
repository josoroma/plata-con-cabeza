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
import { RETURN_SOURCES } from '@/lib/data/constants'
import type { AssetKey } from '@/lib/data/types'
import { formatColones, formatPercent, formatPrice } from '@/lib/format/utils'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'fundamentos'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'inflacion', title: 'Con inflación, la plata quieta compra menos' },
  { id: 'orden', title: 'Invertir es el cuarto paso' },
  { id: 'compuesto', title: 'El tiempo pesa más que la tasa' },
  { id: 'riesgo', title: 'El rendimiento se paga con riesgo' },
  { id: 'plazo', title: 'El plazo decide cuánto riesgo cabe' },
  {
    id: 'moneda',
    title: 'El dólar también es un riesgo si usted gasta en colones',
  },
  {
    id: 'especular',
    title: 'Invertir, hacer trading y apostar son tres cosas distintas',
  },
  { id: 'repaso', title: 'Repaso' },
]

/* ── dated facts; each one is cited where the lesson uses it ── */

/** BCCR inflation target and its tolerance band, as fractions (SOURCES.NACION_TPM_2026). */
export const INFLATION_TARGET = 0.03
export const INFLATION_BAND = 0.01

/**
 * Twelve-month change of the IPC at each year end, and October 2026, the
 * newest reading the research notes verified (SOURCES.INFLACION_*, EYN_INFLACION).
 */
export const INFLATION_READINGS: InflationReading[] = [
  { id: 'dic-2022', period: 'Dic 2022', rate: 0.0788 },
  { id: 'dic-2023', period: 'Dic 2023', rate: -0.0177 },
  { id: 'dic-2024', period: 'Dic 2024', rate: 0.0084 },
  { id: 'dic-2025', period: 'Dic 2025', rate: -0.0123 },
  { id: 'oct-2026', period: 'Oct 2026', rate: 0.0055 },
]

/** The worked example of the purchasing-power lab. */
export const EROSION_EXAMPLE = { amount: 1_000_000, years: 10 }

/** MONEX weighted average, colones per dollar (SOURCES.TC_*). */
export const MONEX_SERIES_START = '2007-12-06'
export const MONEX_2018 = { start: 569.8, end: 609.57 }
export const MONEX_END_2021 = 642.34
export const MONEX_PEAK = { rate: 696.76, date: '2022-06-21' }
export const MONEX_END_2022 = 597.34
export const MONEX_END_2023 = 523.46
export const MONEX_START_2026 = { rate: 497.07, date: '2026-01-02' }
export const MONEX_LOW = { rate: 442.47, date: '2026-12-03' }

/** Colones changed to dollars at the peak in the worked example. */
export const CURRENCY_EXAMPLE = 1_000_000

/** The purchase dates the currency lab compares. */
export const DOLLAR_ENTRIES: DollarEntry[] = [
  {
    id: 'jun-2022',
    label: 'Jun 2022',
    name: 'junio de 2022',
    rate: MONEX_PEAK.rate,
  },
  {
    id: 'fin-2022',
    label: 'Fin de 2022',
    name: 'fin de 2022',
    rate: MONEX_END_2022,
  },
  {
    id: 'fin-2023',
    label: 'Fin de 2023',
    name: 'fin de 2023',
    rate: MONEX_END_2023,
  },
  {
    id: 'ene-2026',
    label: 'Ene 2026',
    name: 'enero de 2026',
    rate: MONEX_START_2026.rate,
  },
]

/** Bank counter prices on Saturday 5 December 2026 (SOURCES.TC_LA_NACION_2026). */
export const COUNTER_RATES = { date: '2026-12-05', buy: 435.5, sell: 448 }

/**
 * BCCR averages for September 2026 (SOURCES.BCCR_IMCE): negotiated lending
 * and deposit rates in colones, 12-month deposits by currency, and the share
 * of private financial wealth held as deposits in each currency.
 */
export const RATES_PERIOD = '2026-09'
export const AVERAGE_RATES_COLONES = { lending: 0.1067, deposit: 0.0447 }
export const DEPOSIT_RATES_12M = { colones: 0.057, dollars: 0.047 }
export const WEALTH_IN_DEPOSITS = { colones: 0.422, foreign: 0.22 }

/** Net deposit rates in colones by kind of entity (SOURCES.FINANCIERO_CDP_COLONES). */
export const NET_RATES_PERIOD = '2026-07'
export const NET_DEPOSIT_RATES = { cooperatives: 0.0476, banks: 0.0377 }

/** Longest wait, in days, to get money out of a money-market fund (SOURCES.SUGEVAL_EN_QUE_INVERTIR). */
export const MONEY_MARKET_DAYS = 2

/**
 * Deposit guarantee cap per person and per entity, in colones, and the
 * entities that pay into the fund on the BCCR list (SOURCES.BCCR_FGD).
 */
export const FGD_LIMIT = 6_000_000
export const FGD_START_YEAR = 2021
export const FGD_ENTITIES = { count: 37, asOf: '2026-12-06' }

/** The two supervised entities that failed in 2024 (SOURCES.*COOPESERVIDORES, FINANCIERO_DESYFIN). */
export const COOPESERVIDORES = {
  intervened: '2024-05-13',
  refunds: '2024-08-28',
  coveredShare: 0.97,
  excessRecovered: 0.6344,
  excessDepositors: 5558,
  /** Colones the depositors above the cap did not get back, in millions. */
  unrecoveredMillions: 158_130,
}
export const DESYFIN = {
  intervened: '2024-08-13',
  coveredPaid: '2025-08-18',
  coveredDepositors: 2989,
  excessDepositors: 1031,
  excessFirstPayment: 0.4897,
}

/** Mandatory pension account and severance fund (SOURCES.ROP_*, FCL_BAC). */
export const ROP = {
  contribution: 0.0425,
  worker: 0.01,
  employer: 0.0325,
  tenYearReturn: 0.0863,
  returnAsOf: '2026-01-31',
}
export const FCL_CONTRIBUTION = 0.015
export const FCL_YEARS = 5

/** SUPEN's estimate for an average 25-year-old who retires in 2065 (SOURCES.ROP_COMISION). */
export const ROP_PROJECTION = {
  age: 25,
  retires: 2065,
  worker: 0.05,
  employer: 0.17,
  returns: 0.78,
  assumedRate: 0.07,
}

/** Morningstar, ten years to 31 December 2025 (SOURCES.MORNINGSTAR_GAP). */
export const BEHAVIOUR_GAP = {
  funds: 23_000,
  fundReturn: 0.099,
  investorReturn: 0.087,
  asOf: '2025-12-31',
}

/** Share of short-term traders who lost money (SOURCES.CHAGUE_2020, SEBI_2026). */
export const TRADER_LOSSES = {
  brazil: 0.97,
  brazilSessions: 300,
  brazilFrom: 2013,
  brazilTo: 2015,
  india: 0.877,
}

/* ── purchasing power ── */

export const EROSION_FIELDS: SliderDefinition<ErosionFieldId>[] = [
  {
    id: 'amount',
    label: 'Plata guardada',
    min: 100_000,
    max: 10_000_000,
    step: 100_000,
    initial: EROSION_EXAMPLE.amount,
    format: 'colones',
  },
  {
    id: 'years',
    label: 'Tiempo',
    min: 1,
    max: 30,
    step: 1,
    initial: EROSION_EXAMPLE.years,
    format: 'years',
  },
  {
    id: 'inflation',
    label: 'Inflación anual (supuesto)',
    min: -0.02,
    max: 0.1,
    step: 0.005,
    initial: INFLATION_TARGET,
    format: 'percent',
  },
  {
    id: 'interest',
    label: 'Interés de la cuenta (supuesto)',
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
    label: 'Lo que compra, en plata de hoy',
    color: 'signal',
    kind: 'area',
  },
  { key: 'balance', label: 'Saldo en la cuenta', color: 'muted', dashed: true },
]

export const INFLATION_SERIES: ChartSeries[] = [
  { key: 'rate', label: 'Inflación interanual', color: 'signal' },
]

/* ── emergency fund ── */

export const EMERGENCY_FIELDS: SliderDefinition<EmergencyFieldId>[] = [
  {
    id: 'expenses',
    label: 'Gastos de un mes',
    min: 200_000,
    max: 3_000_000,
    step: 25_000,
    initial: 650_000,
    format: 'colones',
  },
  {
    id: 'months',
    label: 'Meses que quiere cubrir',
    min: 1,
    max: 12,
    step: 1,
    initial: 6,
    format: 'number',
  },
  {
    id: 'saved',
    label: 'Ya tiene apartado',
    min: 0,
    max: 10_000_000,
    step: 50_000,
    initial: 900_000,
    format: 'colones',
  },
  {
    id: 'monthly',
    label: 'Puede apartar cada mes',
    min: 0,
    max: 1_000_000,
    step: 10_000,
    initial: 100_000,
    format: 'colones',
  },
]

export const EMERGENCY_SERIES: ChartSeries[] = [
  { key: 'balance', label: 'Fondo acumulado', color: 'signal', kind: 'area' },
  { key: 'target', label: 'Meta', color: 'bull', dashed: true },
]

/** The chart shows at least half a year and at most five. */
export const EMERGENCY_CHART_MIN_MONTHS = 6
export const EMERGENCY_CHART_MAX_MONTHS = 60

/* ── compound growth ── */

export const GROWTH_FIELDS: SliderDefinition<GrowthFieldId>[] = [
  {
    id: 'initial',
    label: 'Monto inicial',
    min: 0,
    max: 10_000_000,
    step: 100_000,
    initial: 500_000,
    format: 'colones',
  },
  {
    id: 'monthly',
    label: 'Aporte mensual',
    min: 0,
    max: 500_000,
    step: 5_000,
    initial: 50_000,
    format: 'colones',
  },
  {
    id: 'years',
    label: 'Plazo',
    min: 1,
    max: 40,
    step: 1,
    initial: 25,
    format: 'years',
  },
  {
    id: 'rate',
    label: 'Rendimiento anual (supuesto)',
    min: 0,
    max: 0.12,
    step: 0.005,
    initial: 0.06,
    format: 'percent',
  },
  {
    id: 'inflation',
    label: 'Inflación anual (supuesto)',
    min: 0,
    max: 0.08,
    step: 0.005,
    initial: INFLATION_TARGET,
    format: 'percent',
  },
]

export const GROWTH_SERIES: ChartSeries[] = [
  { key: 'balance', label: 'Saldo proyectado', color: 'signal', kind: 'area' },
  { key: 'real', label: 'Saldo en plata de hoy', color: 'btc' },
  { key: 'contributed', label: 'Lo aportado', color: 'muted', dashed: true },
]

/* ── the cost of waiting ── */

export const WAITING_FIELDS: SliderDefinition<WaitingFieldId>[] = [
  {
    id: 'monthly',
    label: 'Aporte mensual',
    min: 10_000,
    max: 500_000,
    step: 5_000,
    initial: 50_000,
    format: 'colones',
  },
  {
    id: 'years',
    label: 'Años hasta la meta',
    min: 5,
    max: 40,
    step: 1,
    initial: 30,
    format: 'years',
  },
  {
    id: 'delay',
    label: 'Espera antes de empezar',
    min: 1,
    max: 20,
    step: 1,
    initial: 10,
    format: 'years',
  },
  {
    id: 'rate',
    label: 'Rendimiento anual (supuesto)',
    min: 0,
    max: 0.12,
    step: 0.005,
    initial: 0.06,
    format: 'percent',
  },
]

export const WAITING_SERIES: ChartSeries[] = [
  { key: 'early', label: 'Empieza hoy', color: 'signal', kind: 'area' },
  { key: 'late', label: 'Empieza después', color: 'bear' },
]

/** Highest yearly return the catch-up search tries, as a fraction. */
export const CATCH_UP_RATE_MAX = 1

/* ── colones or dollars ── */

export const CURRENCY_FIELDS: SliderDefinition<CurrencyFieldId>[] = [
  {
    id: 'amount',
    label: 'Colones que pasó a dólares',
    min: 100_000,
    max: 10_000_000,
    step: 100_000,
    initial: CURRENCY_EXAMPLE,
    format: 'colones',
  },
  {
    // Wide enough to hold the lowest and the highest MONEX average on record.
    id: 'exitRate',
    label: 'Tipo de cambio al vender',
    min: 440,
    max: 700,
    step: 1,
    initial: 442,
    format: 'colones',
  },
]

export const CURRENCY_SERIES: ChartSeries[] = [
  { key: 'change', label: 'Ganancia o pérdida en colones', color: 'signal' },
]

/* ── risk and horizon ── */

/** Rows of the risk and return table, from the calmest series to the roughest. */
export const RISK_LADDER: AssetKey[] = [
  'tbill',
  'usAgg',
  'sp500',
  'world',
  'em',
]

export const RISK_RETURN_COLUMNS: CompareColumn[] = [
  { id: 'nominal', label: 'Rendimiento anual' },
  { id: 'real', label: 'Después de inflación' },
  { id: 'volatility', label: 'Volatilidad' },
  { id: 'worst', label: 'Peor año' },
  { id: 'losing', label: 'Años en negativo' },
]

export const RISK_KIND_COLUMNS: CompareColumn[] = [
  { id: 'what', label: 'Qué es' },
  { id: 'example', label: 'Cómo se ve' },
]

export const RISK_KINDS: CompareRow[] = [
  {
    id: 'volatilidad',
    label: 'Volatilidad',
    cells: {
      what: 'El precio sube y baja mientras usted tiene el activo.',
      example:
        'El S&P 500 cayó 37% en 2008. Quien vendió ese año se quedó con la pérdida; con dividendos reinvertidos, el índice la había recuperado a fines de 2012.',
    },
  },
  {
    id: 'perdida-permanente',
    label: 'Pérdida permanente',
    cells: {
      what: 'La plata no vuelve aunque usted espere.',
      example:
        'Una empresa que quiebra, una estafa, o vender en plena caída y no volver a comprar.',
    },
  },
  {
    id: 'inflacion',
    label: 'Inflación',
    cells: {
      what: 'El saldo se mantiene y compra menos.',
      example: `Con ${formatPercent(INFLATION_TARGET, 0)} al año, una suma guardada diez años sin intereses compra cerca de la cuarta parte menos.`,
    },
  },
  {
    id: 'moneda',
    label: 'Moneda',
    cells: {
      what: 'El activo está en una moneda y sus gastos en otra.',
      example: `Un dólar comprado a ₡${formatPrice(MONEX_PEAK.rate)} en junio de 2022 valía ₡${formatPrice(MONEX_LOW.rate)} en Monex en diciembre de 2026.`,
    },
  },
  {
    id: 'liquidez',
    label: 'Liquidez',
    cells: {
      what: 'Que no se pueda convertir el activo en plata rápido y sin perder.',
      example:
        'Hay CDP que no se pueden cancelar antes del vencimiento y otros que cobran una comisión por hacerlo. Una casa puede tardar meses en venderse.',
    },
  },
  {
    id: 'contraparte',
    label: 'Contraparte',
    cells: {
      what: 'Quien le debe la plata no puede pagarle completa o a tiempo.',
      example: `Coopeservidores y Desyfin, intervenidas en 2024. Los ahorrantes con hasta ${formatColones(FGD_LIMIT)} esperaron entre tres meses y medio y un año; los que tenían más perdieron parte del exceso.`,
    },
  },
]

/** Holding periods, in calendar years, shown in the horizon lab. */
export const HOLDING_WINDOWS = [1, 5, 10, 20]

export const HORIZON_ASSETS: ChoiceOption<AssetKey>[] = [
  { value: 'sp500', label: 'S&P 500' },
  { value: 'world', label: 'MSCI World' },
  { value: 'em', label: 'MSCI Emergentes' },
  { value: 'usAgg', label: 'Bonos de EE. UU.' },
]

export const HORIZON_INITIAL: AssetKey = 'sp500'

export const HORIZON_SERIES: ChartSeries[] = [
  { key: 'worst', label: 'Peor periodo', color: 'bear' },
  { key: 'best', label: 'Mejor periodo', color: 'bull' },
]

/* ── investing, trading or a bet ── */

export const ACTIVITY_COLUMNS: CompareColumn[] = [
  { id: 'inversion', label: 'Invertir' },
  { id: 'trading', label: 'Hacer trading' },
  { id: 'apuesta', label: 'Apostar' },
]

export const ACTIVITY_ROWS: CompareRow[] = [
  {
    id: 'ganancia',
    label: 'De dónde sale la ganancia',
    cells: {
      inversion:
        'De lo que produce el activo: utilidades, dividendos, intereses.',
      trading: 'De la diferencia entre el precio de entrada y el de salida.',
      apuesta: 'De acertar hacia dónde va el precio.',
    },
  },
  {
    id: 'plazo',
    label: 'Plazo',
    cells: {
      inversion: 'Años o décadas.',
      trading: 'De minutos a semanas.',
      apuesta: 'El que resulte.',
    },
  },
  {
    id: 'resultado',
    label: 'Qué decide el resultado',
    cells: {
      inversion:
        'Lo que producen los activos, los costos y no vender en las caídas.',
      trading:
        'El método, el tamaño de cada posición y la disciplina para cumplirlos.',
      apuesta: 'La suerte.',
    },
  },
  {
    id: 'costos',
    label: 'Costos',
    cells: {
      inversion: 'Pocos: se compra y se mantiene.',
      trading: 'Comisión y diferencial en cada operación.',
      apuesta: 'Los mismos del trading, sin llevar la cuenta.',
    },
  },
  {
    id: 'si-sale-mal',
    label: 'Si sale mal',
    cells: {
      inversion: 'Una caída que obliga a esperar, a veces años.',
      trading:
        'Pérdidas que el plan limita en cada operación, aunque la suma de muchas puede terminar en rojo.',
      apuesta:
        'Sin un límite decidido: puede irse todo lo que se puso, o más con apalancamiento.',
    },
  },
]

export const ACTIVITY_OPTIONS: ActivityOption[] = [
  { id: 'inversion', label: 'Inversión', name: 'una inversión' },
  { id: 'trading', label: 'Trading', name: 'trading' },
  { id: 'apuesta', label: 'Apuesta', name: 'una apuesta' },
]

export const ACTIVITY_CASES: ActivityCase[] = [
  {
    id: 'fondo-indice',
    text: 'Marta aparta una parte de cada quincena para un fondo que sigue un índice de acciones de todo el mundo. Piensa usar esa plata dentro de 20 años.',
    answer: 'inversion',
    why: 'La ganancia que busca sale de las utilidades de miles de empresas, el plazo es de décadas y el resultado no depende de acertar el día de entrada.',
  },
  {
    id: 'cripto-aguinaldo',
    text: 'Un compañero le cuenta a Kevin que una criptomoneda nueva «va para arriba». Kevin le mete todo el aguinaldo sin saber qué es ni cuándo vendería.',
    answer: 'apuesta',
    why: 'No hay ingresos detrás, ni método, ni una salida pensada, y puso toda la plata que tenía. El resultado depende de la suerte.',
  },
  {
    id: 'ruptura-con-salida',
    text: 'Diego compra una acción porque superó su máximo del último mes. Arriesga 1% de su cuenta, deja puesta una orden de salida por si el precio cae 4% y anota la operación en su bitácora.',
    answer: 'trading',
    why: 'Busca una diferencia de precio en días o semanas, con una regla de entrada, una pérdida máxima decidida de antemano y un registro. Tener método no garantiza ganar.',
  },
  {
    id: 'cdp-prima',
    text: 'Laura va a pagar la prima de una casa dentro de un año y pone esa plata en un CDP a 12 meses en un banco supervisado.',
    answer: 'inversion',
    why: 'Le presta su plata a la entidad a cambio de un interés conocido, y el plazo calza con la meta. Es una inversión de bajo riesgo: rinde poco y depende de que la entidad pueda pagar.',
  },
  {
    id: 'apalancado-sin-plan',
    text: 'Andrés abre y cierra operaciones con divisas desde el celular varias veces al día, con apalancamiento de 50 a 1, cuando «siente» que el precio se va a mover. No lleva la cuenta de cuánto ha ganado o perdido.',
    answer: 'apuesta',
    why: 'Usa una herramienta de trading sin ninguna de sus reglas: no hay método, ni tamaño definido, ni registro. Con 50 a 1, un movimiento de 2% en contra borra toda la plata puesta como garantía.',
  },
  {
    id: 'promedio-movil',
    text: 'Valeria opera un ETF del S&P 500 con una regla escrita: compra cuando el precio cruza hacia arriba su promedio de 50 días y vende cuando lo cruza hacia abajo. Le dedica una parte pequeña de sus ahorros.',
    answer: 'trading',
    why: 'El instrumento es el mismo que usaría alguien que invierte, pero la ganancia que busca sale de entrar y salir según el precio. Hay regla, hay salida y el monto está acotado.',
  },
  {
    id: 'rop',
    text: 'Sofía deja su ROP en la operadora, revisa el estado de cuenta dos veces al año y no cambia nada cuando el saldo baja un mes.',
    answer: 'inversion',
    why: 'Es plata de largo plazo repartida en muchos instrumentos. No reaccionar a cada baja es parte de lo que le permite crecer.',
  },
  {
    id: 'dolares-alquiler',
    text: 'Carlos cambia a dólares la plata del alquiler del mes entrante porque «el dólar siempre sube», y piensa volver a cambiarla en tres semanas.',
    answer: 'apuesta',
    why: 'Es plata con fecha, puesta en otra moneda por una creencia sobre el precio. En tres semanas el tipo de cambio puede ir para cualquier lado, y en la ida y la vuelta paga el diferencial entre compra y venta.',
  },
]

/* ── review ── */

export const KEY_POINTS: string[] = [
  `Un ahorro vale por lo que compra. Con ${formatPercent(INFLATION_TARGET, 0)} de inflación al año, una suma que no gana intereses pierde cerca de la cuarta parte de su poder de compra en diez años.`,
  'Invertir es el cuarto paso. Antes van gastar menos de lo que entra, pagar las deudas caras y tener un fondo de emergencia que se pueda sacar rápido y sin pérdida.',
  'Con interés compuesto, el tiempo pesa más que la tasa. Quien empieza tarde tiene que aportar mucho más o buscar rendimientos que traen más riesgo.',
  'Más rendimiento esperado viene con más riesgo, y riesgo es más que volatilidad: también es pérdida permanente, inflación, moneda, liquidez y contraparte. El plazo y la moneda de sus gastos deciden cuáles pesan más en su caso.',
  'Invertir, hacer trading y apostar son actividades distintas. En los estudios citados, la gran mayoría de quienes operaron a corto plazo perdió plata, y en los fondos de Estados Unidos el dólar promedio de los inversionistas rindió menos que los fondos, en buena parte por cuándo entró y salió.',
]

// Plain literals only: an answer key must not depend on code that a client
// bundle would keep.
export const QUIZ: QuizQuestion[] = [
  {
    id: 'rendimiento-real',
    prompt:
      'Una cuenta paga 2% al año y la inflación es de 5%. Después de un año, ese ahorro…',
    options: [
      { id: 'a', text: 'Tiene menos colones que al inicio.' },
      { id: 'b', text: 'Tiene más colones, pero compra menos.' },
      { id: 'c', text: 'Compra exactamente lo mismo.' },
      { id: 'd', text: 'Compra 7% más.' },
    ],
    answer: 'b',
    explanation:
      'El saldo sube 2% y los precios suben 5%. El rendimiento real es de −2,9%: hay más colones y alcanzan para menos. Para mantener el poder de compra, el interés tiene que ser por lo menos igual a la inflación.',
  },
  {
    id: 'orden',
    prompt:
      'A Daniela le sobran ₡100 000 al mes. Debe una tarjeta que le cobra intereses altos y no tiene ahorros. Según el orden de los cuatro pasos, ¿qué hace con ese sobrante?',
    options: [
      {
        id: 'a',
        text: 'Lo invierte en acciones para ganarle a la tasa de la tarjeta.',
      },
      { id: 'b', text: 'Lo cambia a dólares mientras decide.' },
      {
        id: 'c',
        text: 'Abona a la tarjeta, después arma el fondo de emergencia y luego invierte.',
      },
      { id: 'd', text: 'Lo pone en un CDP a dos años.' },
    ],
    answer: 'c',
    explanation:
      'Cada colón que abona a la tarjeta deja de generar los intereses de la tarjeta, con resultado seguro. Una inversión tendría que rendir más que esa tasa, año tras año, y eso no está asegurado. El fondo de emergencia viene después, para que un imprevisto no la obligue a endeudarse otra vez.',
  },
  {
    id: 'esperar',
    prompt:
      'Ana y Luis aportan lo mismo cada mes, con un rendimiento supuesto de 6% al año. Ana empieza hoy y Luis dentro de diez años. Dentro de 30 años…',
    options: [
      {
        id: 'a',
        text: 'Tendrán casi lo mismo, porque aportan igual cada mes.',
      },
      {
        id: 'b',
        text: 'Luis tendrá dos tercios de lo de Ana, porque aportó dos tercios del tiempo.',
      },
      {
        id: 'c',
        text: 'Luis tendrá más, porque se ahorró diez años de caídas.',
      },
      {
        id: 'd',
        text: 'Ana tendrá más del doble que Luis, porque sus primeros aportes crecieron más años.',
      },
    ],
    answer: 'd',
    explanation:
      'Luis aporta dos tercios de lo que aporta Ana y termina con menos de la mitad de su saldo. Los aportes de los primeros diez años son los que más tiempo pasan generando rendimientos sobre rendimientos. En el ejemplo el rendimiento es fijo; en un mercado real, quien empieza tarde también vive caídas, con menos años para recuperarse.',
  },
  {
    id: 'moneda',
    prompt:
      'Usted gana y gasta en colones y tiene sus ahorros en dólares. Si el tipo de cambio baja de ₡600 a ₡480, sus ahorros…',
    options: [
      { id: 'a', text: 'Alcanzan para 20% menos de gastos en colones.' },
      { id: 'b', text: 'Alcanzan para 20% más de gastos en colones.' },
      {
        id: 'c',
        text: 'Valen lo mismo, porque siguen siendo los mismos dólares.',
      },
      { id: 'd', text: 'Ganan la diferencia como si fueran intereses.' },
    ],
    answer: 'a',
    explanation:
      'Tiene los mismos dólares, pero cada uno se cambia por menos colones: 480 entre 600 da 0,8. Entre el 21 de junio de 2022 y el 3 de diciembre de 2026, el dólar perdió 36,5% de su precio en colones en Monex. Cuando el dólar sube, pasa lo contrario.',
  },
  {
    id: 'garantia',
    prompt:
      'Una persona tiene ₡9 000 000 en un CDP de una cooperativa que aporta al FGD. La cooperativa es intervenida porque no puede responder por sus depósitos. ¿Qué describe mejor lo que pasa con esa plata?',
    options: [
      {
        id: 'a',
        text: 'La recupera completa al día siguiente, porque los depósitos están garantizados.',
      },
      {
        id: 'b',
        text: 'La garantía cubre ₡6 000 000; el resto depende de lo que se recupere de la entidad, y los pagos pueden tardar meses.',
      },
      {
        id: 'c',
        text: 'No recupera nada, porque las cooperativas no tienen garantía.',
      },
      {
        id: 'd',
        text: 'La recupera completa con intereses, porque el Estado responde por cualquier entidad.',
      },
    ],
    answer: 'b',
    explanation:
      'El FGD cubre hasta ₡6 000 000 por persona y por entidad, del monto depositado y no de los intereses. En Coopeservidores, quienes tenían más del tope recuperaron 63,44% del exceso, y los pagos a los ahorrantes cubiertos empezaron tres meses y medio después de la intervención. La garantía adicional del Estado es solo para los bancos comerciales del Estado, el BCR y el Banco Nacional.',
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
    note: 'Prensa. Meta de inflación del Banco Central: 3% con un margen de un punto porcentual hacia arriba o hacia abajo.',
  },
  BCCR_IMCE: {
    id: 'bccr-imce-2026-10',
    short: 'BCCR, coyuntura',
    title: 'Informe mensual de coyuntura económica para octubre del 2026',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/content/dam/bccr/publicaciones/politica-monetaria-e-inflacion/informe-mensual-de-coyuntura-economica/informe-mensual-de-coyuntura-economica-para-octubre-del-2026.pdf',
    published: '2026-10',
    accessed: '2026-12-06',
    note: 'Riqueza financiera del sector privado (páginas 30 y 34), negociación en la Bolsa Nacional de Valores (páginas 38 y 43), Tasa Básica Pasiva y tasas activas y pasivas negociadas a setiembre de 2026 (páginas 45 y 47), premio por ahorrar en colones (página 48), y tasas de Tesoro Directo y TUDES (página 53).',
  },
  INFLACION_2022: {
    id: 'el-financiero-inflacion-2022',
    short: 'El Financiero',
    title: 'Inflación en Costa Rica se desaceleró por cuarto…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/inflacion-en-costa-rica-se-desacelero-por-cuarto/NMPIX7H3NBEPTLXY2CWIKMGEU4/story/',
    published: '2023-01',
    accessed: '2026-12-06',
    note: 'Inflación interanual de diciembre de 2022, con datos del INEC. Prensa: el sitio del INEC no se pudo leer.',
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
    note: 'Con datos del INEC.',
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
    note: 'Con datos del INEC.',
  },
  EYN_INFLACION: {
    id: 'revista-eyn-inflacion-2026-10',
    short: 'Revista E&N',
    title: 'Costa Rica registra una inflación interanual de 0,55% en octubre',
    publisher: 'Revista Estrategia & Negocios',
    url: 'https://www.revistaeyn.com/centroamericaymundo/costa-rica-registra-una-inflacion-interanual-de-055-en-octubre-PM32581835',
    published: '2026-11',
    accessed: '2026-12-06',
    note: 'Dato del INEC publicado el 6 de noviembre de 2026. Prensa: el sitio del INEC no se pudo leer.',
  },
  TC_DELFINO_2018: {
    id: 'delfino-tipo-de-cambio-2018',
    short: 'Delfino.cr',
    title:
      'Colón se depreció casi 7% durante el 2018, tendencia podría continuar durante 2019',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2018/12/colon-se-deprecio-casi-7-durante-el-2018-tendencia-podria-continuar-durante-2019/',
    published: '2018-12-31',
    accessed: '2026-12-06',
  },
  TC_EL_FINANCIERO_2022: {
    id: 'el-financiero-tipo-de-cambio-2022',
    short: 'El Financiero',
    title: 'Tipo de cambio cayó 7,01% en 2022…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/tipo-de-cambio-cayo-701-en-2022-la-magnitud-de/JF2LDGIEUZE5NOJGCKZRIC7FQI/story/',
    published: '2023-01-03',
    accessed: '2026-12-06',
    note: 'Promedio ponderado de Monex: cierre de 2021, máximo del 21 de junio de 2022 y cierre de 2022. Prensa: las series del BCCR no se pudieron leer.',
  },
  TC_EL_FINANCIERO_2023: {
    id: 'el-financiero-tipo-de-cambio-2023',
    short: 'El Financiero',
    title: 'Promedio del tipo de cambio anual fue el menor…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/promedio-del-tipo-de-cambio-anual-fue-el-menor/O34ELJLC75BWZA6JN4V24UMHIE/story/',
    published: '2023-12-31',
    accessed: '2026-12-06',
    note: 'Cierre de Monex en 2023.',
  },
  TC_OBSERVADOR_2026: {
    id: 'el-observador-dolar-2026-12-02',
    short: 'El Observador',
    title:
      'Dólar abre diciembre con nuevo mínimo histórico y Monex registra su segundo mayor volumen negociado',
    publisher: 'El Observador',
    url: 'https://observador.cr/dolar-abre-diciembre-con-nuevo-minimo-historico-y-monex-registra-su-segundo-mayor-volumen-negociado/',
    published: '2026-12-02',
    accessed: '2026-12-06',
    note: 'Promedio de Monex del 2 de enero de 2026.',
  },
  TC_LA_NACION_2026: {
    id: 'la-nacion-tipo-de-cambio-2026-12-05',
    short: 'La Nación',
    title: 'Tipo de cambio del dólar cierra a la baja en…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/tipo-de-cambio-del-dolar-cierra-a-la-baja-en/BIL2P6JYRJFLBHKTKFWG7AHAHM/story/',
    published: '2026-12-05',
    accessed: '2026-12-06',
    note: 'Mínimo de Monex del 3 de diciembre de 2026 y precios de ventanilla del 5 de diciembre.',
  },
  TC_REGIMEN: {
    id: 'la-nacion-dolar-2026-02-26',
    short: 'La Nación',
    title: 'Precio del dólar se encamina a cumplir cuatro años…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/precio-del-dolar-se-encamina-a-cumplir-cuatro-anos/5NTJIT3ZWJA3HPSD32JKBD6WSQ/story/',
    published: '2026-02-26',
    accessed: '2026-12-06',
    note: 'Régimen de flotación administrada e intervenciones del BCCR.',
  },
  BCCR_FGD: {
    id: 'bccr-fgd',
    short: 'BCCR, FGD',
    title: 'Fondo de Garantía de Depósitos',
    publisher: 'Banco Central de Costa Rica',
    url: 'https://www.bccr.fi.cr/cr/es/fondo-garantia-depositos.html',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación; el tope y las entidades cubiertas son los que mostraba en diciembre de 2026.',
  },
  OBSERVADOR_FGD_2021: {
    id: 'el-observador-fgd-2021',
    short: 'El Observador',
    title:
      'Ahorros de costarricenses estarán protegidos hasta ₡6 millones en 41 entidades financieras de Costa Rica',
    publisher: 'El Observador',
    url: 'https://observador.cr/ahorros-de-costarricenses-estaran-protegidos-hasta-6-millones-en-41-entidades-financieras-de-costa-rica/',
    published: '2021-09-30',
    accessed: '2026-12-06',
    note: 'Inicio de la cobertura en 2021; los valores y los fondos de inversión quedan fuera.',
  },
  FINANCIERO_FGD: {
    id: 'el-financiero-fgd-2024',
    short: 'El Financiero',
    title: '¿Qué es el Fondo de Garantía de Depósitos y cómo…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/que-es-el-fondo-de-garantia-de-depositos-y-como/SDSPBR2EDVDE7KTFPFXMTVAY2A/story/',
    published: '2024-05-22',
    accessed: '2026-12-06',
    note: 'Garantía estatal de los bancos comerciales del Estado.',
  },
  FINANCIERO_COOPESERVIDORES: {
    id: 'el-financiero-coopeservidores-2024',
    short: 'El Financiero',
    title: 'Coopeservidores: 13 respuestas para entender qué ha…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/coopeservidores-13-respuestas-para-entender-que-ha/GDAAPQZWAREUVD76SAEVK4S524/story/',
    published: '2024-08-08',
    accessed: '2026-12-06',
    note: 'Fechas de la intervención y de los reembolsos; el capital social no está cubierto.',
  },
  SEMANARIO_COOPESERVIDORES: {
    id: 'semanario-coopeservidores-2025',
    short: 'Semanario Universidad',
    title:
      'Resolución de Coopeservidores cerró con una pérdida total de ₡158 mil millones para 5.500 ahorrantes',
    publisher: 'Semanario Universidad',
    url: 'https://semanariouniversidad.com/pais/resolucion-de-coopeservidores-cerro-con-una-perdida-total-de-%c2%a2158-mil-millones-para-5-500-ahorrantes/',
    published: '2025-06-20',
    accessed: '2026-12-06',
  },
  FINANCIERO_DESYFIN: {
    id: 'el-financiero-desyfin-2025',
    short: 'El Financiero',
    title: 'Caso Desyfin: vea cuánto dinero se le devolverá a…',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/caso-desyfin-vea-cuanto-dinero-se-le-devolvera-a/F2VL2Y54SRBMFFJ5EZLLEH4NTA/story/',
    published: '2025-07-01',
    accessed: '2026-12-06',
    note: 'Plan de devolución anunciado el 1 de julio de 2025.',
  },
  FINANCIERO_CDP_COLONES: {
    id: 'el-financiero-cdp-colones-2026-08',
    short: 'El Financiero',
    title: 'CDP en colones a agosto: esto pagan 14 entidades',
    publisher: 'El Financiero',
    url: 'https://www.elfinancierocr.com/finanzas/cdp-en-colones-a-agosto-esto-pagan-14-entidades/QKZ4IOUXJJHZXOCI2PIXGZ4M4Q/story/',
    published: '2026-08-18',
    accessed: '2026-12-06',
    note: 'Tasa pasiva negociada neta por grupo de entidades al cierre de julio de 2026.',
  },
  NACION_CDP_2026: {
    id: 'la-nacion-cdp-colones-2026-05',
    short: 'La Nación',
    title: 'CDP en colones: conozca cuánto pagan 13 entidades',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/cdp-en-colones-conozca-cuanto-pagan-13-entidades/TDMUZXH7GNDFTL7M6AETHLUAEI/story/',
    published: '2026-05-05',
    accessed: '2026-12-06',
    note: 'La cancelación anticipada depende de cada entidad.',
  },
  SUGEVAL_EN_QUE_INVERTIR: {
    id: 'sugeval-en-que-invertir',
    short: 'SUGEVAL',
    title: '¿En qué invertir?',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/cr/es/informacion-inversionistas/en-que-invertir.html',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Plazo de reembolso de los fondos de mercado de dinero.',
  },
  ROP_LA_NACION: {
    id: 'la-nacion-rop-2025-03',
    short: 'La Nación',
    title: 'ROP: le contamos qué es, cómo funciona y cuándo…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/rop-le-contamos-que-es-como-funciona-y-cuando/SQI63DCZRRCMNBESVAQT7MNVRM/story/',
    published: '2025-03-28',
    accessed: '2026-12-06',
    note: 'Aporte al ROP y forma de pago al pensionarse.',
  },
  ROP_COMISION: {
    id: 'la-nacion-comision-rop-2025-11',
    short: 'La Nación',
    title: '¿Cuánto pesa la comisión que cobran las operadoras…',
    publisher: 'La Nación',
    url: 'https://www.nacion.com/economia/cuanto-pesa-la-comision-que-cobran-las-operadoras/4D3A4GL2R5EFXATU7GFNBPNVBA/story/',
    published: '2025-11-07',
    accessed: '2026-12-06',
    note: 'Comisión del ROP y estimación de la SUPEN sobre la composición del saldo final.',
  },
  ROP_RENDIMIENTOS: {
    id: 'popular-pensiones-comparativo-2026-01',
    short: 'Popular Pensiones',
    title: 'Comparativo de rendimientos y comisiones, enero 2026',
    publisher: 'Popular Pensiones',
    url: 'https://www.bancopopular.fi.cr/wp-content/uploads/2026/02/Comparativo-de-Rendimientos-y-Comisiones-ENERO-2026.pdf',
    published: '2026-01-31',
    accessed: '2026-12-06',
    note: 'Rendimiento nominal anualizado del ROP, promedio del sistema, al 31 de enero de 2026.',
  },
  FCL_BAC: {
    id: 'bac-pension-obligatoria',
    short: 'BAC',
    title: 'Pensión obligatoria',
    publisher: 'BAC Credomatic',
    url: 'https://www.baccredomatic.com/es-cr/personas/pensiones/pension-obligatoria',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha de publicación, leída en diciembre de 2026. Aporte al FCL y condiciones de retiro.',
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
  CHAGUE_2020: {
    id: 'chague-de-losso-giovannetti-2020',
    short: 'Chague et al.',
    title: 'Day trading for a living?',
    publisher: 'FGV EESP, documento de trabajo 525',
    url: 'https://ideas.repec.org/p/fgv/eesptd/525.html',
    published: '2020',
    accessed: '2026-12-06',
    note: 'Personas que empezaron a hacer day trading con futuros del índice brasileño entre 2013 y 2015 y siguieron al menos 300 sesiones. Documento de trabajo; las versiones difieren un poco en las cifras.',
  },
  SEBI_2026: {
    id: 'sebi-derivados-2026',
    short: 'SEBI',
    title:
      'Trading behaviour of individual traders in the equity derivatives segment (FY25-FY26)',
    publisher: 'Securities and Exchange Board of India',
    url: 'https://www.sebi.gov.in/sebi_data/attachdocs/aug-2026/1787233601328.pdf',
    published: '2026-08',
    accessed: '2026-12-06',
    note: 'Datos por cliente de los 15 mayores intermediarios, cerca del 90% de las personas que operan derivados en India.',
  },
  SP500_TR: RETURN_SOURCES.SP500_TR,
  MSCI_WORLD: RETURN_SOURCES.MSCI_WORLD,
  MSCI_ACWI: RETURN_SOURCES.MSCI_ACWI,
  NOVEL_INVESTOR: RETURN_SOURCES.NOVEL_INVESTOR,
  DAMODARAN: RETURN_SOURCES.DAMODARAN,
  FRED_CPI: RETURN_SOURCES.FRED_CPI,
} satisfies Record<string, Source>

export const TERMS = {
  INFLACION: {
    id: 'inflacion',
    term: 'Inflación',
    definition:
      'Subida general de los precios. Con inflación, la misma cantidad de plata compra menos.',
  },
  PODER_DE_COMPRA: {
    id: 'poder-de-compra',
    term: 'Poder de compra',
    definition:
      'Cantidad de bienes y servicios que se pueden pagar con una suma de plata.',
  },
  RENDIMIENTO_REAL: {
    id: 'rendimiento-real',
    term: 'Rendimiento real',
    definition:
      'Lo que gana un ahorro o una inversión después de descontar la inflación. Sin ese descuento se llama rendimiento nominal.',
  },
  FONDO_DE_EMERGENCIA: {
    id: 'fondo-de-emergencia',
    term: 'Fondo de emergencia',
    definition:
      'Plata apartada para imprevistos, suficiente para varios meses de gastos, que se puede sacar rápido y sin perder valor.',
  },
  LIQUIDEZ: {
    id: 'liquidez',
    term: 'Liquidez',
    definition:
      'Facilidad para convertir un activo en plata rápido y sin perder valor.',
  },
  CDP: {
    id: 'cdp',
    term: 'CDP',
    definition:
      'Certificado de depósito a plazo: la entidad recibe la plata por un plazo fijo y paga un interés pactado.',
  },
  FGD: {
    id: 'fgd',
    term: 'Fondo de Garantía de Depósitos (FGD)',
    definition:
      'Fondo creado por la Ley 9816 y administrado por el Banco Central. Cubre, hasta un tope por persona y por entidad, los depósitos en las entidades que aportan a él: bancos, financieras, cooperativas de ahorro y crédito y la Caja de ANDE. Las mutuales y el Banhvi quedan fuera.',
  },
  ROP: {
    id: 'rop',
    term: 'ROP',
    definition:
      'Régimen Obligatorio de Pensiones Complementarias: cuenta individual de cada trabajador asalariado, administrada por una operadora de pensiones.',
  },
  FCL: {
    id: 'fcl',
    term: 'FCL',
    definition:
      'Fondo de Capitalización Laboral: ahorro que aporta el patrono y que el trabajador retira al terminar la relación laboral o después de cinco años con el mismo patrono.',
  },
  INTERES_COMPUESTO: {
    id: 'interes-compuesto',
    term: 'Interés compuesto',
    definition:
      'Crecimiento en el que los rendimientos se suman al saldo y generan nuevos rendimientos.',
  },
  VOLATILIDAD: {
    id: 'volatilidad',
    term: 'Volatilidad',
    definition:
      'Medida de cuánto varían los rendimientos de un activo. Se expresa como desviación estándar anualizada.',
  },
  RIESGO_DE_CONTRAPARTE: {
    id: 'riesgo-de-contraparte',
    term: 'Riesgo de contraparte',
    definition:
      'Posibilidad de que quien le debe la plata (un banco, una cooperativa, un emisor) no pueda pagarla completa o a tiempo.',
  },
  HORIZONTE: {
    id: 'horizonte',
    term: 'Horizonte',
    definition: 'Tiempo que falta para necesitar la plata invertida.',
  },
  TIPO_DE_CAMBIO: {
    id: 'tipo-de-cambio',
    term: 'Tipo de cambio',
    definition:
      'Precio de una moneda medido en otra. En este curso, cuántos colones cuesta un dólar.',
  },
  MONEX: {
    id: 'monex',
    term: 'Monex',
    definition:
      'Mercado de Monedas Extranjeras del Banco Central, donde se negocian dólares al por mayor. Su promedio ponderado del día es la referencia más citada del tipo de cambio.',
  },
  ESPECULACION: {
    id: 'especulacion',
    term: 'Especulación',
    definition:
      'Comprar o vender para ganar con un cambio de precio, sin contar con lo que el activo produce. El trading es una forma de especulación; sin método ni límite de pérdida, se vuelve una apuesta.',
  },
  DAY_TRADING: {
    id: 'day-trading',
    term: 'Day trading',
    definition:
      'Comprar y vender el mismo día, sin dejar operaciones abiertas de un día para otro.',
  },
  APALANCAMIENTO: {
    id: 'apalancamiento',
    term: 'Apalancamiento',
    definition:
      'Uso de plata prestada por la plataforma para controlar una posición mayor que el capital propio. Con 10 a 1, las ganancias y las pérdidas se multiplican por diez.',
  },
} satisfies Record<string, GlossaryTerm>
