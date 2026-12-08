import type {
  CostFieldId,
  DcaFieldId,
  DcaStart,
  Detail,
  FailedTokens,
  Fields,
  HistoryMode,
  HistoryRow,
  HistoryView,
  ImpactFieldId,
  MiningFieldId,
  MiningPayload,
  MiningState,
  SavedSnapshot,
  SupplyFieldId,
  VerdictRound,
} from '@/app/(es)/bitcoin-y-cripto/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import { RETURN_SOURCES } from '@/lib/data/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'bitcoin-y-cripto'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'que-es', title: 'Un registro que nadie controla' },
  { id: 'oferta', title: 'Una oferta escrita en el código' },
  { id: 'mineria', title: 'Cómo se cierra un bloque' },
  { id: 'llaves', title: 'Quién tiene las llaves' },
  { id: 'precio', title: 'Un precio que cae a la mitad con frecuencia' },
  { id: 'comprar', title: 'Comprar por partes y cuánto tener' },
  { id: 'otras', title: 'Ether, stablecoins y miles de tokens' },
  { id: 'riesgos', title: 'Cómo se pierde la plata' },
  { id: 'costa-rica', title: 'Cripto desde Costa Rica' },
  { id: 'repaso', title: 'Repaso' },
]

/* ── Live panel ────────────────────────────────────────────────────────── */

export const LIVE_ENDPOINT = '/api/bitcoin'

/** Read on 6 and 7 December 2026 from the sources cited in the panel. */
export const SAVED_SNAPSHOT: SavedSnapshot = {
  priceUsd: 46_391,
  colonesPerDollar: 445.26,
  height: 979_113,
  feeFast: 4,
  feeSlow: 1,
  asOf: '2026-12-06',
}

/* ── Supply schedule ───────────────────────────────────────────────────── */

export const MAX_SUPPLY = 21_000_000
export const INITIAL_SUBSIDY = 50
export const BLOCKS_PER_HALVING = 210_000
/** 144 blocks a day at the ten-minute target. */
export const BLOCKS_PER_YEAR = 52_560

/**
 * Start of each issuance era as a decimal year. The first five come from the
 * months of the genesis block and the four halvings; later ones assume four
 * years between halvings.
 */
export const ERA_START_YEARS = [
  2009.0, 2012.9, 2016.5, 2020.4, 2024.3, 2028.3, 2032.3, 2036.3, 2040.3,
  2044.3, 2048.3, 2052.3, 2056.3, 2060.3, 2064.3,
]

export const SUPPLY_YEARS = { FIRST: 2009, LAST: 2060 }

export const SUPPLY_FIELDS: Fields<SupplyFieldId> = [
  {
    id: 'year',
    label: 'Año',
    min: 2010,
    max: 2060,
    step: 1,
    initial: 2026,
    format: 'year',
  },
]

export const SUPPLY_SERIES: ChartSeries[] = [
  {
    key: 'supply',
    label: 'Millones de BTC emitidos',
    color: 'btc',
    kind: 'area',
  },
]

/* ── Mining demo ───────────────────────────────────────────────────────── */

export const SHA256_INIT = [
  0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c,
  0x1f83d9ab, 0x5be0cd19,
]

export const SHA256_K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
  0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
  0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
  0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
  0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
  0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
  0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
  0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
  0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]

/** A made-up hash standing in for the block before the toy block. */
export const PREVIOUS_HASH = '0000a3f19c2e'

/** Most nonces one press of "Minar" will try. */
export const MINE_LIMIT = 300_000

export const MINING_PAYLOADS: MiningPayload[] = [
  { value: 'original', label: 'Original', text: 'Ana paga 0,010 BTC a Luis' },
  {
    value: 'monto',
    label: 'Monto alterado',
    text: 'Ana paga 9,010 BTC a Luis',
  },
  {
    value: 'destino',
    label: 'Otro destinatario',
    text: 'Ana paga 0,010 BTC a Eva',
  },
]

export const MINING_START: MiningState = {
  payload: 'original',
  nonce: 0,
  attempts: 0,
}

export const MINING_FIELDS: Fields<MiningFieldId> = [
  {
    id: 'difficulty',
    label: 'Dificultad (ceros al inicio del hash)',
    min: 1,
    max: 4,
    step: 1,
    initial: 3,
    format: 'number',
  },
]

/* ── Custody ───────────────────────────────────────────────────────────── */

export const CUSTODY_OPTIONS: ChoiceOption[] = [
  { value: 'exchange', label: 'En la plataforma' },
  { value: 'app', label: 'Billetera en el teléfono' },
  { value: 'hardware', label: 'Billetera física' },
  { value: 'etf', label: 'ETF en un bróker' },
]

export const CUSTODY_DETAILS: Record<string, Detail> = {
  exchange: {
    stats: [
      { id: 'keys', label: 'Tiene las llaves', value: 'La plataforma' },
      {
        id: 'recovery',
        label: 'Si olvida la clave',
        value: 'Soporte',
        hint: 'Con verificación de identidad',
      },
      { id: 'cost', label: 'Costo', value: 'Comisión por operar' },
    ],
    rows: [
      {
        id: 'own',
        label: 'Qué tiene usted',
        text: 'Un saldo en la base de datos de la empresa. Es una promesa de pago, no monedas a su nombre en la red.',
      },
      {
        id: 'lose',
        label: 'Cómo se pierde',
        text: 'Quiebra, fraude o robo a la plataforma, retiros congelados, o alguien que entra a su cuenta con una clave filtrada o un duplicado de su línea telefónica.',
      },
      {
        id: 'reduce',
        label: 'Qué baja el riesgo',
        text: 'Clave única, segundo factor con aplicación en lugar de SMS, lista de direcciones de retiro permitidas y dejar ahí solo lo que va a operar.',
      },
    ],
    reading:
      'Es la forma más cómoda de comprar y vender. A cambio, usted depende de que la empresa siga existiendo y pague.',
  },
  app: {
    stats: [
      { id: 'keys', label: 'Tiene las llaves', value: 'Usted' },
      {
        id: 'recovery',
        label: 'Si pierde el teléfono',
        value: 'Frase semilla',
        hint: 'Sin la frase no hay recuperación',
      },
      { id: 'cost', label: 'Costo', value: 'Comisión de red' },
    ],
    rows: [
      {
        id: 'own',
        label: 'Qué tiene usted',
        text: 'Las llaves, guardadas en un aparato que pasa conectado a internet.',
      },
      {
        id: 'lose',
        label: 'Cómo se pierde',
        text: 'Aplicaciones falsas, programas maliciosos, páginas que piden la frase semilla, o un teléfono perdido sin respaldo de la frase.',
      },
      {
        id: 'reduce',
        label: 'Qué baja el riesgo',
        text: 'Descargar la billetera desde el sitio oficial, anotar la frase en papel y no escribirla nunca en una página, un chat o una foto.',
      },
    ],
    reading:
      'Sirve para montos pequeños y pagos frecuentes. Nadie puede congelarle el saldo, y nadie puede devolvérselo si entrega la frase.',
  },
  hardware: {
    stats: [
      { id: 'keys', label: 'Tiene las llaves', value: 'Usted' },
      {
        id: 'recovery',
        label: 'Si se daña el aparato',
        value: 'Frase semilla',
        hint: 'Se restaura en otro dispositivo',
      },
      {
        id: 'cost',
        label: 'Costo',
        value: 'Desde ₡29 200',
        hint: 'Precio de lista al 6 de diciembre de 2026',
      },
    ],
    rows: [
      {
        id: 'own',
        label: 'Qué tiene usted',
        text: 'Las llaves, dentro de un dispositivo que firma las transacciones sin exponerlas a la computadora ni al teléfono.',
      },
      {
        id: 'lose',
        label: 'Cómo se pierde',
        text: 'Perder la frase y el aparato, guardar la frase en una foto o en la nube, comprar el dispositivo a un revendedor, o aprobar una transacción sin leer la pantalla.',
      },
      {
        id: 'reduce',
        label: 'Qué baja el riesgo',
        text: 'Comprar al fabricante, guardar la frase en papel o metal en dos lugares, y revisar en la pantalla del aparato la dirección y el monto antes de firmar.',
      },
    ],
    reading:
      'Es el estándar para ahorros que no se van a mover. La seguridad pasa a depender de cómo guarde usted doce o veinticuatro palabras.',
  },
  etf: {
    stats: [
      { id: 'keys', label: 'Tiene las llaves', value: 'El custodio del fondo' },
      {
        id: 'recovery',
        label: 'Si olvida la clave',
        value: 'Soporte del bróker',
      },
      {
        id: 'cost',
        label: 'Costo',
        value: '0,25% anual',
        hint: 'Comisión del fondo más grande, más las del bróker',
      },
    ],
    rows: [
      {
        id: 'own',
        label: 'Qué tiene usted',
        text: 'Participaciones de un fondo que compra bitcoin. No puede retirar monedas ni usarlas para pagar.',
      },
      {
        id: 'lose',
        label: 'Cómo se pierde',
        text: 'Igual que con las monedas cuando el precio cae. Además, el fondo solo se negocia en horario de bolsa, mientras bitcoin se mueve todos los días.',
      },
      {
        id: 'reduce',
        label: 'Qué tomar en cuenta',
        text: 'Los fondos domiciliados en Estados Unidos cuentan como activos situados allá. Las lecciones 2 y 4 explican qué implica eso para un residente en Costa Rica.',
      },
    ],
    reading:
      'Cambia el riesgo de guardar llaves por el de un fondo y un bróker regulados. El riesgo de precio es el mismo.',
  },
}

