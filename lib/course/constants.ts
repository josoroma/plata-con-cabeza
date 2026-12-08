import type { Lesson, Part, ReferenceLink } from '@/lib/course/types'
import type { Locale } from '@/lib/i18n/types'

export const COURSE_TITLE = 'Plata con cabeza'
export const COURSE_TAGLINE =
  'Curso interactivo para invertir y hacer trading desde Costa Rica'
export const COURSE_DESCRIPTION =
  'Un libro interactivo, hecho para Costa Rica, sobre ahorro, inversión y trading: índices, ETF, bonos, velas japonesas, gestión de riesgo, Bitcoin, estrategias avanzadas y su automatización con bots e IA, con simuladores y fuentes fechadas.'
export const COURSE_TAGLINE_EN =
  'An interactive course on investing and trading from Costa Rica'
export const COURSE_DESCRIPTION_EN =
  'An interactive book, made for Costa Rica, on saving, investing and trading: indexes, ETFs, bonds, candlesticks, risk management, Bitcoin, advanced strategies and automating them with bots and AI, with simulators and dated sources.'
/** The day the figures in the course were last checked (ISO). */
export const COURSE_REVIEWED = '2026-12-06'

export const PARTS: Part[] = [
  { id: 'bases', label: 'Parte I', title: 'Bases' },
  { id: 'mercados', label: 'Parte II', title: 'Mercados e instrumentos' },
  { id: 'trading', label: 'Parte III', title: 'Trading' },
  { id: 'cripto', label: 'Parte IV', title: 'Cripto' },
  { id: 'practica', label: 'Práctica', title: 'Manos a la obra' },
  { id: 'avanzadas', label: 'Parte V', title: 'Estrategias avanzadas' },
]

export const PARTS_EN: Part[] = [
  { id: 'bases', label: 'Part I', title: 'Foundations' },
  { id: 'mercados', label: 'Part II', title: 'Markets and instruments' },
  { id: 'trading', label: 'Part III', title: 'Trading' },
  { id: 'cripto', label: 'Part IV', title: 'Crypto' },
  { id: 'practica', label: 'Practice', title: 'Hands on' },
  { id: 'avanzadas', label: 'Part V', title: 'Advanced strategies' },
]

