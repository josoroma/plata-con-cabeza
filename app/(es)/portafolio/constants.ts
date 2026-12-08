import type {
  CurrencyFieldId,
  DialFieldId,
  DriftFieldId,
  EntryAssetId,
  EntryFieldId,
  EquityOption,
  MirrorDimension,
  MirrorLevel,
  MirrorQuestion,
  MixPreset,
} from '@/app/(es)/portafolio/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import {
  ANNUAL_RETURNS,
  RETURN_SOURCES,
  RETURNS_LAST_YEAR,
} from '@/lib/data/constants'
import type { AssetKey } from '@/lib/data/types'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'portafolio'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'metas', title: 'Primero el para qué y el para cuándo' },
  { id: 'reparto', title: 'El reparto entre acciones y bonos marca el viaje' },
  {
    id: 'diversificar',
    title: 'Diversificar es juntar activos que no caen igual',
  },
  { id: 'balance', title: 'Usted ya tiene un portafolio y vive en colones' },
  { id: 'aportes', title: 'Entrar de una vez ganó dos de cada tres veces' },
  { id: 'rebalanceo', title: 'Rebalancear devuelve el riesgo a su lugar' },
  { id: 'conducta', title: 'Un plan escrito frena los errores caros' },
  { id: 'repaso', title: 'Repaso' },
]

/** The bundled table covers these calendar years, both included. */
export const FIRST_YEAR = ANNUAL_RETURNS[0].year
export const LAST_YEAR = RETURNS_LAST_YEAR

/** Names short enough for a chart axis on a phone. */
export const SHORT_LABELS: Record<AssetKey, string> = {
  sp500: 'S&P 500',
  nasdaq100: 'Nasdaq-100',
  world: 'World',
  eafe: 'EAFE',
  em: 'Emergentes',
  usAgg: 'Bonos',
  tbill: 'Letras',
}

/* ── risk mirror ── */

export const MIRROR_QUESTIONS: MirrorQuestion[] = [
  {
    id: 'plazo',
    dimension: 'capacidad',
    prompt: '¿Cuándo calcula que va a necesitar esta plata?',
    options: [
      { id: 'corto', label: 'En menos de 3 años', score: 0 },
      { id: 'medio', label: 'Entre 3 y 10 años', score: 1 },
      { id: 'largo', label: 'En más de 10 años', score: 2 },
    ],
  },
  {
    id: 'colchon',
    dimension: 'capacidad',
    prompt:
      'Si mañana se queda sin ingresos, ¿cuántos meses de gastos cubre sin tocar esta plata?',
    options: [
      { id: 'poco', label: 'Menos de 3 meses', score: 0 },
      { id: 'algo', label: 'De 3 a 6 meses', score: 1 },
      { id: 'bastante', label: 'Más de 6 meses', score: 2 },
    ],
  },
  {
    id: 'deudas',
    dimension: 'capacidad',
    prompt:
      '¿Tiene deudas caras, como un saldo de tarjeta que arrastra de un mes a otro o un préstamo personal?',
    options: [
      { id: 'varias', label: 'Sí, varias', score: 0 },
      { id: 'una', label: 'Una pequeña', score: 1 },
      { id: 'ninguna', label: 'No', score: 2 },
    ],
  },
  {
    id: 'caida',
    dimension: 'tolerancia',
    prompt:
      'Invierte ₡5 000 000 y un año después el estado de cuenta dice ₡3 500 000. ¿Qué hace?',
    options: [
      { id: 'vende', label: 'Vendo todo para no perder más', score: 0 },
      { id: 'parte', label: 'Vendo una parte y espero', score: 1 },
      { id: 'sigue', label: 'No vendo y sigo con el plan', score: 2 },
    ],
  },
  {
    id: 'experiencia',
    dimension: 'tolerancia',
    prompt: '¿Ya vivió una caída así con plata suya invertida?',
    options: [
      { id: 'vendio', label: 'Sí, y vendí', score: 0 },
      { id: 'nunca', label: 'Nunca me ha tocado', score: 1 },
      { id: 'aguanto', label: 'Sí, y no vendí', score: 2 },
    ],
  },
  {
    id: 'trato',
    dimension: 'tolerancia',
    prompt: '¿Cuál de estos caminos a diez años le quita menos el sueño?',
    options: [
      {
        id: 'calma',
        label: 'Crecer poco y casi no ver años en rojo',
        score: 0,
      },
      {
        id: 'medio',
        label: 'Crecer algo más y aceptar algunos años malos',
        score: 1,
      },
      {
        id: 'maximo',
        label: 'Buscar el mayor crecimiento aunque un año pierda un tercio',
        score: 2,
      },
    ],
  },
]