/* ── Address drill ─────────────────────────────────────────────────────── */

export const ADDRESS_ROUNDS: VerdictRound[] = [
  {
    id: 'a1',
    prompt: 'Usted copió la primera. La billetera muestra la segunda.',
    lines: [
      'bc1q7k2m9xv4h8ptz3nw6ye5ruf0adjc8ls2gq4mxe',
      'bc1q7k2m9xv4h8ptz3nw6ye5ruf0adjc8ls2gq4mxe',
    ],
    truth: true,
    explanation:
      'Coinciden carácter por carácter. Revisar toda la dirección toma diez segundos y es la única comprobación que sirve.',
  },
  {
    id: 'a2',
    prompt: 'Aparece en su historial una dirección que se parece a la suya.',
    lines: [
      'bc1q7k2m9xv4h8ptz3nw6ye5ruf0adjc8ls2gq4mxe',
      'bc1q7k2m4rd9s0lhc6va3tj8wnfy5upe2zx7gq4mxe',
    ],
    truth: false,
    explanation:
      'Empieza y termina igual, pero el centro es otro. Así funciona el envenenamiento de direcciones: alguien le manda un monto mínimo desde una dirección parecida para que usted la copie del historial.',
  },
  {
    id: 'a3',
    prompt: 'Pegó la dirección desde el portapapeles.',
    lines: [
      'bc1qm3e8ty5wd0znr7hcx2va9kpu6lgsj4f0q8w2tn',
      'bc1qm3e8ty5wd0znr7hcx2va9kpu6lgsj4f0q8w2tn',
    ],
    truth: true,
    explanation:
      'Es la misma. Algunos programas maliciosos cambian lo que usted copió en el portapapeles, así que hay que comparar cada vez, aunque casi siempre coincida.',
  },
  {
    id: 'a4',
    prompt: 'La página de pago muestra un código QR y esta dirección debajo.',
    lines: [
      'bc1qm3e8ty5wd0znr7hcx2va9kpu6lgsj4f0q8w2tn',
      'bc1qm3e8ty5wd0znr7hcx2va9kpu6lgsj4f0q8w2tm',
    ],
    truth: false,
    explanation:
      'Solo cambia el último carácter. Un envío a una dirección equivocada no tiene reversa ni a quién reclamarle.',
  },
  {
    id: 'a5',
    prompt: 'Le reenviaron la dirección por un chat.',
    lines: [
      'bc1q0vc6n2xj8fz4ey7sw3adh5tkr9upgml0c5d8ra',
      'bc1q0vc6n2xj8fz4ey7sw3abh5tkr9upgml0c5d8ra',
    ],
    truth: false,
    explanation:
      'Cambia una letra a la mitad. Para montos importantes, mande primero una prueba pequeña y confirme con el destinatario que llegó.',
  },
]

/* ── Price history ─────────────────────────────────────────────────────── */

export const HISTORY_OPTIONS: ChoiceOption<HistoryMode>[] = [
  { value: 'rendimiento', label: 'Rendimiento' },
  { value: 'volatilidad', label: 'Volatilidad' },
  { value: 'correlacion', label: 'Correlación' },
]

/** Fractions. 2026 runs to 6 December (bitcoin) and 4 December (Nasdaq-100). */
export const HISTORY: HistoryRow[] = [
  {
    year: '2018',
    rendimiento: { btc: -0.734, nasdaq: -0.0104 },
    volatilidad: { btc: 0.8, nasdaq: 0.228 },
    correlacion: { btc: 0.07, nasdaq: null },
  },
  {
    year: '2019',
    rendimiento: { btc: 0.941, nasdaq: 0.3796 },
    volatilidad: { btc: 0.7, nasdaq: 0.164 },
    correlacion: { btc: -0.09, nasdaq: null },
  },
  {
    year: '2020',
    rendimiento: { btc: 3.046, nasdaq: 0.4758 },
    volatilidad: { btc: 0.81, nasdaq: 0.366 },
    correlacion: { btc: 0.46, nasdaq: null },
  },
  {
    year: '2021',
    rendimiento: { btc: 0.594, nasdaq: 0.2663 },
    volatilidad: { btc: 0.79, nasdaq: 0.185 },
    correlacion: { btc: 0.24, nasdaq: null },
  },
  {
    year: '2022',
    rendimiento: { btc: -0.642, nasdaq: -0.3297 },
    volatilidad: { btc: 0.66, nasdaq: 0.325 },
    correlacion: { btc: 0.58, nasdaq: null },
  },
  {
    year: '2023',
    rendimiento: { btc: 1.558, nasdaq: 0.5381 },
    volatilidad: { btc: 0.47, nasdaq: 0.181 },
    correlacion: { btc: 0.18, nasdaq: null },
  },
  {
    year: '2024',
    rendimiento: { btc: 1.208, nasdaq: 0.2488 },
    volatilidad: { btc: 0.56, nasdaq: 0.183 },
    correlacion: { btc: 0.31, nasdaq: null },
  },
  {
    year: '2025',
    rendimiento: { btc: -0.063, nasdaq: 0.2017 },
    volatilidad: { btc: 0.4, nasdaq: 0.235 },
    correlacion: { btc: 0.46, nasdaq: null },
  },
  {
    year: '2026*',
    rendimiento: { btc: -0.47, nasdaq: 0.065 },
    volatilidad: { btc: 0.49, nasdaq: 0.242 },
    correlacion: { btc: 0.43, nasdaq: null },
  },
]

export const HISTORY_VIEWS: Record<HistoryMode, Omit<HistoryView, 'data'>> = {
  rendimiento: {
    series: [
      { key: 'btc', label: 'Bitcoin', color: 'btc' },
      { key: 'nasdaq', label: 'Nasdaq-100', color: 'alt' },
    ],
    format: 'signed-percent',
    label:
      'Rendimiento por año calendario de bitcoin y del Nasdaq-100, de 2018 a 2026',
    reading:
      'Contando 2026 hasta el 6 de diciembre, bitcoin tuvo cuatro años negativos de nueve, tres de ellos con pérdidas cercanas o superiores a la mitad. El Nasdaq-100, que ya es un índice volátil, tuvo dos. Los años buenos de bitcoin también fueron mucho más grandes.',
  },
  volatilidad: {
    series: [
      { key: 'btc', label: 'Bitcoin', color: 'btc' },
      { key: 'nasdaq', label: 'Nasdaq-100', color: 'alt' },
    ],
    format: 'percent',
    label:
      'Volatilidad anualizada de bitcoin y del Nasdaq-100 por año, de 2018 a 2026',
    reading:
      'La volatilidad de bitcoin ha bajado con los años, pero sigue entre dos y cuatro veces la del Nasdaq-100. Una volatilidad anual de 50% equivale a movimientos diarios típicos de unos 3%.',
  },
  correlacion: {
    series: [{ key: 'btc', label: 'Bitcoin y Nasdaq-100', color: 'signal' }],
    format: 'decimal',
    label:
      'Correlación entre los rendimientos diarios de bitcoin y del Nasdaq-100 por año',
    reading:
      'Antes de 2020, bitcoin se movía casi sin relación con la bolsa. Desde entonces la correlación subió, y fue más alta en los años de tensión: 2020, 2022, 2025 y 2026. Cuando las acciones cayeron fuerte, bitcoin cayó con ellas.',
  },
}

/* ── Drawdowns ─────────────────────────────────────────────────────────── */

export const DRAWDOWN_OPTIONS: ChoiceOption[] = [
  { value: 'd2011', label: '2011' },
  { value: 'd2013', label: 'Abril 2013' },
  { value: 'd2014', label: '2013–2015' },
  { value: 'd2018', label: '2017–2018' },
  { value: 'd2021', label: 'Mediados de 2021' },
  { value: 'd2022', label: '2021–2022' },
  { value: 'd2026', label: '2025–2026' },
]