export const LESSONS: Lesson[] = [
  {
    slug: 'fundamentos',
    number: '01',
    part: 'bases',
    title: 'Antes de invertir',
    summary:
      'Inflación, interés compuesto, riesgo y plazo: las cuatro ideas que deciden casi todo lo demás.',
    minutes: 25,
    level: 'Básico',
  },
  {
    slug: 'costa-rica',
    number: '02',
    part: 'bases',
    title: 'Invertir desde Costa Rica',
    summary:
      'Qué se puede comprar aquí, qué se puede comprar afuera y cuánto cuesta cada camino en comisiones, impuestos y tipo de cambio.',
    minutes: 40,
    level: 'Básico',
  },
  {
    slug: 'mercados-e-indices',
    number: '03',
    part: 'mercados',
    title: 'Mercados e índices',
    summary:
      'Cómo se arma el S&P 500, el Nasdaq-100 y un índice del mundo entero, de países desarrollados o de emergentes.',
    minutes: 30,
    level: 'Básico',
  },
  {
    slug: 'etfs',
    number: '04',
    part: 'mercados',
    title: 'ETF: un mercado en un solo título',
    summary:
      'Cómo funciona un ETF, cuánto cuesta de verdad y por qué importa dónde está domiciliado.',
    minutes: 30,
    level: 'Intermedio',
  },
  {
    slug: 'bonos',
    number: '05',
    part: 'mercados',
    title: 'Bonos y renta fija',
    summary:
      'Precio, rendimiento y duración: por qué un bono “seguro” también puede perder valor.',
    minutes: 25,
    level: 'Intermedio',
  },
  {
    slug: 'portafolio',
    number: '06',
    part: 'mercados',
    title: 'Armar un portafolio',
    summary:
      'Repartir entre acciones, bonos y efectivo, aportar todos los meses y rebalancear sin adivinar el mercado.',
    minutes: 30,
    level: 'Intermedio',
  },
  {
    slug: 'velas',
    number: '07',
    part: 'trading',
    title: 'Velas japonesas',
    summary:
      'Leer una vela, reconocer los patrones más usados y saber cuándo una señal vale poco.',
    minutes: 35,
    level: 'Básico',
  },
  {
    slug: 'analisis-tecnico',
    number: '08',
    part: 'trading',
    title: 'Análisis técnico',
    summary:
      'Tendencia, soportes y resistencias, medias móviles, volumen e indicadores de impulso.',
    minutes: 35,
    level: 'Intermedio',
  },
  {
    slug: 'estrategias',
    number: '09',
    part: 'trading',
    title: 'Estrategias de trading',
    summary:
      'Seguir la tendencia, operar rupturas o apostar al regreso a la media: qué exige cada una y qué dice la evidencia.',
    minutes: 40,
    level: 'Avanzado',
  },
  {
    slug: 'gestion-de-riesgo',
    number: '10',
    part: 'trading',
    title: 'Gestión de riesgo',
    summary:
      'Cuánto arriesgar por operación, dónde poner el stop y cómo sobrevivir a una mala racha.',
    minutes: 35,
    level: 'Intermedio',
  },
  {
    slug: 'bitcoin-y-cripto',
    number: '11',
    part: 'cripto',
    title: 'Bitcoin y cripto',
    summary:
      'Cómo funciona Bitcoin, cuánto se ha movido su precio, cómo se custodia y qué opciones tiene alguien que vive en Costa Rica.',
    minutes: 60,
    level: 'Intermedio',
  },
  {
    slug: 'simulador',
    number: '12',
    part: 'practica',
    title: 'Simulador de trading',
    summary:
      'Un mercado de práctica con plata de mentira para probar entradas, stops y tamaño de posición.',
    minutes: 20,
    level: 'Intermedio',
  },
  {
    slug: 'tendencia-y-momentum',
    number: '13',
    part: 'avanzadas',
    title: 'Tendencia y momentum',
    summary:
      'Comprar lo que viene subiendo tiene un siglo de evidencia, caídas bruscas y años planos. Cómo se mide, cómo se ajusta el tamaño y cómo se consigue desde Costa Rica.',
    minutes: 35,
    level: 'Avanzado',
  },
  {
    slug: 'reversion-y-pares',
    number: '14',
    part: 'avanzadas',
    title: 'Reversión, pares y primas',
    summary:
      'Apostar a que un precio vuelve, a que dos precios se reencuentran o a cobrar una prima: qué queda de cada idea después de los costos y de su publicación.',
    minutes: 35,
    level: 'Avanzado',
  },
  {
    slug: 'backtesting',
    number: '15',
    part: 'avanzadas',
    title: 'Probar una estrategia sin engañarse',
    summary:
      'Cuántos intentos fabrican un ganador falso, qué esconden los datos, cuánto cobran los costos y cuántos años hacen falta para creerle a un resultado.',
    minutes: 35,
    level: 'Avanzado',
  },
  {
    slug: 'bots-de-trading',
    number: '16',
    part: 'avanzadas',
    title: 'Bots de trading',
    summary:
      'Las piezas de un bot, las APIs abiertas a residentes de Costa Rica, los límites que evitan un desastre y las estafas que usan la palabra bot.',
    minutes: 35,
    level: 'Avanzado',
  },
  {
    slug: 'ia-y-agentes',
    number: '17',
    part: 'avanzadas',
    title: 'IA y agentes',
    summary:
      'Lo que la IA ha demostrado en los mercados, por qué sus pruebas se contaminan y cómo armar un harness con Claude en el que una persona aprueba cada orden.',
    minutes: 40,
    level: 'Avanzado',
  },
]