/** The option that marks a stated tolerance nobody has tested yet. */
export const MIRROR_UNTESTED = { question: 'experiencia', option: 'nunca' }

/** Highest total of each dimension that still counts as low, then as medium. */
export const MIRROR_CUTS = { low: 2, medium: 4 }

export const MIRROR_LEVELS: Record<MirrorLevel, string> = {
  baja: 'Baja',
  media: 'Media',
  alta: 'Alta',
}

export const MIRROR_DIMENSIONS: Record<MirrorDimension, string> = {
  capacidad: 'Capacidad',
  tolerancia: 'Tolerancia',
}

export const MIRROR_HINTS: Record<MirrorDimension, string> = {
  capacidad: 'Plazo, colchón y deudas',
  tolerancia: 'Reacción, experiencia y preferencia',
}

export const MIRROR_TEXTS = {
  pending:
    'Responda las seis preguntas. El resultado solo describe lo que usted contestó y no recomienda ningún reparto.',
  capacityShort:
    'Su ánimo para aguantar caídas va más allá de lo que su situación permite. Con poco plazo, poco colchón o deudas caras, una caída puede obligar a vender en el peor momento aunque haya ánimo para esperar. Cuando las dos medidas no coinciden, manda la más baja.',
  willingnessShort:
    'Su situación aguantaría caídas más fuertes de las que usted dice tolerar. En la práctica manda la medida más baja: un reparto que usted no soporta ver caer se termina vendiendo en el peor momento. El precio de ir con menos riesgo es un rendimiento esperado menor a largo plazo.',
  bothLow:
    'Sus respuestas describen poco margen para ver caer la plata, tanto por su situación como por su ánimo. Una caída fuerte de las acciones podría llegar cuando la plata hace falta o cuando no hay con qué esperar. El trato que usted expresa es cuidar el monto antes que hacerlo crecer.',
  bothMedium:
    'Sus respuestas describen un punto medio: algo de plazo y de colchón, y disposición a ver algunos años malos sin vender. El trato que usted expresa es aceptar caídas moderadas a cambio de crecer más que con solo renta fija.',
  bothHigh:
    'Plazo largo, colchón y ánimo para aguantar: sus respuestas describen a alguien que acepta caídas fuertes a cambio de más rendimiento esperado. Ese trato incluye años en que el saldo baja un tercio o más.',
  untested:
    ' Usted todavía no ha vivido una caída con plata propia, así que su respuesta sobre qué haría es una suposición hasta que le toque.',
}

/* ── shares and bonds dial ── */

export const EQUITY_OPTIONS: EquityOption[] = [
  { value: 'sp500', label: 'S&P 500' },
  { value: 'world', label: 'MSCI World' },
]

export const DIAL_FIELDS: SliderDefinition<DialFieldId>[] = [
  {
    id: 'shares',
    label: 'Acciones en la mezcla (el resto va a bonos)',
    min: 0,
    max: 100,
    step: 10,
    initial: 60,
    format: 'number',
  },
]

/** Share of equities of each bar in the dial's two charts, in whole percent. */
export const DIAL_STEPS = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

export const DIAL_RETURN_SERIES: ChartSeries[] = [
  { key: 'rendimiento', label: 'Rendimiento anualizado', color: 'bull' },
]

export const DIAL_FALL_SERIES: ChartSeries[] = [
  { key: 'peor', label: 'Peor año calendario', color: 'bear' },
]

export const DIAL_SOURCES: Source[] = [
  RETURN_SOURCES.SP500_TR,
  RETURN_SOURCES.MSCI_WORLD,
  RETURN_SOURCES.NOVEL_INVESTOR,
  RETURN_SOURCES.FRED_CPI,
]

/* ── allocation builder ── */

/** Mixes that show how the mechanics work. None is a suggestion. */
export const MIX_PRESETS: MixPreset[] = [
  {
    id: 'regiones',
    label: 'Tres regiones y bonos',
    weights: {
      sp500: 35,
      nasdaq100: 0,
      world: 0,
      eafe: 20,
      em: 10,
      usAgg: 30,
      tbill: 5,
    },
  },
  {
    id: 'mundo-bonos',
    label: '60% mundo, 40% bonos',
    weights: {
      sp500: 0,
      nasdaq100: 0,
      world: 60,
      eafe: 0,
      em: 0,
      usAgg: 40,
      tbill: 0,
    },
  },
  {
    id: 'solo-sp500',
    label: 'Solo S&P 500',
    weights: {
      sp500: 100,
      nasdaq100: 0,
      world: 0,
      eafe: 0,
      em: 0,
      usAgg: 0,
      tbill: 0,
    },
  },
  {
    id: 'iguales',
    label: 'Partes iguales',
    weights: {
      sp500: 15,
      nasdaq100: 15,
      world: 14,
      eafe: 14,
      em: 14,
      usAgg: 14,
      tbill: 14,
    },
  },
  {
    id: 'bonos-letras',
    label: 'Mitad bonos, mitad letras',
    weights: {
      sp500: 0,
      nasdaq100: 0,
      world: 0,
      eafe: 0,
      em: 0,
      usAgg: 50,
      tbill: 50,
    },
  },
]