export const DRAWDOWN_DETAILS: Record<string, Detail> = {
  d2011: {
    stats: [
      { id: 'depth', label: 'Caída', value: '−93,2%', tone: 'bad' },
      { id: 'down', label: 'Hasta el mínimo', value: '164 días' },
      { id: 'back', label: 'Hasta recuperar el máximo', value: '630 días' },
      { id: 'gain', label: 'Subida para volver', value: '+1 371%' },
    ],
    rows: [
      { id: 'peak', label: 'Máximo', text: 'USD 33,80 el 11 de junio de 2011' },
      {
        id: 'trough',
        label: 'Mínimo',
        text: 'USD 2,30 el 22 de noviembre de 2011',
      },
      { id: 'recovered', label: 'Recuperó', text: 'El 2 de marzo de 2013' },
    ],
    reading:
      'La primera gran caída ocurrió cuando casi nadie tenía bitcoin. Los precios de esos años vienen de promedios diarios y son menos precisos.',
  },
  d2013: {
    stats: [
      { id: 'depth', label: 'Caída', value: '−70,6%', tone: 'bad' },
      { id: 'down', label: 'Hasta el mínimo', value: '7 días' },
      { id: 'back', label: 'Hasta recuperar el máximo', value: '210 días' },
      { id: 'gain', label: 'Subida para volver', value: '+240%' },
    ],
    rows: [
      {
        id: 'peak',
        label: 'Máximo',
        text: 'USD 231,05 el 10 de abril de 2013',
      },
      {
        id: 'trough',
        label: 'Mínimo',
        text: 'USD 68,00 el 17 de abril de 2013',
      },
      { id: 'recovered', label: 'Recuperó', text: 'El 6 de noviembre de 2013' },
    ],
    reading:
      'Siete días bastaron para perder siete de cada diez dólares. Las caídas de bitcoin no siempre dan tiempo de pensar.',
  },
  d2014: {
    stats: [
      { id: 'depth', label: 'Caída', value: '−84,9%', tone: 'bad' },
      { id: 'down', label: 'Hasta el mínimo', value: '406 días' },
      { id: 'back', label: 'Hasta recuperar el máximo', value: '1 176 días' },
      { id: 'gain', label: 'Subida para volver', value: '+562%' },
    ],
    rows: [
      {
        id: 'peak',
        label: 'Máximo',
        text: 'USD 1 136,90 el 5 de diciembre de 2013',
      },
      {
        id: 'trough',
        label: 'Mínimo',
        text: 'USD 172,00 el 15 de enero de 2015',
      },
      { id: 'recovered', label: 'Recuperó', text: 'El 23 de febrero de 2017' },
    ],
    reading:
      'En medio de esta caída quebró Mt. Gox, la plataforma donde se negociaba la mayoría de los bitcoins. Quien compró en el máximo esperó más de tres años.',
  },
  d2018: {
    stats: [
      { id: 'depth', label: 'Caída', value: '−83,8%', tone: 'bad' },
      { id: 'down', label: 'Hasta el mínimo', value: '364 días' },
      { id: 'back', label: 'Hasta recuperar el máximo', value: '1 080 días' },
      { id: 'gain', label: 'Subida para volver', value: '+517%' },
    ],
    rows: [
      {
        id: 'peak',
        label: 'Máximo',
        text: 'USD 19 650 el 16 de diciembre de 2017',
      },
      {
        id: 'trough',
        label: 'Mínimo',
        text: 'USD 3 183 el 15 de diciembre de 2018',
      },
      {
        id: 'recovered',
        label: 'Recuperó',
        text: 'El 30 de noviembre de 2020',
      },
    ],
    reading:
      'El auge de 2017 atrajo a millones de compradores nuevos cerca del máximo. Les tomó casi tres años volver a ver ese precio.',
  },
  d2021: {
    stats: [
      { id: 'depth', label: 'Caída', value: '−53,1%', tone: 'bad' },
      { id: 'down', label: 'Hasta el mínimo', value: '98 días' },
      { id: 'back', label: 'Hasta recuperar el máximo', value: '189 días' },
      { id: 'gain', label: 'Subida para volver', value: '+113%' },
    ],
    rows: [
      {
        id: 'peak',
        label: 'Máximo',
        text: 'USD 63 588 el 13 de abril de 2021',
      },
      {
        id: 'trough',
        label: 'Mínimo',
        text: 'USD 29 796 el 20 de julio de 2021',
      },
      { id: 'recovered', label: 'Recuperó', text: 'El 19 de octubre de 2021' },
    ],
    reading:
      'Una caída a la mitad dentro de un año que terminó con ganancia. En bitcoin, perder el 50% no significa que el ciclo alcista acabó.',
  },
  d2022: {
    stats: [
      { id: 'depth', label: 'Caída', value: '−76,7%', tone: 'bad' },
      { id: 'down', label: 'Hasta el mínimo', value: '378 días' },
      { id: 'back', label: 'Hasta recuperar el máximo', value: '847 días' },
      { id: 'gain', label: 'Subida para volver', value: '+329%' },
    ],
    rows: [
      {
        id: 'peak',
        label: 'Máximo',
        text: 'USD 67 555 el 8 de noviembre de 2021',
      },
      {
        id: 'trough',
        label: 'Mínimo',
        text: 'USD 15 760 el 21 de noviembre de 2022',
      },
      { id: 'recovered', label: 'Recuperó', text: 'El 4 de marzo de 2024' },
    ],
    reading:
      'El mínimo llegó diez días después de la quiebra de FTX. Antes habían caído Terra, Celsius y Three Arrows: la caída del precio y las quiebras se alimentaron entre sí.',
  },
  d2026: {
    stats: [
      { id: 'depth', label: 'Caída', value: '−65,5%', tone: 'bad' },
      { id: 'down', label: 'Hasta el mínimo', value: '425 días' },
      {
        id: 'back',
        label: 'Hasta recuperar el máximo',
        value: 'Sin recuperar',
      },
      { id: 'gain', label: 'Subida para volver', value: '+190%' },
    ],
    rows: [
      {
        id: 'peak',
        label: 'Máximo',
        text: 'USD 124 720 el 6 de octubre de 2025',
      },
      {
        id: 'trough',
        label: 'Mínimo hasta ahora',
        text: 'USD 43 023 el 5 de diciembre de 2026',
      },
      {
        id: 'recovered',
        label: 'Recuperó',
        text: 'No, al 6 de diciembre de 2026',
      },
    ],
    reading:
      'Es la caída en curso mientras se escribe esta lección, y nadie sabe si ya tocó fondo. Las tres caídas mayores al 75% desde 2013 tardaron entre 2,3 y 3,2 años en recuperarse, lo cual no garantiza nada sobre esta.',
  },
}

/* ── Periodic purchases ────────────────────────────────────────────────── */

/** Monthly amount the table below was computed with. */
export const DCA_UNIT = 100

/** USD 100 on the first day of each month, valued at USD 47 351 on 7 Dec 2026 (UTC). */
export const DCA_STARTS: DcaStart[] = [
  {
    id: 'dic-2017',
    label: 'dic 2017',
    when: 'diciembre de 2017',
    purchases: 109,
    invested: 10_900,
    value: 31_446,
    lumpGain: 336,
  },
  {
    id: 'ene-2019',
    label: 'ene 2019',
    when: 'enero de 2019',
    purchases: 96,
    invested: 9600,
    value: 23_216,
    lumpGain: 1138,
  },
  {
    id: 'ene-2020',
    label: 'ene 2020',
    when: 'enero de 2020',
    purchases: 84,
    invested: 8400,
    value: 13_661,
    lumpGain: 560,
  },
  {
    id: 'ene-2021',
    label: 'ene 2021',
    when: 'enero de 2021',
    purchases: 72,
    invested: 7200,
    value: 7878,
    lumpGain: 61,
  },
  {
    id: 'nov-2021',
    label: 'nov 2021',
    when: 'noviembre de 2021',
    purchases: 62,
    invested: 6200,
    value: 6733,
    lumpGain: -22,
  },
  {
    id: 'ene-2022',
    label: 'ene 2022',
    when: 'enero de 2022',
    purchases: 60,
    invested: 6000,
    value: 6573,
    lumpGain: -0.8,
  },
  {
    id: 'ene-2023',
    label: 'ene 2023',
    when: 'enero de 2023',
    purchases: 48,
    invested: 4800,
    value: 4421,
    lumpGain: 185,
  },
  {
    id: 'ene-2024',
    label: 'ene 2024',
    when: 'enero de 2024',
    purchases: 36,
    invested: 3600,
    value: 2301,
    lumpGain: 7.1,
  },
  {
    id: 'ene-2025',
    label: 'ene 2025',
    when: 'enero de 2025',
    purchases: 24,
    invested: 2400,
    value: 1364,
    lumpGain: -50,
  },
  {
    id: 'oct-2025',
    label: 'oct 2025',
    when: 'octubre de 2025',
    purchases: 15,
    invested: 1500,
    value: 933,
    lumpGain: -60,
  },
  {
    id: 'ene-2026',
    label: 'ene 2026',
    when: 'enero de 2026',
    purchases: 12,
    invested: 1200,
    value: 795,
    lumpGain: -47,
  },
]

