import type { Lesson, Part, ReferenceLink } from '@/lib/course/types'

export const COURSE_TITLE = 'Plata con cabeza'
export const COURSE_TAGLINE =
  'Curso interactivo para invertir y hacer trading desde Costa Rica'
export const COURSE_DESCRIPTION =
  'Un libro interactivo, hecho para Costa Rica, sobre ahorro, inversión y trading: índices, ETF, bonos, velas japonesas, gestión de riesgo, Bitcoin, estrategias avanzadas y su automatización con bots e IA, con simuladores y fuentes fechadas.'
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

export const STORAGE_KEY_COMPLETED = 'plata-con-cabeza:lecciones'
export const STORAGE_KEY_SCORES = 'plata-con-cabeza:pruebas'

export const SECTION_OBSERVER_MARGIN = '-18% 0px -72% 0px'

export const CALLOUT_STYLES = {
  idea: { box: 'border-signal/25 bg-signal/8', label: 'text-signal' },
  cuidado: { box: 'border-bear/30 bg-bear/8', label: 'text-bear' },
  tico: { box: 'border-bull/30 bg-bull/8', label: 'text-bull' },
  dato: { box: 'border-border bg-muted/50', label: 'text-muted-foreground' },
} as const