export const LESSONS_EN: Lesson[] = [
  {
    slug: 'fundamentos',
    number: '01',
    part: 'bases',
    title: 'Before you invest',
    summary:
      'Inflation, compound interest, risk and time horizon: the four ideas that decide almost everything else.',
    minutes: 25,
    level: 'Beginner',
  },
  {
    slug: 'costa-rica',
    number: '02',
    part: 'bases',
    title: 'Investing from Costa Rica',
    summary:
      'What you can buy here, what you can buy abroad, and what each route costs in fees, taxes and exchange rates.',
    minutes: 40,
    level: 'Beginner',
  },
  {
    slug: 'mercados-e-indices',
    number: '03',
    part: 'mercados',
    title: 'Markets and indexes',
    summary:
      'How the S&P 500, the Nasdaq-100 and indexes of the whole world, of developed countries or of emerging markets are built.',
    minutes: 30,
    level: 'Beginner',
  },
  {
    slug: 'etfs',
    number: '04',
    part: 'mercados',
    title: 'ETFs: a whole market in one security',
    summary:
      'How an ETF works, what it really costs and why its domicile matters.',
    minutes: 30,
    level: 'Intermediate',
  },
  {
    slug: 'bonos',
    number: '05',
    part: 'mercados',
    title: 'Bonds and fixed income',
    summary:
      'Price, yield and duration: why a “safe” bond can also lose value.',
    minutes: 25,
    level: 'Intermediate',
  },
  {
    slug: 'portafolio',
    number: '06',
    part: 'mercados',
    title: 'Building a portfolio',
    summary:
      'Splitting money between stocks, bonds and cash, contributing every month and rebalancing without guessing the market.',
    minutes: 30,
    level: 'Intermediate',
  },
  {
    slug: 'velas',
    number: '07',
    part: 'trading',
    title: 'Candlestick charts',
    summary:
      'Reading a candle, recognising the most common patterns and knowing when a signal is worth little.',
    minutes: 35,
    level: 'Beginner',
  },
  {
    slug: 'analisis-tecnico',
    number: '08',
    part: 'trading',
    title: 'Technical analysis',
    summary:
      'Trend, support and resistance, moving averages, volume and momentum indicators.',
    minutes: 35,
    level: 'Intermediate',
  },
  {
    slug: 'estrategias',
    number: '09',
    part: 'trading',
    title: 'Trading strategies',
    summary:
      'Following the trend, trading breakouts or betting on a return to the mean: what each one demands and what the evidence says.',
    minutes: 40,
    level: 'Advanced',
  },
  {
    slug: 'gestion-de-riesgo',
    number: '10',
    part: 'trading',
    title: 'Risk management',
    summary:
      'How much to risk per trade, where to put the stop and how to survive a losing streak.',
    minutes: 35,
    level: 'Intermediate',
  },
  {
    slug: 'bitcoin-y-cripto',
    number: '11',
    part: 'cripto',
    title: 'Bitcoin and crypto',
    summary:
      'How Bitcoin works, how much its price has moved, how it is held and what options someone living in Costa Rica has.',
    minutes: 60,
    level: 'Intermediate',
  },
  {
    slug: 'simulador',
    number: '12',
    part: 'practica',
    title: 'Trading simulator',
    summary:
      'A practice market with play money to try entries, stops and position sizes.',
    minutes: 20,
    level: 'Intermediate',
  },
  {
    slug: 'tendencia-y-momentum',
    number: '13',
    part: 'avanzadas',
    title: 'Trend and momentum',
    summary:
      'Buying what has been rising has a century of evidence, sharp crashes and flat years. How it is measured, how position size is adjusted and how to get it from Costa Rica.',
    minutes: 35,
    level: 'Advanced',
  },
  {
    slug: 'reversion-y-pares',
    number: '14',
    part: 'avanzadas',
    title: 'Reversion, pairs and premiums',
    summary:
      'Betting that a price comes back, that two prices meet again or on collecting a premium: what is left of each idea after costs and after it was published.',
    minutes: 35,
    level: 'Advanced',
  },
  {
    slug: 'backtesting',
    number: '15',
    part: 'avanzadas',
    title: 'Testing a strategy without fooling yourself',
    summary:
      'How many attempts produce a false winner, what the data hides, how much costs take and how many years it takes to believe a result.',
    minutes: 35,
    level: 'Advanced',
  },
  {
    slug: 'bots-de-trading',
    number: '16',
    part: 'avanzadas',
    title: 'Trading bots',
    summary:
      'The parts of a bot, the APIs open to Costa Rican residents, the limits that prevent a disaster and the scams that use the word bot.',
    minutes: 35,
    level: 'Advanced',
  },
  {
    slug: 'ia-y-agentes',
    number: '17',
    part: 'avanzadas',
    title: 'AI and agents',
    summary:
      'What AI has shown in markets, why its tests get contaminated and how to build a harness with Claude in which a person approves every order.',
    minutes: 40,
    level: 'Advanced',
  },
]

export const REFERENCE_LINKS: ReferenceLink[] = [
  {
    href: '/glosario',
    title: 'Glosario',
    summary: 'Los términos del curso, en orden alfabético.',
  },
  {
    href: '/fuentes',
    title: 'Fuentes',
    summary: 'De dónde sale cada cifra y cuándo se consultó.',
  },
]

export const REFERENCE_LINKS_EN: ReferenceLink[] = [
  {
    href: '/en/glosario',
    title: 'Glossary',
    summary: 'The terms used in the course, in alphabetical order.',
  },
  {
    href: '/en/fuentes',
    title: 'Sources',
    summary: 'Where each figure comes from and when it was checked.',
  },
]

/** Each edition's course map, by locale. */
export const COURSE_BY_LOCALE: Record<
  Locale,
  {
    tagline: string
    description: string
    parts: Part[]
    lessons: Lesson[]
    references: ReferenceLink[]
  }
> = {
  es: {
    tagline: COURSE_TAGLINE,
    description: COURSE_DESCRIPTION,
    parts: PARTS,
    lessons: LESSONS,
    references: REFERENCE_LINKS,
  },
  en: {
    tagline: COURSE_TAGLINE_EN,
    description: COURSE_DESCRIPTION_EN,
    parts: PARTS_EN,
    lessons: LESSONS_EN,
    references: REFERENCE_LINKS_EN,
  },
}

export const STORAGE_KEY_COMPLETED = 'plata-con-cabeza:lecciones'
export const STORAGE_KEY_SCORES = 'plata-con-cabeza:pruebas'

export const SECTION_OBSERVER_MARGIN = '-18% 0px -72% 0px'

export const CALLOUT_STYLES = {
  idea: { box: 'border-signal/25 bg-signal/8', label: 'text-signal' },
  cuidado: { box: 'border-bear/30 bg-bear/8', label: 'text-bear' },
  tico: { box: 'border-bull/30 bg-bull/8', label: 'text-bull' },
  dato: { box: 'border-border bg-muted/50', label: 'text-muted-foreground' },
} as const