export const DCA_INITIAL = 'ene-2021'

export const DCA_FIELDS: Fields<DcaFieldId> = [
  {
    id: 'monthly',
    label: 'Compra mensual',
    min: 10,
    max: 500,
    step: 10,
    initial: 50,
    format: 'dollars',
  },
]

export const DCA_SERIES: ChartSeries[] = [
  { key: 'gain', label: 'Resultado', color: 'btc' },
]

export const IMPACT_FIELDS: Fields<ImpactFieldId> = [
  {
    id: 'weight',
    label: 'Parte del portafolio en bitcoin',
    min: 0,
    max: 0.5,
    step: 0.01,
    initial: 0.05,
    format: 'percent',
  },
  {
    id: 'fall',
    label: 'Caída de bitcoin',
    min: 0.1,
    max: 0.9,
    step: 0.05,
    initial: 0.75,
    format: 'percent',
  },
  {
    id: 'portfolio',
    label: 'Portafolio total',
    min: 1000,
    max: 100_000,
    step: 1000,
    initial: 10_000,
    format: 'dollars',
  },
]

export const BITWISE_COLUMNS: CompareColumn[] = [
  { id: 'annual', label: 'Rendimiento anual' },
  { id: 'volatility', label: 'Volatilidad' },
  { id: 'drawdown', label: 'Caída máxima' },
]

export const BITWISE_ROWS: CompareRow[] = [
  {
    id: 'base',
    label: '60% acciones, 40% bonos',
    cells: { annual: '7,10%', volatility: '8,48%', drawdown: '22,07%' },
  },
  {
    id: 'one',
    label: 'Con 1% en bitcoin',
    cells: { annual: '7,94%', volatility: '8,57%', drawdown: '22,73%' },
  },
  {
    id: 'two',
    label: 'Con 2,5% en bitcoin',
    cells: { annual: '9,18%', volatility: '8,86%', drawdown: '23,72%' },
  },
  {
    id: 'five',
    label: 'Con 5% en bitcoin',
    cells: { annual: '11,21%', volatility: '9,68%', drawdown: '25,35%' },
  },
]

/* ── Other assets ──────────────────────────────────────────────────────── */

export const ASSET_COLUMNS: CompareColumn[] = [
  { id: 'btc', label: 'Bitcoin' },
  { id: 'eth', label: 'Ether' },
  { id: 'stable', label: 'Stablecoins' },
  { id: 'tokens', label: 'Memecoins y tokens nuevos' },
]

export const ASSET_ROWS: CompareRow[] = [
  {
    id: 'what',
    label: 'Qué es',
    cells: {
      btc: 'La moneda de la red Bitcoin.',
      eth: 'La moneda de Ethereum, una red que ejecuta programas.',
      stable: 'Fichas que buscan valer un dólar cada una.',
      tokens: 'Fichas que cualquiera crea en minutos sobre otra red.',
    },
  },
  {
    id: 'issuer',
    label: 'Quién lo emite',
    cells: {
      btc: 'Nadie. Los bloques nuevos crean monedas según la regla.',
      eth: 'La red, como pago a quienes validan bloques.',
      stable: 'Una empresa, contra dólares que recibe.',
      tokens: 'Su creador, que suele quedarse con buena parte.',
    },
  },
  {
    id: 'supply',
    label: 'Regla de oferta',
    cells: {
      btc: 'Máximo de 21 millones.',
      eth: 'Sin tope. La emisión depende de cuánto ether esté en validación.',
      stable: 'Crece y se reduce con los depósitos y los retiros.',
      tokens: 'La que el creador haya programado.',
    },
  },
  {
    id: 'use',
    label: 'Para qué se usa',
    cells: {
      btc: 'Guardar valor y transferirlo sin intermediario.',
      eth: 'Pagar comisiones de la red y servir de garantía en sus aplicaciones.',
      stable:
        'Mover dólares entre plataformas y entre países, y esperar fuera del mercado.',
      tokens: 'Especular con el precio.',
    },
  },
  {
    id: 'risk',
    label: 'Riesgo principal',
    cells: {
      btc: 'Caídas de más del 70%.',
      eth: 'Las de bitcoin, más errores en los programas y cambios en la red.',
      stable: 'Que las reservas no alcancen o queden atrapadas en un banco.',
      tokens: 'Que valga cero. Es el resultado más frecuente.',
    },
  },
]

export const FAILED_TOKENS: FailedTokens[] = [
  { year: '2021', failed: 2584 },
  { year: '2022', failed: 213_075 },
  { year: '2023', failed: 245_049 },
  { year: '2024', failed: 1_382_010 },
  { year: '2025', failed: 11_564_909 },
]

export const FAILED_SERIES: ChartSeries[] = [
  { key: 'failed', label: 'Tokens que dejaron de negociarse', color: 'bear' },
]

/* ── Failures ──────────────────────────────────────────────────────────── */

export const FAILURE_OPTIONS: ChoiceOption[] = [
  { value: 'mtgox', label: 'Mt. Gox' },
  { value: 'bitconnect', label: 'Bitconnect' },
  { value: 'quadriga', label: 'QuadrigaCX' },
  { value: 'terra', label: 'Terra' },
  { value: 'celsius', label: 'Celsius' },
  { value: 'ftx', label: 'FTX' },
  { value: 'binance', label: 'Binance' },
]