export const INITIAL_PRESET = MIX_PRESETS[0]

export const BUILDER_SERIES: ChartSeries[] = [
  { key: 'mezcla', label: 'Su mezcla', color: 'signal', kind: 'area' },
  {
    key: 'inflacion',
    label: 'Lo que pidió la inflación de EE. UU.',
    color: 'muted',
    dashed: true,
  },
]

export const BUILDER_SOURCES: Source[] = Object.values(RETURN_SOURCES)

export const CORRELATION_BASE: AssetKey = 'sp500'

export const CORRELATION_SERIES: ChartSeries[] = [
  { key: 'correlacion', label: 'Correlación con el S&P 500', color: 'signal' },
]

/* ── currency lens ── */

/**
 * The starting values replay a real case, rounded to the sliders' steps: the
 * S&P 500 with dividends from the end of 2022 to the end of 2025, bought at
 * the MONEX close of 2022 and valued at the rate of 2 January 2026.
 */
export const CURRENCY_FIELDS: SliderDefinition<CurrencyFieldId>[] = [
  {
    id: 'dollarReturn',
    label: 'Rendimiento acumulado en dólares',
    min: -0.6,
    max: 1.5,
    step: 0.01,
    initial: 0.86,
    format: 'signed-percent',
  },
  {
    id: 'buyRate',
    label: 'Tipo de cambio al comprar los dólares',
    min: 400,
    max: 700,
    step: 1,
    initial: 597,
    format: 'colones',
  },
  {
    id: 'sellRate',
    label: 'Tipo de cambio al volver a colones',
    min: 400,
    max: 700,
    step: 1,
    initial: 497,
    format: 'colones',
  },
]

export const CURRENCY_SERIES: ChartSeries[] = [
  { key: 'valor', label: 'Variación', color: 'signal' },
]

/** Colones the lens follows through the round trip. */
export const LENS_AMOUNT = 1_000_000

/** Years of the S&P 500 record behind the lens's starting values. */
export const LENS_YEARS = { from: 2023, to: 2025 }

/* ── lump sum or instalments ── */

export const ENTRY_ASSETS: ChoiceOption<EntryAssetId>[] = [
  { value: 'sp500', label: 'S&P 500' },
  { value: 'world', label: 'MSCI World' },
  { value: 'em', label: 'MSCI Emergentes' },
]

export const ENTRY_FIELDS: SliderDefinition<EntryFieldId>[] = [
  {
    id: 'start',
    label: 'Año en que la plata está disponible',
    min: FIRST_YEAR,
    max: LAST_YEAR - 1,
    step: 1,
    initial: 2007,
    format: 'year',
  },
  {
    id: 'parts',
    label: 'Años para entrar por partes iguales',
    min: 2,
    max: 6,
    step: 1,
    initial: 3,
    format: 'years',
  },
]

/** The plan the prose quotes: the S&P 500 in three yearly parts. */
export const ENTRY_EXAMPLE = { asset: 'sp500', parts: 3 } as const

/** The two-asset mix the prose quotes in the dial and the rebalancing runs. */
export const MIX_EXAMPLE = { shares: 60, equity: 'sp500' } as const

/** Stretches of the bundled table the prose quotes. */
export const PERIODS = {
  lostDecade: { from: 2000, to: 2009 },
  boom: { from: 1990, to: 1999 },
  bust: { from: 2000, to: 2002 },
  bothFell: 2022,
}

/** Dollars available on day one in the entry simulator. */
export const ENTRY_AMOUNT = 10_000

/** Years drawn after the last instalment, to show the gap staying put. */
export const ENTRY_TAIL = 5

export const ENTRY_PATH_SERIES: ChartSeries[] = [
  { key: 'unico', label: 'Monto único', color: 'signal' },
  { key: 'partes', label: 'Por partes', color: 'alt' },
]

export const ENTRY_BAR_SERIES: ChartSeries[] = [
  { key: 'ventaja', label: 'Ventaja del monto único', color: 'signal' },
]