export const FAILURE_DETAILS: Record<string, Detail> = {
  mtgox: {
    stats: [
      { id: 'year', label: 'Año', value: '2014' },
      { id: 'type', label: 'Tipo', value: 'Robo a una plataforma' },
      { id: 'loss', label: 'Faltante', value: '650 000 BTC', tone: 'bad' },
    ],
    rows: [
      {
        id: 'what',
        label: 'Qué pasó',
        text: 'Era la plataforma donde se negociaba más del 70% de los bitcoins en 2013. Detuvo los retiros el 7 de febrero de 2014 y se declaró en quiebra tres semanas después. Las monedas habían salido de su billetera durante años sin que nadie lo notara.',
      },
      {
        id: 'end',
        label: 'Cómo terminó',
        text: 'El síndico recuperó una parte y los pagos a los acreedores siguen abiertos: el plazo vigente llega hasta el 31 de octubre de 2027.',
      },
      {
        id: 'lesson',
        label: 'Qué enseña',
        text: 'Un saldo en una plataforma es una deuda de esa empresa con usted. Si la empresa cae, usted pasa a ser acreedor.',
      },
    ],
    reading: 'Más de una década después, hay clientes que siguen esperando.',
  },
  bitconnect: {
    stats: [
      { id: 'year', label: 'Año', value: '2018' },
      { id: 'type', label: 'Tipo', value: 'Esquema Ponzi' },
      {
        id: 'loss',
        label: 'Fraude alegado',
        value: 'USD 2 400 M',
        tone: 'bad',
      },
    ],
    rows: [
      {
        id: 'what',
        label: 'Qué pasó',
        text: 'Ofrecía un «programa de préstamos» con intereses diarios que se pagaban con la plata de quienes iban entrando. Cerró en enero de 2018 y su ficha perdió el 92% del valor.',
      },
      {
        id: 'end',
        label: 'Cómo terminó',
        text: 'El regulador de valores de Estados Unidos lo demandó por fraude en 2021. Un promotor se declaró culpable y el fundador fue acusado en 2022.',
      },
      {
        id: 'lesson',
        label: 'Qué enseña',
        text: 'Un rendimiento fijo y alto, pagado todos los días, sale de los depósitos de otros clientes mientras sigan llegando.',
      },
    ],
    reading:
      'El mecanismo es el de cualquier pirámide, con una ficha en lugar de billetes.',
  },
  quadriga: {
    stats: [
      { id: 'year', label: 'Año', value: '2019' },
      { id: 'type', label: 'Tipo', value: 'Fraude del fundador' },
      { id: 'loss', label: 'Adeudado', value: 'CAD 250 M', tone: 'bad' },
    ],
    rows: [
      {
        id: 'what',
        label: 'Qué pasó',
        text: 'La mayor plataforma de Canadá informó en diciembre de 2018 que su fundador había muerto y que solo él conocía las claves. Unos 115 000 clientes quedaron sin acceso.',
      },
      {
        id: 'end',
        label: 'Cómo terminó',
        text: 'El regulador de Ontario concluyó que el fundador había operado un fraude con el dinero de los clientes. El primer pago a los acreedores, en 2023, fue de 13 centavos por cada dólar.',
      },
      {
        id: 'lesson',
        label: 'Qué enseña',
        text: 'Cuando una sola persona controla las llaves de una empresa, los clientes dependen de su honestidad y de su salud.',
      },
    ],
    reading:
      'Una plataforma sin controles internos falla aunque nadie la ataque.',
  },
  terra: {
    stats: [
      { id: 'year', label: 'Año', value: '2022' },
      { id: 'type', label: 'Tipo', value: 'Stablecoin sin reservas' },
      {
        id: 'loss',
        label: 'Valor borrado',
        value: 'USD 45 000 M',
        tone: 'bad',
      },
    ],
    rows: [
      {
        id: 'what',
        label: 'Qué pasó',
        text: 'TerraUSD pretendía valer un dólar mediante un mecanismo con otra ficha, LUNA, y atraía depósitos con un rendimiento del 19,45% anual. Empezó a perder la paridad el 9 de mayo de 2022 y en una semana las dos fichas valían casi nada.',
      },
      {
        id: 'end',
        label: 'Cómo terminó',
        text: 'Su creador se declaró culpable en agosto de 2025 y fue sentenciado a 15 años de cárcel el 11 de diciembre de 2025.',
      },
      {
        id: 'lesson',
        label: 'Qué enseña',
        text: 'Que algo se llame «estable» no dice qué lo respalda. Vale preguntar dónde están los dólares y quién lo verifica.',
      },
    ],
    reading:
      'La caída arrastró a fondos y prestamistas que tenían esas fichas como garantía.',
  },
  celsius: {
    stats: [
      { id: 'year', label: 'Año', value: '2022' },
      { id: 'type', label: 'Tipo', value: 'Prestamista insolvente' },
      { id: 'loss', label: 'Adeudado', value: 'USD 4 700 M', tone: 'bad' },
    ],
    rows: [
      {
        id: 'what',
        label: 'Qué pasó',
        text: 'Pagaba hasta 17% anual por depósitos en cripto y prestaba esos fondos. Congeló los retiros de 1,7 millones de clientes el 13 de junio de 2022 y pidió la quiebra un mes después.',
      },
      {
        id: 'end',
        label: 'Cómo terminó',
        text: 'El tribunal determinó que unos 600 000 depositantes eran acreedores sin garantía. El fundador fue sentenciado a 12 años el 8 de mayo de 2025.',
      },
      {
        id: 'lesson',
        label: 'Qué enseña',
        text: 'Una cuenta que paga intereses en cripto es un préstamo suyo a la empresa, sin seguro de depósitos.',
      },
    ],
    reading:
      'El 17% anual era el pago por un riesgo que los clientes no veían.',
  },
  ftx: {
    stats: [
      { id: 'year', label: 'Año', value: '2022' },
      { id: 'type', label: 'Tipo', value: 'Uso de fondos de clientes' },
      { id: 'loss', label: 'Faltante', value: 'USD 8 000 M', tone: 'bad' },
    ],
    rows: [
      {
        id: 'what',
        label: 'Qué pasó',
        text: 'La plataforma le prestaba los depósitos de sus clientes a una firma hermana. Cuando se supo, los clientes retiraron unos USD 6 000 millones en tres días y la empresa pidió la quiebra el 11 de noviembre de 2022.',
      },
      {
        id: 'end',
        label: 'Cómo terminó',
        text: 'Su fundador fue condenado por fraude y sentenciado a 25 años. Un tribunal de apelaciones confirmó la condena el 12 de junio de 2026.',
      },
      {
        id: 'lesson',
        label: 'Qué enseña',
        text: 'El tamaño, la publicidad y los patrocinios no dicen nada sobre cómo se guardan los fondos.',
      },
    ],
    reading:
      'Tenía más de un millón de usuarios. Pasó de operar con normalidad a la quiebra en nueve días.',
  },
  binance: {
    stats: [
      { id: 'year', label: 'Año', value: '2026' },
      { id: 'type', label: 'Tipo', value: 'Robo a una plataforma' },
      { id: 'loss', label: 'Sustraído', value: 'USD 6 300 M', tone: 'bad' },
    ],
    rows: [
      {
        id: 'what',
        label: 'Qué pasó',
        text: 'El 29 de octubre de 2026 un atacante vació billeteras de la plataforma en varias redes. Es el mayor robo de criptoactivos registrado.',
      },
      {
        id: 'end',
        label: 'Cómo terminó',
        text: 'La empresa suspendió los retiros, dijo haber cubierto el faltante con fondos propios y anunció que los reabriría por etapas desde el 1 de noviembre.',
      },
      {
        id: 'lesson',
        label: 'Qué enseña',
        text: 'Esta vez los clientes no perdieron porque la empresa pudo pagar. Esa capacidad no es una garantía ni un seguro.',
      },
    ],
    reading:
      'En esta plataforma hay un mercado entre personas en colones. El caso muestra por qué importa cuánto se deja en custodia de un tercero.',
  },
}

/* ── Scam drill ────────────────────────────────────────────────────────── */

export const SCAM_ROUNDS: VerdictRound[] = [
  {
    id: 's1',
    prompt:
      '«Gane 2% diario garantizado. Su capital está protegido y puede retirar cuando quiera.»',
    lines: [],
    truth: true,
    explanation:
      'Nadie puede garantizar un rendimiento, y 2% diario equivale a multiplicar la plata por más de mil en un año. Es la promesa típica de un esquema que paga con los depósitos de los que van entrando.',
  },
  {
    id: 's2',
    prompt:
      'Alguien que conoció en línea hace semanas le enseña una plataforma donde «ya ganó mucho». Usted deposita, ve ganancias en pantalla y, al retirar, le piden pagar un «impuesto» primero.',
    lines: [],
    truth: true,
    explanation:
      'Es el fraude de inversión más reportado al FBI: una relación larga, una plataforma falsa con ganancias inventadas y cobros para «liberar» el retiro. Lo que se ve en pantalla nunca existió.',
  },
  {
    id: 's3',
    prompt:
      'Al registrarse en la aplicación oficial de una plataforma, le piden foto de la cédula y una selfi.',
    lines: [],
    truth: false,
    explanation:
      'Identificar al cliente es una obligación de las plataformas, también en Costa Rica desde la Ley 10961. Lo que conviene revisar es que la aplicación o el dominio sean los oficiales.',
  },
  {
    id: 's4',
    prompt:
      '«Soporte» le escribe por Telegram: para verificar su billetera necesita que ingrese sus 12 palabras en este enlace.',
    lines: [],
    truth: true,
    explanation:
      'Quien tiene la frase semilla tiene las monedas. Ningún soporte legítimo la pide, y las billeteras tampoco se «verifican».',
  },
  {
    id: 's5',
    prompt:
      'Una firma le ofrece recuperar lo que perdió en una estafa anterior, a cambio de un pago por adelantado.',
    lines: [],
    truth: true,
    explanation:
      'Es una segunda estafa dirigida a quienes ya cayeron en una. El FBI recibió más de 10 000 denuncias de este tipo en 2025.',
  },
  {
    id: 's6',
    prompt:
      'Antes de enviar, su billetera física le muestra la dirección y el monto y le pide confirmarlos en el aparato.',
    lines: [],
    truth: false,
    explanation:
      'Así debe funcionar. Esa pantalla es la última comprobación antes de un envío que no se puede revertir. Léala completa.',
  },
  {
    id: 's7',
    prompt:
      'Una ficha creada ayer sube 900% y varias cuentas famosas la promocionan. Un puñado de direcciones concentra el 70% de las fichas.',
    lines: [],
    truth: true,
    explanation:
      'Cuando unos pocos tienen casi todo, pueden vender durante la subida y dejar al resto con fichas sin valor. Más de la mitad de los tokens registrados ya no se negocian.',
  },
  {
    id: 's8',
    prompt:
      'Un «asesor» le ofrece operar su cuenta y le pide instalar un programa de acceso remoto para «ayudarle con la configuración».',
    lines: [],
    truth: true,
    explanation:
      'Con acceso remoto, esa persona ve sus claves y puede mover sus fondos. Nadie que maneje plata ajena de forma legítima necesita controlar su computadora.',
  },
]

/* ── Costa Rica ────────────────────────────────────────────────────────── */

export const HOLD_COLUMNS: CompareColumn[] = [
  { id: 'exchange', label: 'Plataforma extranjera' },
  { id: 'self', label: 'Autocustodia' },
  { id: 'etf', label: 'ETF al contado en un bróker' },
]

export const HOLD_ROWS: CompareRow[] = [
  {
    id: 'access',
    label: 'Acceso',
    cells: {
      exchange:
        'Registro en línea con cédula o pasaporte. Hay mercado entre personas en colones en al menos una plataforma grande.',
      self: 'Se compra en una plataforma y se retira a la billetera propia.',
      etf: 'Requiere cuenta en un bróker extranjero que acepte residentes de Costa Rica (lección 2).',
    },
  },
  {
    id: 'cost',
    label: 'Costos',
    cells: {
      exchange:
        'Comisión por operar de 0,1% a 0,8% según la plataforma, más la diferencia de precio al entrar desde colones.',
      self: 'Los de la compra, más la comisión de retiro y el aparato si usa billetera física.',
      etf: 'Comisión anual del fondo (0,25% en el más grande), comisiones del bróker y la transferencia internacional.',
    },
  },
  {
    id: 'rules',
    label: 'Regulación',
    cells: {
      exchange:
        'Si presta servicios en Costa Rica, debe inscribirse ante la SUGEF para prevención de lavado. Eso no es una licencia ni una supervisión de su solvencia.',
      self: 'Ninguna entidad interviene. Tampoco hay a quién reclamar.',
      etf: 'Fondo y bróker regulados en su país. Ninguna autoridad costarricense los supervisa.',
    },
  },
  {
    id: 'failure',
    label: 'Si algo falla',
    cells: {
      exchange:
        'Usted es acreedor de la empresa. No hay garantía de depósitos.',
      self: 'Todo depende de su frase semilla.',
      etf: 'Depende de las reglas del país del bróker y del fondo (lección 2). La caída del precio no la cubre nadie.',
    },
  },
  {
    id: 'money',
    label: 'Moneda',
    cells: {
      exchange: 'Dólares o stablecoins. Entrar y salir desde colones cuesta.',
      self: 'La misma exposición, sin intermediario.',
      etf: 'Dólares.',
    },
  },
]

export const COST_FIELDS: Fields<CostFieldId> = [
  {
    id: 'amount',
    label: 'Monto en colones',
    min: 20_000,
    max: 2_000_000,
    step: 10_000,
    initial: 100_000,
    format: 'colones',
  },
  {
    id: 'spread',
    label: 'Precio por encima del tipo de cambio',
    min: 0,
    max: 0.06,
    step: 0.005,
    initial: 0.025,
    format: 'percent',
  },
  {
    id: 'fee',
    label: 'Comisión por operar',
    min: 0,
    max: 0.02,
    step: 0.001,
    initial: 0.001,
    format: 'percent',
  },
  {
    id: 'withdrawal',
    label: 'Comisión de retiro (supuesto)',
    min: 0,
    max: 10,
    step: 0.5,
    initial: 1,
    format: 'dollars-cents',
  },
]

/* ── Review ────────────────────────────────────────────────────────────── */

export const KEY_POINTS: string[] = [
  'Bitcoin es un registro compartido con una regla de emisión fija: nunca habrá más de 21 millones y el 95,8% ya existe.',
  'Quien tiene la llave privada tiene las monedas. En una plataforma, las llaves son de la plataforma y usted tiene un saldo.',
  'El precio ha caído más del 65% cinco veces desde 2013. Las tres caídas mayores al 75% tardaron entre 2,3 y 3,2 años en recuperarse.',
  'Comprar por partes baja el precio promedio, pero no evita perder: los planes mensuales iniciados desde 2023 están en negativo al 6 de diciembre de 2026.',
  'En Costa Rica las criptomonedas no son moneda de curso legal ni están prohibidas. La Ley 10961 exige a las plataformas inscribirse ante la SUGEF para prevenir el lavado, y no protege al inversionista.',
  'Rendimiento garantizado, urgencia, alguien que pide su frase semilla o un pago para liberar un retiro: cualquiera de esas señales basta para detenerse.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: '¿Qué ocurre en un halving?',
    options: [
      { id: 'a', text: 'El precio de bitcoin se reduce a la mitad.' },
      {
        id: 'b',
        text: 'La cantidad de monedas nuevas por bloque se reduce a la mitad.',
      },
      { id: 'c', text: 'Se destruye la mitad de las monedas existentes.' },
      { id: 'd', text: 'Las comisiones de la red bajan a la mitad.' },
    ],
    answer: 'b',
    explanation:
      'Cada 210 000 bloques, la emisión por bloque se divide entre dos: de 50 a 25, luego 12,5, 6,25 y hoy 3,125. El precio no forma parte de la regla.',
  },
  {
    id: 'q2',
    prompt:
      'Usted tiene 0,05 BTC en una plataforma de intercambio. ¿Qué tiene en realidad?',
    options: [
      { id: 'a', text: 'Monedas a su nombre en la red Bitcoin.' },
      {
        id: 'b',
        text: 'Un saldo que la plataforma le debe, mientras ella guarda las llaves.',
      },
      { id: 'c', text: 'Un depósito cubierto por la garantía de depósitos.' },
      { id: 'd', text: 'Una llave privada respaldada por la plataforma.' },
    ],
    answer: 'b',
    explanation:
      'En custodia de un tercero usted es acreedor de la empresa. Si quiebra o la roban, depende de lo que ella pueda pagar. Ninguna garantía de depósitos cubre criptoactivos.',
  },
  {
    id: 'q3',
    prompt:
      'Alguien de «soporte» le pide las 12 palabras de su billetera para resolver un problema. ¿Qué hace?',
    options: [
      {
        id: 'a',
        text: 'Se las da si el mensaje viene de una cuenta verificada.',
      },
      { id: 'b', text: 'Le da solo las primeras seis.' },
      {
        id: 'c',
        text: 'No las comparte con nadie, por ningún medio.',
      },
      { id: 'd', text: 'Las escribe solo en la página que le indiquen.' },
    ],
    answer: 'c',
    explanation:
      'La frase semilla genera todas las llaves. Quien la tenga puede mover las monedas desde cualquier parte, y ese envío no se revierte.',
  },
  {
    id: 'q4',
    prompt:
      'Un plan de compras mensuales de bitcoin iniciado en enero de 2024 mostraba, al 6 de diciembre de 2026:',
    options: [
      {
        id: 'a',
        text: 'Una ganancia, porque comprar por partes elimina el riesgo.',
      },
      { id: 'b', text: 'Una pérdida cercana al 36%.' },
      { id: 'c', text: 'Exactamente lo aportado.' },
      {
        id: 'd',
        text: 'Una ganancia igual a la de invertir todo el primer día.',
      },
    ],
    answer: 'b',
    explanation:
      'El precio promedio de esas compras quedó muy por encima del precio de diciembre de 2026. Repartir las compras suaviza la entrada, pero el resultado sigue dependiendo de dónde termine el precio.',
  },
  {
    id: 'q5',
    prompt: 'Al 6 de diciembre de 2026, la Ley 10961 de Costa Rica:',
    options: [
      { id: 'a', text: 'Convierte a bitcoin en moneda de curso legal.' },
      { id: 'b', text: 'Prohíbe comprar criptomonedas.' },
      {
        id: 'c',
        text: 'Obliga a las plataformas a inscribirse ante la SUGEF y a aplicar controles contra el lavado.',
      },
      {
        id: 'd',
        text: 'Crea un seguro para quienes pierdan dinero en plataformas.',
      },
    ],
    answer: 'c',
    explanation:
      'La ley reforma la legislación contra el lavado de dinero. La inscripción no es una autorización para operar, ni supervisa la solvencia de la plataforma, ni protege al inversionista.',
  },
  {
    id: 'q6',
    prompt:
      'Con 10% del portafolio en bitcoin, una caída del 70% en su precio le resta al portafolio total:',
    options: [
      { id: 'a', text: '70%.' },
      { id: 'b', text: '10%.' },
      { id: 'c', text: '7%.' },
      { id: 'd', text: '0,7%.' },
    ],
    answer: 'c',
    explanation:
      'El efecto es el peso por la caída: 10% × 70% = 7%. El tamaño de la posición es la única parte del riesgo que usted decide.',
  },
]

/* ── Sources ───────────────────────────────────────────────────────────── */