export const ENTRY_SOURCES: Source[] = [
  RETURN_SOURCES.SP500_TR,
  RETURN_SOURCES.MSCI_WORLD,
  RETURN_SOURCES.MSCI_ACWI,
  RETURN_SOURCES.NOVEL_INVESTOR,
  RETURN_SOURCES.DAMODARAN,
]

/* ── rebalancing ── */

export const DRIFT_FIELDS: SliderDefinition<DriftFieldId>[] = [
  {
    id: 'target',
    label: 'Acciones al inicio (el resto va a bonos)',
    min: 10,
    max: 90,
    step: 5,
    initial: 60,
    format: 'number',
  },
  {
    id: 'start',
    label: 'Año de inicio',
    min: FIRST_YEAR,
    max: LAST_YEAR - 9,
    step: 1,
    initial: FIRST_YEAR,
    format: 'year',
  },
]

/** Start years of the two rebalancing runs the prose quotes. */
export const DRIFT_STARTS = { first: 1990, later: 2000 }

/** Dollars both mixes start with in the rebalancing simulator. */
export const DRIFT_AMOUNT = 10_000

export const DRIFT_WEIGHT_SERIES: ChartSeries[] = [
  { key: 'sinTocar', label: 'Sin tocar', color: 'signal', kind: 'area' },
  {
    key: 'objetivo',
    label: 'Rebalanceado cada enero',
    color: 'muted',
    dashed: true,
  },
]

export const DRIFT_BALANCE_SERIES: ChartSeries[] = [
  { key: 'sinTocar', label: 'Sin tocar', color: 'signal' },
  { key: 'rebalanceado', label: 'Rebalanceado cada enero', color: 'alt' },
]

export const DRIFT_SOURCES: Source[] = [
  RETURN_SOURCES.SP500_TR,
  RETURN_SOURCES.MSCI_WORLD,
  RETURN_SOURCES.NOVEL_INVESTOR,
]

/* ── what a yearly cost takes ── */

/** Assumptions of the cost table. The return is an assumption, not a forecast. */
export const COST_PLAN = { initial: 10_000, rate: 0.07, years: 30 }

/** Yearly cost on the balance of each row, as a fraction. */
export const COST_LEVELS = [0.001, 0.005, 0.01, 0.02]

export const COST_COLUMNS: CompareColumn[] = [
  { id: 'saldo', label: 'Saldo a los 30 años' },
  { id: 'merma', label: 'Frente a no pagar ningún costo' },
]

/* ── tables ── */

export const BALANCE_COLUMNS: CompareColumn[] = [
  { id: 'moneda', label: 'En qué moneda está' },
  { id: 'parecido', label: 'A qué se parece' },
  { id: 'aporte', label: 'Qué pone en el conjunto' },
]

export const BALANCE_ROWS: CompareRow[] = [
  {
    id: 'rop',
    label: 'ROP',
    cells: {
      moneda: 'Colones, con una parte invertida fuera del país',
      parecido: 'Un fondo mixto que usted no escoge título por título',
      aporte:
        'Títulos del sector público costarricense y una parte en mercados internacionales.',
    },
  },
  {
    id: 'ivm',
    label: 'Pensión de la Caja',
    cells: {
      moneda: 'Colones',
      parecido: 'Una renta de por vida',
      aporte: 'Un ingreso futuro que no sube ni baja con la bolsa.',
    },
  },
  {
    id: 'casa',
    label: 'Casa propia',
    cells: {
      moneda: 'Colones o dólares, según cómo se venda o se alquile',
      parecido: 'Un solo activo, grande, que no se vende por pedazos',
      aporte:
        'Ahorra el alquiler y concentra mucho patrimonio en una dirección.',
    },
  },
  {
    id: 'salario',
    label: 'Salario',
    cells: {
      moneda: 'Colones o dólares, según el patrono',
      parecido: 'Un bono que paga cada mes mientras dure el trabajo',
      aporte: 'Cuanto más estable es, más caídas aguanta el resto.',
    },
  },
  {
    id: 'deudas',
    label: 'Deudas',
    cells: {
      moneda: 'Colones o dólares',
      parecido: 'Una inversión al revés, con costo seguro',
      aporte:
        'Pagar una deuda equivale a ganar su tasa de interés sin riesgo. Si está en dólares y el salario en colones, suma riesgo cambiario.',
    },
  },
  {
    id: 'ahorros',
    label: 'Cuenta de ahorros y certificados',
    cells: {
      moneda: 'Colones o dólares',
      parecido: 'Efectivo y renta fija de corto plazo',
      aporte: 'El fondo de emergencia y la plata que tiene fecha cercana.',
    },
  },
]