export const SOURCES = {
  WHITE_PAPER: {
    id: 'bitcoin-libro-blanco',
    short: 'Nakamoto',
    title: 'Bitcoin: A Peer-to-Peer Electronic Cash System',
    publisher: 'Satoshi Nakamoto',
    url: 'https://bitcoin.org/bitcoin.pdf',
    published: '2008',
    accessed: '2026-12-06',
  },
  CONTROLLED_SUPPLY: {
    id: 'bitcoin-oferta-controlada',
    short: 'Bitcoin Wiki',
    title: 'Controlled supply',
    publisher: 'Bitcoin Wiki',
    url: 'https://en.bitcoin.it/wiki/Controlled_supply',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Regla de emisión, alturas de bloque y meses de cada halving.',
  },
  GENESIS: {
    id: 'bitcoin-bloque-genesis',
    short: 'Bitcoin Wiki',
    title: 'Genesis block',
    publisher: 'Bitcoin Wiki',
    url: 'https://en.bitcoin.it/wiki/Genesis_block',
    published: '2026',
    accessed: '2026-12-06',
  },
  NETWORK_STATS: {
    id: 'blockchain-estadisticas',
    short: 'Blockchain.com',
    title: 'Estadísticas de la red Bitcoin',
    publisher: 'Blockchain.com',
    url: 'https://api.blockchain.info/stats',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: '979 113 bloques y 20 122 228 BTC emitidos a las 04:39 UTC.',
  },
  DEV_GUIDE_CHAIN: {
    id: 'bitcoin-guia-bloques',
    short: 'Bitcoin.org',
    title: 'Developer Guide: Block Chain',
    publisher: 'Bitcoin.org',
    url: 'https://developer.bitcoin.org/devguide/block_chain.html',
    published: '2026',
    accessed: '2026-12-06',
  },
  DEV_GUIDE_TX: {
    id: 'bitcoin-guia-transacciones',
    short: 'Bitcoin.org',
    title: 'Developer Guide: Transactions',
    publisher: 'Bitcoin.org',
    url: 'https://developer.bitcoin.org/devguide/transactions.html',
    published: '2026',
    accessed: '2026-12-06',
  },
  BIP39: {
    id: 'bip-39',
    short: 'BIP-39',
    title: 'Mnemonic code for generating deterministic keys',
    publisher: 'Bitcoin Improvement Proposals',
    url: 'https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki',
    published: '2013',
    accessed: '2026-12-06',
  },
  CBECI: {
    id: 'cambridge-consumo-electrico',
    short: 'Cambridge',
    title: 'Cambridge Bitcoin Electricity Consumption Index',
    publisher: 'Cambridge Centre for Alternative Finance',
    url: 'https://ccaf.io/cbnsi/cbeci',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Estimación central de 144,6 TWh al año, con un rango de 78,3 a 227,5.',
  },
  COINBASE_SPOT: {
    id: 'coinbase-precio',
    short: 'Coinbase',
    title: 'Precio al contado BTC-USD',
    publisher: 'Coinbase',
    url: 'https://api.coinbase.com/v2/prices/BTC-USD/spot',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Fuente del precio que muestra el panel.',
  },
  HACIENDA_RATE: {
    id: 'hacienda-tipo-de-cambio',
    short: 'Hacienda',
    title: 'Tipo de cambio del dólar',
    publisher: 'Ministerio de Hacienda de Costa Rica',
    url: 'https://api.hacienda.go.cr/indicadores/tc/dolar',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Venta a ₡445,26 el 6 de diciembre de 2026.',
  },
  MEMPOOL_FEES: {
    id: 'mempool-comisiones',
    short: 'mempool.space',
    title: 'Comisiones recomendadas de la red Bitcoin',
    publisher: 'mempool.space',
    url: 'https://mempool.space/api/v1/fees/recommended',
    published: '2026-12-07',
    accessed: '2026-12-07',
  },
  COINBASE_CANDLES: {
    id: 'coinbase-velas-diarias',
    short: 'Coinbase',
    title: 'Velas diarias BTC-USD',
    publisher: 'Coinbase Exchange',
    url: 'https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=86400',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Cierres diarios desde julio de 2015. Los rendimientos, caídas, volatilidades y planes de compra son cálculos propios sobre esta serie.',
  },
  BLOCKCHAIN_PRICE: {
    id: 'blockchain-precio-historico',
    short: 'Blockchain.com',
    title: 'Precio de mercado de bitcoin, serie completa',
    publisher: 'Blockchain.com',
    url: 'https://api.blockchain.info/charts/market-price?timespan=all&sampled=false&format=json',
    published: '2026-12-07',
    accessed: '2026-12-07',
    note: 'Promedios diarios usados antes de julio de 2015.',
  },
  NASDAQ_HISTORY: {
    id: 'nasdaq-ndx-historico',
    short: 'Nasdaq',
    title: 'Nasdaq-100: datos históricos',
    publisher: 'Nasdaq',
    url: 'https://api.nasdaq.com/api/quote/NDX/historical?assetclass=index&fromdate=2010-12-31&limit=9999&todate=2026-12-06',
    published: '2026-12-04',
    accessed: '2026-12-06',
    note: 'Serie diaria usada para calcular volatilidad y correlación.',
  },
  NASDAQ100_PRICE: RETURN_SOURCES.NASDAQ100_PRICE,
  BIS_1049: {
    id: 'bis-wp-1049',
    short: 'BIS',
    title:
      'Crypto trading and Bitcoin prices: evidence from a new database of retail adoption',
    publisher: 'Banco de Pagos Internacionales, Working Paper 1049',
    url: 'https://www.bis.org/publ/work1049.htm',
    published: '2022-11-14',
    accessed: '2026-12-06',
  },
  BITWISE_2026: {
    id: 'bitwise-portafolio-2026',
    short: 'Bitwise',
    title: "Bitcoin's Role in a Traditional Portfolio",
    publisher: 'Bitwise Asset Management',
    url: 'https://s3.us-east-1.amazonaws.com/static.bitwiseinvestments.com/Research/Bitcoins-Role-in-a-Traditional-Portfolio-022026.pdf',
    published: '2026-02',
    accessed: '2026-12-06',
    note: 'Estudio de una gestora de fondos de cripto. Advierte que sus portafolios se armaron en retrospectiva y no incluyen comisiones.',
  },
  ECB_2024: {
    id: 'bce-blog-etf-bitcoin',
    short: 'BCE',
    title: 'ETF approval for bitcoin – the naked emperor’s new clothes',
    publisher: 'Blog del Banco Central Europeo',
    url: 'https://www.ecb.europa.eu/press/blog/date/2024/html/ecb.blog20240222~0929f86e23.en.html',
    published: '2024-02-22',
    accessed: '2026-12-06',
    note: 'Opinión de sus autores, no posición oficial del banco.',
  },
  SEC_2024: {
    id: 'sec-etf-bitcoin-2024',
    short: 'SEC',
    title: 'Statement on the Approval of Spot Bitcoin Exchange-Traded Products',
    publisher: 'U.S. Securities and Exchange Commission',
    url: 'https://www.sec.gov/newsroom/speeches-statements/gensler-statement-spot-bitcoin-011023',
    published: '2024-01-10',
    accessed: '2026-12-06',
  },
  IBIT: {
    id: 'ishares-ibit',
    short: 'iShares',
    title: 'iShares Bitcoin Trust ETF (IBIT)',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/333011/ishares-bitcoin-trust-etf',
    published: '2026-12-04',
    accessed: '2026-12-06',
    note: 'Comisión de 0,25% y rendimiento del valor liquidativo de −40,39% en 2026 hasta el 3 de diciembre.',
  },
  ETHEREUM_STAKING: {
    id: 'ethereum-staking',
    short: 'ethereum.org',
    title: 'Ethereum staking',
    publisher: 'ethereum.org',
    url: 'https://ethereum.org/en/staking/',
    published: '2026-12-03',
    accessed: '2026-12-06',
  },
  ETHEREUM_MERGE: {
    id: 'ethereum-the-merge',
    short: 'ethereum.org',
    title: 'The Merge',
    publisher: 'ethereum.org',
    url: 'https://ethereum.org/en/roadmap/merge/',
    published: '2022-09-15',
    accessed: '2026-12-06',
  },
  DEFILLAMA_STABLES: {
    id: 'defillama-stablecoins',
    short: 'DefiLlama',
    title: 'Stablecoins: oferta en circulación',
    publisher: 'DefiLlama',
    url: 'https://stablecoins.llama.fi/stablecoins?includePrices=true',
    published: '2026-12-07',
    accessed: '2026-12-07',
  },
  USDC_WIKI: {
    id: 'usdc-wikipedia',
    short: 'Wikipedia',
    title: 'USD Coin',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/USD_Coin',
    published: '2026',
    accessed: '2026-12-06',
  },
  COINGECKO_FAILED: {
    id: 'coingecko-tokens-fallidos',
    short: 'CoinGecko',
    title: 'How Many Cryptocurrencies Have Failed?',
    publisher: 'CoinGecko Research',
    url: 'https://www.coingecko.com/research/publications/how-many-cryptocurrencies-failed',
    published: '2026-04-17',
    accessed: '2026-12-06',
    note: 'Tokens listados en GeckoTerminal entre julio de 2021 y diciembre de 2025.',
  },
  MTGOX: {
    id: 'mtgox-wikipedia',
    short: 'Wikipedia',
    title: 'Mt. Gox',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Mt._Gox',
    published: '2026',
    accessed: '2026-12-06',
  },
  BITCONNECT: {
    id: 'bitconnect-wikipedia',
    short: 'Wikipedia',
    title: 'Bitconnect',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Bitconnect',
    published: '2026',
    accessed: '2026-12-06',
  },
  QUADRIGA: {
    id: 'osc-quadrigacx',
    short: 'OSC',
    title: 'QuadrigaCX: A Review by Staff of the Ontario Securities Commission',
    publisher: 'Ontario Securities Commission',
    url: 'https://www.osc.ca/quadrigacxreport/',
    published: '2020',
    accessed: '2026-12-06',
  },
  TERRA: {
    id: 'terra-wikipedia',
    short: 'Wikipedia',
    title: 'Terra (blockchain)',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Terra_(blockchain)',
    published: '2026',
    accessed: '2026-12-06',
  },
  CELSIUS: {
    id: 'celsius-wikipedia',
    short: 'Wikipedia',
    title: 'Celsius Network',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Celsius_Network',
    published: '2026',
    accessed: '2026-12-06',
  },
  FTX: {
    id: 'ftx-wikipedia',
    short: 'Wikipedia',
    title: 'Bankruptcy of FTX',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Bankruptcy_of_FTX',
    published: '2026',
    accessed: '2026-12-06',
  },
  FTX_APPEAL: {
    id: 'the-block-ftx-apelacion',
    short: 'The Block',
    title:
      'Appeals court rejects Sam Bankman-Fried’s bid for new trial in FTX fraud case',
    publisher: 'The Block',
    url: 'https://theblock.co/news/markets/2026-06-12-appeals-court-rejects-sam-bankman-frieds-bid-for-new-trial-in-ftx-fraud-case-404637',
    published: '2026-06-12',
    accessed: '2026-12-06',
  },
  BINANCE_HACK: {
    id: 'cointelegraph-binance-2026',
    short: 'Cointelegraph',
    title: 'Recap: how Binance’s record $6.3B hack unfolded',
    publisher: 'Cointelegraph',
    url: 'https://cointelegraph.com/news/recap-binances-record-63b-hack-unfolded',
    published: '2026',
    accessed: '2026-12-06',
  },
  FBI_IC3_2025: {
    id: 'fbi-ic3-2025',
    short: 'FBI',
    title: 'Internet Crime Report 2025',
    publisher: 'FBI Internet Crime Complaint Center',
    url: 'https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf',
    published: '2026-04',
    accessed: '2026-12-06',
  },
  ADDRESS_POISONING: {
    id: 'chainalysis-envenenamiento',
    short: 'Chainalysis',
    title: 'Anatomy of an Address Poisoning Scam',
    publisher: 'Chainalysis',
    url: 'https://www.chainalysis.com/blog/address-poisoning-scam/',
    published: '2024-10-23',
    accessed: '2026-12-06',
  },
  LEY_10961_CONSORTIUM: {
    id: 'consortium-ley-10961',
    short: 'Consortium Legal',
    title: 'Regulación de activos virtuales en Costa Rica',
    publisher: 'Consortium Legal',
    url: 'https://consortiumlegal.com/2026/06/24/regulacion-activos-virtuales-costa-rica/',
    published: '2026-06-24',
    accessed: '2026-12-06',
    note: 'Publicación en La Gaceta el 19 de junio de 2026, vigencia a los tres meses y alcance de la reforma.',
  },
  LEY_10961_DELFINO: {
    id: 'delfino-ley-criptoactivos',
    short: 'Delfino.cr',
    title:
      'Asamblea aprueba regulación de criptoactivos contra lavado de dinero',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/2026/05/asamblea-aprueba-regulacion-de-criptoactivos-contra-lavado-de-dinero',
    published: '2026-05',
    accessed: '2026-12-06',
  },
  LEY_10961_LEXLATIN: {
    id: 'lexlatin-ley-10961',
    short: 'LexLatin',
    title:
      'Costa Rica: proveedores de activos virtuales y el cambio de la Ley 10961',
    publisher: 'LexLatin',
    url: 'https://lexlatin.com/opinion/costa-rica-proveedores-activos-virtuales-cambio-ley-10961',
    published: '2026-10-02',
    accessed: '2026-12-06',
  },
  DGT_OFICIO: {
    id: 'ey-oficio-dgt-0460-2023',
    short: 'EY',
    title:
      'Flash Alert: criterio de la DGT sobre activos virtuales (oficio MH-DGT-OF-0460-2023)',
    publisher: 'EY Costa Rica',
    url: 'https://www.ey.com/content/dam/ey-unified-site/ey-com/es-ce/technical/tax/documents/ey-flash-alert-cr-08-09-23.pdf',
    published: '2023-09-08',
    accessed: '2026-12-06',
    note: 'Resumen del oficio del 23 de agosto de 2023. No se consultó el texto original.',
  },
  EXPEDIENTE_25796: {
    id: 'delfino-expediente-25796',
    short: 'Delfino.cr',
    title: 'Expediente 25.796: gravamen de rentas pasivas de fuente extranjera',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/asamblea/proyecto/25796',
    published: '2026-09-22',
    accessed: '2026-12-06',
    note: 'En la Comisión de Asuntos Hacendarios, sin dictamen.',
  },
  BINANCE_P2P: {
    id: 'binance-p2p-colones',
    short: 'Binance',
    title: 'Mercado P2P de USDT en colones',
    publisher: 'Binance',
    url: 'https://p2p.binance.com/en/trade/all-payments/USDT?fiat=CRC',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Anuncios de venta entre ₡447,50 y ₡471,00 por USDT.',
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
  LEDGER_SHOP: {
    id: 'ledger-tienda',
    short: 'Ledger',
    title: 'Ledger Nano S Plus',
    publisher: 'Ledger',
    url: 'https://shop.ledger.com/products/ledger-nano-s-plus',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Precio mostrado en colones: ₡29 200.',
  },
} satisfies Record<string, Source>

export const TERMS = {
  BLOQUE: {
    id: 'bloque',
    term: 'Bloque',
    definition:
      'Grupo de transacciones que se agrega al registro de una red. En Bitcoin se cierra uno cada diez minutos en promedio.',
  },
  HALVING: {
    id: 'halving',
    term: 'Halving',
    definition:
      'Reducción a la mitad de las monedas nuevas que crea cada bloque de Bitcoin. Ocurre cada 210 000 bloques, unos cuatro años.',
  },
  PRUEBA_DE_TRABAJO: {
    id: 'prueba-de-trabajo',
    term: 'Prueba de trabajo',
    definition:
      'Mecanismo por el cual los mineros gastan cómputo y electricidad para ganar el derecho de agregar un bloque (proof of work).',
  },
  HASH: {
    id: 'hash',
    term: 'Hash',
    definition:
      'Resumen de longitud fija que una función calcula a partir de cualquier dato. Un cambio mínimo en el dato produce un hash completamente distinto.',
  },
  LLAVE_PRIVADA: {
    id: 'llave-privada',
    term: 'Llave privada',
    definition:
      'Número secreto que permite firmar transacciones. Quien la conoce puede gastar las monedas asociadas.',
  },
  FRASE_SEMILLA: {
    id: 'frase-semilla',
    term: 'Frase semilla',
    definition:
      'Lista de 12 a 24 palabras de la que una billetera deriva todas sus llaves. Sirve para restaurarla en otro dispositivo.',
  },
  AUTOCUSTODIA: {
    id: 'autocustodia',
    term: 'Autocustodia',
    definition:
      'Guardar uno mismo las llaves de sus criptoactivos, sin una empresa de por medio.',
  },
  EXCHANGE: {
    id: 'plataforma-de-intercambio',
    term: 'Plataforma de intercambio',
    definition:
      'Empresa donde se compran y venden criptoactivos (exchange). Por lo general guarda las llaves de sus clientes.',
  },
  SATOSHI: {
    id: 'satoshi',
    term: 'Satoshi',
    definition: 'La cienmillonésima parte de un bitcoin: 0,00000001 BTC.',
  },
  STABLECOIN: {
    id: 'stablecoin',
    term: 'Stablecoin',
    definition:
      'Criptoactivo diseñado para mantener un valor fijo, casi siempre un dólar, respaldado por reservas de su emisor.',
  },
  PSAV: {
    id: 'psav',
    term: 'PSAV',
    definition:
      'Proveedor de servicios de activos virtuales: la figura que la ley costarricense obliga a inscribirse ante la SUGEF.',
  },
  VOLATILIDAD: {
    id: 'volatilidad',
    term: 'Volatilidad',
    definition:
      'Medida de cuánto varían los rendimientos de un activo. Se expresa como desviación estándar anualizada.',
  },
} satisfies Record<string, GlossaryTerm>