export const POLICY_COLUMNS: CompareColumn[] = [
  { id: 'pregunta', label: 'Qué deja escrito' },
  { id: 'ejemplo', label: 'Cómo se redacta (ejemplo inventado)' },
]

export const POLICY_ROWS: CompareRow[] = [
  {
    id: 'meta',
    label: 'Meta y moneda',
    cells: {
      pregunta:
        'Para qué es la plata, cuánta hace falta y en qué moneda se va a gastar.',
      ejemplo: 'Complementar la pensión a partir de 2050, en colones.',
    },
  },
  {
    id: 'plazo',
    label: 'Plazo',
    cells: {
      pregunta: 'Cuándo empieza a salir la plata.',
      ejemplo: 'Faltan 24 años. Nada sale antes.',
    },
  },
  {
    id: 'reparto',
    label: 'Reparto objetivo',
    cells: {
      pregunta:
        'Qué porcentaje va a cada clase de activo y qué cuenta dentro del total.',
      ejemplo:
        '70% en acciones de todo el mundo y 30% en bonos. El ROP y la casa se anotan aparte.',
    },
  },
  {
    id: 'aportes',
    label: 'Aportes',
    cells: {
      pregunta: 'Cuánto se aporta, cada cuánto y por cuál vía.',
      ejemplo: 'US$150 el día de pago, todos los meses.',
    },
  },
  {
    id: 'rebalanceo',
    label: 'Rebalanceo',
    cells: {
      pregunta: 'Cuándo y cómo se vuelve al reparto.',
      ejemplo:
        'Cada enero, o cuando una clase se aleje 5 puntos. Primero con los aportes; vender es lo último.',
    },
  },
  {
    id: 'caidas',
    label: 'Caídas',
    cells: {
      pregunta: 'Qué hace si el portafolio cae 30%.',
      ejemplo: 'Sigo aportando igual y releo este papel antes de tocar nada.',
    },
  },
  {
    id: 'costos',
    label: 'Costos',
    cells: {
      pregunta: 'Cuánto acepta pagar al año en comisiones.',
      ejemplo: 'No más de 0,3% al año entre comisiones de fondos y custodia.',
    },
  },
  {
    id: 'revision',
    label: 'Revisión',
    cells: {
      pregunta: 'Qué motivos permiten cambiar el plan.',
      ejemplo:
        'Una vez al año, o si cambia la meta, el ingreso o la familia. Una noticia no es motivo.',
    },
  },
]

/* ── dated figures quoted in the prose, each beside its source below ── */

/** SOURCES.ROP_LA_NACION, ROP_COMISION and ROP_RENDIMIENTOS. */
export const ROP_FACTS = {
  contribution: 0.0425,
  workerShare: 0.01,
  employerShare: 0.0325,
  fee: 0.0035,
  /** System-wide, nominal, in colones, ten years to 31 January 2026. */
  tenYearReturn: 0.0863,
  returnAsOf: '2026-01-31',
  /** Popular Pensiones' ROP fund in January 2026. */
  popularAbroad: 0.4165,
  popularLocalPublic: 0.5455,
  /** Yearly fee on balance of voluntary funds in colones, January 2026. */
  voluntaryFee: 0.015,
}

/** SOURCES.BAC_PENSION_VOLUNTARIA: article 71 of Ley 7983. */
export const VOLUNTARY_FACTS = {
  exemptShare: 0.1,
  withdrawalAge: 57,
  minimumMonths: 66,
}

/** MONEX weighted averages, colones per dollar. */
export const EXCHANGE_FACTS = {
  /** SOURCES.TC_EL_FINANCIERO_2022. */
  peak: 696.76,
  peakDate: '2022-06-21',
  end2022: 597.34,
  /** SOURCES.TC_OBSERVADOR_2026. */
  recent: 442.88,
  recentDate: '2026-12-02',
  start2026: 497.07,
  start2026Date: '2026-01-02',
  /** SOURCES.TC_DELFINO_2018. */
  start2018: 569.8,
  end2018: 609.57,
  rise2018: 0.0697,
}

/** SOURCES.BCCR_IMCE: average share of private credit in foreign currency during 2026. */
export const CREDIT_IN_DOLLARS = 0.31

/** SOURCES.UBS_YEARBOOK_2026. */
export const LONG_RUN_FACTS = {
  from: 1900,
  to: 2025,
  /** What one US dollar invested in the US in 1900 became, nominal. */
  shares: 124_854,
  bonds: 284,
  bills: 69,
  /** Yearly US inflation over the same stretch. */
  inflation: 0.029,
  /** US share of the value of the world's equity markets. */
  usShareOfWorld: 0.62,
}

/** SOURCES.BESSEMBINDER_2018: US common stocks, 1926 to 2016. */
export const CONCENTRATION_FACTS = { from: 1926, to: 2016, winners: 0.04 }

/** SOURCES.LAZYPORTFOLIO_SPY: S&P 500 with dividends, month-end data. */
export const CRISIS_FACTS = { fall: 0.508, monthsToRecover: 53 }

/** SOURCES.VANGUARD_2026 and VANGUARD_2023. */
export const ENTRY_FACTS = {
  /** MSCI World, one-year windows: lump sum against three monthly parts. */
  from: 1976,
  to: 2026,
  windows: 590,
  lumpWins: 0.67,
  /** Same test with the waiting cash earning the Treasury-bill rate. */
  lumpWinsOverBills: 0.61,
  /** US stocks from 1979, lump sum against six monthly parts. */
  sixMonthsFrom: 1979,
  lumpWinsSixMonthsUs: 0.724,
  /** 2023 study: three monthly parts against staying in cash. */
  splitBeatsCash: 0.69,
}

/** SOURCES.MORNINGSTAR_GAP and JPMORGAN_DIAS_2025. */
export const BEHAVIOUR_FACTS = {
  funds: 23_000,
  investorReturn: 0.087,
  fundReturn: 0.099,
  gap: 0.012,
  calmGap: 0.004,
  wildGap: 0.02,
  bestDays: 10,
  bestDaysNearWorst: 7,
  nearDays: 15,
}

/* ── review ── */

export const KEY_POINTS = [
  'Un portafolio empieza por la meta, el plazo y la moneda en que se va a gastar la plata, y cuenta lo que ya se tiene: ROP, casa, salario y deudas.',
  'De 1990 a 2025, cuanto más pesaron las acciones frente a los bonos, más rindió la mezcla y más hondo fue su peor año.',
  'Diversificar entre activos, regiones y monedas reduce el daño de que falle uno solo. No evita años como 2022, cuando acciones y bonos cayeron a la vez.',
  'Con la plata ya disponible, invertirla de una vez terminó adelante cerca de dos de cada tres veces en el estudio de Vanguard. Aportar parte del salario cada mes es invertir cada monto apenas existe.',
  'Rebalancear mantiene el riesgo que usted escogió, y un plan escrito le evita decidir en medio de una caída.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'capacidad',
    prompt:
      'Laura tiene 28 años, trabajo estable y dice que aguantaría una caída de 40%. La plata es para la prima de una casa dentro de dos años. ¿Qué limita el riesgo que cabe en ese portafolio?',
    options: [
      { id: 'a', text: 'Su edad.' },
      {
        id: 'b',
        text: 'El plazo de dos años, que no da tiempo de recuperarse de una caída.',
      },
      { id: 'c', text: 'Su tolerancia a las pérdidas.' },
      { id: 'd', text: 'El rendimiento histórico de las acciones.' },
    ],
    answer: 'b',
    explanation:
      'El ánimo para aguantar caídas no cambia la fecha en que hace falta la plata. Con dos años de plazo manda la capacidad: una caída fuerte puede seguir sin recuperarse el día de pagar la prima.',
  },
  {
    id: 'correlacion',
    prompt:
      'Dos activos tienen una correlación cercana a 1. Juntarlos en un portafolio…',
    options: [
      { id: 'a', text: 'Elimina el riesgo.' },
      {
        id: 'b',
        text: 'Reduce poco las caídas, porque suben y bajan casi al mismo tiempo.',
      },
      { id: 'c', text: 'Duplica el rendimiento.' },
      { id: 'd', text: 'Garantiza que uno suba cuando el otro baja.' },
    ],
    answer: 'b',
    explanation:
      'La correlación mide qué tan parecido se mueven dos activos. Cerca de 1 caen juntos y la mezcla diversifica poco. El alivio viene de activos con correlación baja, y aun esos pueden caer a la vez, como las acciones y los bonos en 2022.',
  },
  {
    id: 'colones',
    prompt:
      'Un portafolio rindió 20% en dólares mientras el tipo de cambio bajó de ₡600 a ₡480. Medido en colones, el resultado fue…',
    options: [
      { id: 'a', text: 'Una ganancia de 20%.' },
      { id: 'b', text: 'Una ganancia de 40%.' },
      { id: 'c', text: 'Una pérdida de 4%.' },
      { id: 'd', text: 'Ni ganancia ni pérdida.' },
    ],
    answer: 'c',
    explanation:
      'En colones cuenta el producto de los dos movimientos: 1,20 × 480 ÷ 600 = 0,96. El dólar perdió 20% frente al colón y se llevó toda la ganancia. Si la meta se paga en colones, ese es el resultado que importa.',
  },
  {
    id: 'monto-unico',
    prompt:
      'Según el estudio de Vanguard citado en esta lección, con la plata ya disponible, invertirla de una vez frente a repartirla en tres meses…',
    options: [
      { id: 'a', text: 'Perdió casi siempre.' },
      { id: 'b', text: 'Terminó adelante cerca de dos de cada tres veces.' },
      { id: 'c', text: 'Dio exactamente lo mismo.' },
      { id: 'd', text: 'Ganó siempre.' },
    ],
    answer: 'b',
    explanation:
      'El monto único ganó en 67% de los períodos de un año, porque los mercados subieron más veces de las que bajaron y la plata en espera rindió menos. Entrar por partes ganó en el tercio restante y salió mejor en los peores casos: quien lo escoge cede rendimiento esperado a cambio de un peor caso más suave.',
  },
  {
    id: 'rebalanceo',
    prompt:
      'Un portafolio de 60% acciones y 40% bonos lleva años sin tocarse y las acciones subieron mucho. Rebalancearlo significa…',
    options: [
      { id: 'a', text: 'Vender todo y esperar una caída para volver.' },
      {
        id: 'b',
        text: 'Vender parte de lo que más subió, o dirigir los aportes a lo que quedó atrás, hasta volver a 60 y 40.',
      },
      { id: 'c', text: 'Comprar más de lo que más subió.' },
      {
        id: 'd',
        text: 'Cambiar el reparto objetivo por el que dejó el mercado.',
      },
    ],
    answer: 'b',
    explanation:
      'Rebalancear devuelve el riesgo al nivel escogido. Con el S&P 500 desde 1990 dejó menos plata que dejar correr las acciones y, a cambio, evitó que el portafolio terminara con mucho más riesgo del planeado.',
  },
]

export const SOURCES = {
  ...RETURN_SOURCES,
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
  UBS_YEARBOOK_2026: {
    id: 'ubs-yearbook-2026',
    short: 'UBS',
    title: 'Global Investment Returns Yearbook 2026',
    publisher: 'UBS, con Dimson, Marsh y Staunton (comunicado de prensa)',
    url: 'https://www.ubs.com/global/en/media/display-page-ndp/en-20260303-global-investment-returns-yearbook-2026.html',
    published: '2026-03-03',
    accessed: '2026-12-06',
    note: 'Valor nominal al cierre de 2025 de un dólar invertido en Estados Unidos en 1900, rendimientos de mercados desarrollados y emergentes, y peso de Estados Unidos en el mercado mundial de acciones.',
  },
  BESSEMBINDER_2018: {
    id: 'bessembinder-2018',
    short: 'Bessembinder',
    title: 'Do stocks outperform Treasury bills?',
    publisher: 'Journal of Financial Economics, 129(3), 440–457',
    url: 'https://econpapers.repec.org/RePEc:eee:jfinec:v:129:y:2018:i:3:p:440-457',
    published: '2018',
    accessed: '2026-12-06',
    note: 'Todas las acciones comunes de Estados Unidos en la base CRSP, 1926–2016.',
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
  BAC_PENSION_VOLUNTARIA: {
    id: 'bac-pension-voluntaria',
    short: 'BAC',
    title: 'Pensión complementaria voluntaria',
    publisher: 'BAC Credomatic',
    url: 'https://www.baccredomatic.com/es-cr/personas/pensiones/pension-complementaria-voluntaria',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Página informativa de la operadora sobre el incentivo del artículo 71 de la Ley 7983. La página no trae fecha de publicación.',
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
  VANGUARD_2026: {
    id: 'vanguard-lump-sum-2026',
    short: 'Vanguard',
    title:
      'Lump-sum versus cost averaging: Don’t let the decision become the cost',
    publisher: 'Vanguard Research (Finlay y Zorn)',
    url: 'https://corporate.vanguard.com/content/dam/corp/research/pdf/lump_sum_vs_cost_averaging.pdf',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'MSCI World, 1976–2026, 590 ventanas móviles de un año.',
  },
  VANGUARD_2023: {
    id: 'vanguard-cost-averaging-2023',
    short: 'Vanguard',
    title: 'Cost averaging: Invest now or temporarily hold your cash?',
    publisher: 'Vanguard Research (Finlay y Zorn)',
    url: 'https://corporate.vanguard.com/content/dam/corp/research/pdf/cost_averaging_invest_now_or_temporarily_hold_your_cash.pdf',
    published: '2023-02',
    accessed: '2026-12-06',
    note: 'MSCI World, 1976–2022, horizontes móviles de un año.',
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
  JPMORGAN_DIAS_2025: {
    id: 'jpmorgan-mejores-dias-2025',
    short: 'J.P. Morgan',
    title:
      'Artículo sobre los mejores y los peores días del mercado (market timing)',
    publisher: 'J.P. Morgan Wealth Management, en chase.com',
    url: 'https://www.chase.com/personal/investments/learning-and-insights/article/market-timing-dangerous-habit',
    published: '2025-04-10',
    accessed: '2026-12-06',
    note: 'Veinte años anteriores a la publicación.',
  },
} satisfies Record<string, Source>

/** The S&P 500 record and the two exchange rates behind the currency lens. */
export const CURRENCY_SOURCES: Source[] = [
  RETURN_SOURCES.SP500_TR,
  SOURCES.TC_EL_FINANCIERO_2022,
  SOURCES.TC_OBSERVADOR_2026,
]

/* Terms that other lessons also define copy their data exactly. */
export const TERMS = {
  PORTAFOLIO: {
    id: 'portafolio',
    term: 'Portafolio',
    definition:
      'Conjunto de todas las inversiones de una persona, visto como una sola cosa.',
  },
  HORIZONTE: {
    id: 'horizonte',
    term: 'Horizonte',
    definition: 'Tiempo que falta para necesitar la plata invertida.',
  },
  CAPACIDAD_RIESGO: {
    id: 'capacidad-de-riesgo',
    term: 'Capacidad de riesgo',
    definition:
      'Pérdida que una persona puede sufrir sin dejar de cumplir sus metas. Depende del plazo, del ingreso, de las deudas y del fondo de emergencia.',
  },
  TOLERANCIA_RIESGO: {
    id: 'tolerancia-al-riesgo',
    term: 'Tolerancia al riesgo',
    definition:
      'Pérdida que una persona soporta sin abandonar su plan. Depende del ánimo y solo se conoce de verdad en una caída.',
  },
  ASIGNACION: {
    id: 'asignacion-de-activos',
    term: 'Asignación de activos',
    definition:
      'Reparto de un portafolio entre clases de activos como acciones, bonos y efectivo. En inglés, asset allocation.',
  },
  VOLATILIDAD: {
    id: 'volatilidad',
    term: 'Volatilidad',
    definition:
      'Medida de cuánto varían los rendimientos de un activo. Se expresa como desviación estándar anualizada.',
  },
  CAIDA_MAXIMA: {
    id: 'caida-maxima',
    term: 'Caída máxima',
    definition:
      'Mayor pérdida desde un punto alto hasta el punto más bajo que le siguió. En inglés, maximum drawdown.',
  },
  RENDIMIENTO_REAL: {
    id: 'rendimiento-real',
    term: 'Rendimiento real',
    definition:
      'Lo que gana un ahorro o una inversión después de descontar la inflación. Sin ese descuento se llama rendimiento nominal.',
  },
  DIVERSIFICACION: {
    id: 'diversificacion',
    term: 'Diversificación',
    definition:
      'Repartir la plata entre activos, regiones y monedas distintas para que el daño de uno solo no decida el resultado.',
  },
  CORRELACION: {
    id: 'correlacion',
    term: 'Correlación',
    definition:
      'Medida de qué tan parecido se mueven dos activos, de −1 (opuestos) a 1 (idénticos).',
  },
  ROP: {
    id: 'rop',
    term: 'ROP',
    definition:
      'Régimen Obligatorio de Pensiones Complementarias: cuenta individual de cada trabajador asalariado, administrada por una operadora de pensiones.',
  },
  APORTES_PERIODICOS: {
    id: 'aportes-periodicos',
    term: 'Aportes periódicos',
    definition:
      'Invertir montos fijos cada cierto tiempo. Cuando se reparte así una suma que ya se tiene, en inglés se le llama dollar-cost averaging.',
  },
  REBALANCEO: {
    id: 'rebalanceo',
    term: 'Rebalanceo',
    definition:
      'Volver un portafolio a su reparto objetivo, vendiendo parte de lo que subió o dirigiendo los aportes a lo que quedó atrás.',
  },
  BRECHA_COMPORTAMIENTO: {
    id: 'brecha-de-comportamiento',
    term: 'Brecha de comportamiento',
    definition:
      'Diferencia entre el rendimiento de un fondo y lo que ganan en promedio quienes invierten en él, por el momento en que meten y sacan plata.',
  },
  POLITICA_INVERSION: {
    id: 'politica-de-inversion',
    term: 'Política de inversión',
    definition:
      'Documento corto donde el inversionista escribe su meta, su reparto y sus reglas antes de que el mercado lo ponga a prueba.',
  },
} satisfies Record<string, GlossaryTerm>
