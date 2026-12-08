import type {
  CandleFieldId,
  Pattern,
  PatternFilter,
  PatternId,
  PatternRecipe,
  Timeframe,
} from '@/app/(es)/velas/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type { LessonSectionLink } from '@/lib/course/types'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'velas'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'anatomia', title: 'Cuatro precios en un dibujo' },
  { id: 'temporalidad', title: 'La misma historia a otra escala' },
  { id: 'patrones', title: 'Los patrones más usados' },
  { id: 'contexto', title: 'El lugar pesa más que la forma' },
  { id: 'evidencia', title: 'Cuánto vale una señal' },
  { id: 'practica', title: 'Entrenamiento' },
  { id: 'repaso', title: 'Repaso' },
]

export const CANDLE_FIELDS: SliderDefinition<CandleFieldId>[] = [
  {
    id: 'open',
    label: 'Apertura',
    min: 90,
    max: 110,
    step: 0.5,
    initial: 97,
    format: 'price',
  },
  {
    id: 'close',
    label: 'Cierre',
    min: 90,
    max: 110,
    step: 0.5,
    initial: 104,
    format: 'price',
  },
  {
    id: 'upper',
    label: 'Mecha superior',
    min: 0,
    max: 8,
    step: 0.5,
    initial: 1.5,
    format: 'price',
  },
  {
    id: 'lower',
    label: 'Mecha inferior',
    min: 0,
    max: 8,
    step: 0.5,
    initial: 2,
    format: 'price',
  },
]

/** The price range the candle glyph can draw, and its box in SVG units. */
export const GLYPH_MIN_PRICE = 80
export const GLYPH_MAX_PRICE = 120
export const GLYPH_WIDTH = 280
export const GLYPH_HEIGHT = 260
export const GLYPH_TOP = 18
export const GLYPH_BOTTOM = 242
export const GLYPH_BODY_WIDTH = 44

export const TIMEFRAMES: Timeframe[] = [
  {
    value: 'm5',
    label: '5 minutos',
    group: 1,
    reading:
      'Ciento veinte velas de 5 minutos: diez horas de negociación con todo su detalle, incluidos los amagos que no llegaron a nada.',
  },
  {
    value: 'm15',
    label: '15 minutos',
    group: 3,
    reading:
      'Cada vela junta tres de las anteriores. Conserva la apertura de la primera, el cierre de la última y los extremos del grupo.',
  },
  {
    value: 'h1',
    label: '1 hora',
    group: 12,
    reading:
      'Diez velas cuentan las mismas diez horas. Los amagos quedaron dentro de las mechas y solo se ve el recorrido grande.',
  },
]

export const PATTERN_FILTERS: ChoiceOption<PatternFilter>[] = [
  { value: 'todas', label: 'Todas' },
  { value: 'una', label: '1 vela' },
  { value: 'dos', label: '2 velas' },
  { value: 'tres', label: '3 velas' },
]

export const FILTER_SIZES: Record<PatternFilter, number | null> = {
  todas: null,
  una: 1,
  dos: 2,
  tres: 3,
}

export const BIAS_STYLES: Record<Pattern['bias'], string> = {
  alcista: 'border-transparent bg-bull/15 text-bull',
  bajista: 'border-transparent bg-bear/15 text-bear',
  indecisión: 'border-transparent bg-muted text-muted-foreground',
}

export const PATTERNS: Pattern[] = [
  {
    id: 'doji',
    name: 'Doji',
    english: 'Doji',
    candles: 1,
    bias: 'indecisión',
    shape:
      'La apertura y el cierre quedan casi en el mismo precio. El cuerpo es una raya y las mechas pueden ser largas o cortas.',
    meaning:
      'Compradores y vendedores terminaron empatados. Después de una subida o una caída larga, avisa que el impulso se está agotando.',
    caution:
      'En un mercado lateral aparecen doji a cada rato y no dicen nada. Por sí solo no indica dirección.',
  },
  {
    id: 'peonza',
    name: 'Peonza',
    english: 'Spinning top',
    candles: 1,
    bias: 'indecisión',
    shape:
      'Cuerpo pequeño en el centro, con mecha arriba y abajo de tamaño parecido.',
    meaning:
      'El precio se movió en ambas direcciones y volvió cerca de donde empezó. Muestra duda, con algo más de cuerpo que un doji.',
    caution:
      'Es de las velas más comunes. Solo importa si corta una serie de velas largas en la misma dirección.',
  },
  {
    id: 'marubozu',
    name: 'Marubozu',
    english: 'Marubozu',
    candles: 1,
    bias: 'alcista',
    shape:
      'Cuerpo largo sin mechas, o con mechas mínimas: abrió en un extremo y cerró en el otro.',
    meaning:
      'Un bando mandó durante todo el periodo. En verde muestra compra sostenida; en rojo, venta sostenida.',
    caution:
      'Al final de un movimiento muy extendido puede ser el último empujón antes de una pausa. Revise el volumen.',
  },
  {
    id: 'martillo',
    name: 'Martillo',
    english: 'Hammer',
    candles: 1,
    bias: 'alcista',
    shape:
      'Cuerpo pequeño en la parte alta, mecha inferior de al menos el doble del cuerpo y casi nada de mecha superior.',
    meaning:
      'Después de una caída, el precio siguió bajando y lo devolvieron antes del cierre. Es un intento de seguir cayendo que fracasó.',
    caution:
      'Sin caída previa no es un martillo. Espere a que la vela siguiente cierre por encima del cuerpo.',
  },
  {
    id: 'hombre-colgado',
    name: 'Hombre colgado',
    english: 'Hanging man',
    candles: 1,
    bias: 'bajista',
    shape:
      'La misma forma del martillo, pero al final de una subida: cuerpo pequeño arriba y mecha inferior larga.',
    meaning:
      'Durante la sesión apareció venta fuerte por primera vez en la subida. Los compradores cerraron arriba, pero quedó la advertencia.',
    caution:
      'Es más débil que el martillo. Necesita que la vela siguiente cierre por debajo de su cuerpo.',
  },
  {
    id: 'estrella-fugaz',
    name: 'Estrella fugaz',
    english: 'Shooting star',
    candles: 1,
    bias: 'bajista',
    shape:
      'Cuerpo pequeño en la parte baja, mecha superior de al menos el doble del cuerpo y casi nada de mecha inferior.',
    meaning:
      'Después de una subida, el precio marcó un máximo nuevo y lo rechazaron. Quien compró arriba quedó atrapado.',
    caution:
      'La misma forma después de una caída se llama martillo invertido y se lee al revés.',
  },
  {
    id: 'envolvente-alcista',
    name: 'Envolvente alcista',
    english: 'Bullish engulfing',
    candles: 2,
    bias: 'alcista',
    shape:
      'Una vela roja pequeña seguida de una verde cuyo cuerpo cubre por completo el cuerpo de la anterior.',
    meaning:
      'Tras una caída, los compradores borraron en un periodo todo lo que se había perdido en el anterior y algo más.',
    caution:
      'Si la vela verde es enorme, la entrada queda lejos del mínimo y el stop sale caro.',
  },
  {
    id: 'envolvente-bajista',
    name: 'Envolvente bajista',
    english: 'Bearish engulfing',
    candles: 2,
    bias: 'bajista',
    shape:
      'Una vela verde pequeña seguida de una roja cuyo cuerpo cubre por completo el cuerpo de la anterior.',
    meaning:
      'Tras una subida, los vendedores deshicieron la ganancia del periodo anterior y cerraron por debajo de su apertura.',
    caution:
      'Dentro de un rango lateral las envolventes se repiten sin consecuencia.',
  },
  {
    id: 'harami',
    name: 'Harami alcista',
    english: 'Bullish harami',
    candles: 2,
    bias: 'alcista',
    shape:
      'Una vela roja larga seguida de una vela pequeña cuyo cuerpo queda dentro del cuerpo de la primera.',
    meaning:
      'La caída perdió fuerza de un periodo al siguiente. Es una pausa que a veces se convierte en giro.',
    caution:
      'Es una señal suave. La versión bajista es igual, con los colores al revés, después de una subida.',
  },
  {
    id: 'pauta-penetrante',
    name: 'Pauta penetrante',
    english: 'Piercing pattern',
    candles: 2,
    bias: 'alcista',
    shape:
      'Una vela roja larga y luego una verde que abre por debajo del mínimo anterior y cierra más arriba de la mitad del cuerpo rojo.',
    meaning:
      'El mercado abrió con más venta, no encontró quién siguiera vendiendo y recuperó más de la mitad de la caída previa.',
    caution:
      'Si el cierre no pasa de la mitad del cuerpo rojo, la señal no cuenta.',
  },
  {
    id: 'nube-oscura',
    name: 'Nube oscura',
    english: 'Dark cloud cover',
    candles: 2,
    bias: 'bajista',
    shape:
      'Una vela verde larga y luego una roja que abre por encima del máximo anterior y cierra más abajo de la mitad del cuerpo verde.',
    meaning:
      'El entusiasmo de la apertura no se sostuvo. Los vendedores devolvieron más de la mitad de la subida anterior.',
    caution:
      'En mercados que casi no abren con salto, como cripto, es raro verla completa.',
  },
  {
    id: 'estrella-de-la-manana',
    name: 'Estrella de la mañana',
    english: 'Morning star',
    candles: 3,
    bias: 'alcista',
    shape:
      'Vela roja larga, luego una vela de cuerpo pequeño que abre más abajo, y por último una verde que cierra bien adentro del cuerpo de la primera.',
    meaning:
      'Caída, pausa y recuperación en tres periodos. Es de los patrones de giro más completos porque trae su propia confirmación.',
    caution: 'Cuando termina de formarse, buena parte del rebote ya ocurrió.',
  },
  {
    id: 'estrella-del-atardecer',
    name: 'Estrella del atardecer',
    english: 'Evening star',
    candles: 3,
    bias: 'bajista',
    shape:
      'Vela verde larga, luego una vela de cuerpo pequeño que abre más arriba, y por último una roja que cierra bien adentro del cuerpo de la primera.',
    meaning:
      'Subida, pausa y caída en tres periodos. Es el espejo de la estrella de la mañana.',
    caution:
      'Exige una subida previa clara. En un rango lateral no significa nada.',
  },
  {
    id: 'tres-soldados',
    name: 'Tres soldados blancos',
    english: 'Three white soldiers',
    candles: 3,
    bias: 'alcista',
    shape:
      'Tres velas verdes seguidas, de cuerpo amplio, cada una abriendo dentro del cuerpo anterior y cerrando cerca de su máximo.',
    meaning:
      'Compra sostenida durante tres periodos después de una caída o una base. El espejo bajista se llama tres cuervos negros.',
    caution:
      'Si las velas son cada vez más pequeñas o dejan mechas superiores largas, el avance se está cansando.',
  },
]

/** Bars of trend before each pattern, and bars of follow-through after it. */
export const LEAD_BARS = 8
export const FOLLOW_BARS = 5

export const PATTERN_RECIPES: Record<PatternId, PatternRecipe> = {
  doji: {
    lead: 'up',
    seed: 11,
    bars: [{ gap: 0.15, body: 0.02, up: 0.95, dn: 0.9, vol: 1.1 }],
    follow: 0,
  },
  peonza: {
    lead: 'up',
    seed: 12,
    bars: [{ gap: 0.05, body: 0.3, up: 0.75, dn: 0.7, vol: 0.8 }],
    follow: 0,
  },
  marubozu: {
    lead: 'flat',
    seed: 13,
    bars: [{ gap: 0.05, body: 2.3, up: 0, dn: 0, vol: 1.9 }],
    follow: 2,
  },
  martillo: {
    lead: 'down',
    seed: 14,
    bars: [{ gap: -0.3, body: 0.4, up: 0.05, dn: 2, vol: 1.6 }],
    after: [{ gap: 0.1, body: 1.1, up: 0.15, dn: 0.1, vol: 1.2 }],
    follow: 2.6,
  },
  'hombre-colgado': {
    lead: 'up',
    seed: 15,
    bars: [{ gap: 0.3, body: -0.35, up: 0.05, dn: 2, vol: 1.4 }],
    after: [{ gap: -0.1, body: -1.1, up: 0.1, dn: 0.15, vol: 1.2 }],
    follow: -2.4,
  },
  'estrella-fugaz': {
    lead: 'down',
    seed: 16,
    bars: [{ gap: -0.3, body: 0.4, up: 0.05, dn: 2.1, vol: 1.6 }],
    after: [{ gap: 0.1, body: 1.1, up: 0.15, dn: 0.1, vol: 1.2 }],
    follow: 2.6,
    mirrored: true,
  },
  'envolvente-alcista': {
    lead: 'down',
    seed: 17,
    bars: [
      { gap: 0, body: -0.9, up: 0.15, dn: 0.15 },
      { gap: -0.25, body: 2, up: 0.15, dn: 0.08, vol: 1.7 },
    ],
    follow: 3,
  },
  'envolvente-bajista': {
    lead: 'down',
    seed: 18,
    bars: [
      { gap: 0, body: -0.85, up: 0.15, dn: 0.15 },
      { gap: -0.25, body: 1.95, up: 0.15, dn: 0.08, vol: 1.7 },
    ],
    follow: 3,
    mirrored: true,
  },
  harami: {
    lead: 'down',
    seed: 19,
    bars: [
      { gap: 0, body: -2.1, up: 0.15, dn: 0.15, vol: 1.3 },
      { gap: 0.75, body: 0.5, up: 0.12, dn: 0.12, vol: 0.6 },
    ],
    after: [{ gap: 0.05, body: 0.9, up: 0.15, dn: 0.1 }],
    follow: 2,
  },
  'pauta-penetrante': {
    lead: 'down',
    seed: 20,
    bars: [
      { gap: 0, body: -1.9, up: 0.12, dn: 0.15, vol: 1.2 },
      { gap: -0.45, body: 1.6, up: 0.12, dn: 0.1, vol: 1.5 },
    ],
    follow: 2.8,
  },
  'nube-oscura': {
    lead: 'down',
    seed: 21,
    bars: [
      { gap: 0, body: -1.9, up: 0.12, dn: 0.15, vol: 1.2 },
      { gap: -0.45, body: 1.6, up: 0.12, dn: 0.1, vol: 1.5 },
    ],
    follow: 2.8,
    mirrored: true,
  },
  'estrella-de-la-manana': {
    lead: 'down',
    seed: 22,
    bars: [
      { gap: 0, body: -1.9, up: 0.12, dn: 0.15, vol: 1.2 },
      { gap: -0.55, body: 0.22, up: 0.22, dn: 0.25, vol: 0.7 },
      { gap: 0.5, body: 1.7, up: 0.15, dn: 0.1, vol: 1.5 },
    ],
    follow: 2.6,
  },
  'estrella-del-atardecer': {
    lead: 'down',
    seed: 23,
    bars: [
      { gap: 0, body: -1.9, up: 0.12, dn: 0.15, vol: 1.2 },
      { gap: -0.55, body: 0.22, up: 0.22, dn: 0.25, vol: 0.7 },
      { gap: 0.5, body: 1.7, up: 0.15, dn: 0.1, vol: 1.5 },
    ],
    follow: 2.6,
    mirrored: true,
  },
  'tres-soldados': {
    lead: 'down',
    seed: 24,
    bars: [
      { gap: 0, body: 1.3, up: 0.12, dn: 0.1, vol: 1.2 },
      { gap: -0.4, body: 1.4, up: 0.1, dn: 0.1, vol: 1.3 },
      { gap: -0.4, body: 1.5, up: 0.12, dn: 0.1, vol: 1.4 },
    ],
    follow: 1.5,
  },
}

/** How many choices each round of the drill offers. */
export const DRILL_CHOICES = 4

export const KEY_POINTS = [
  'Una vela muestra apertura, máximo, mínimo y cierre de un periodo. El cuerpo va de la apertura al cierre y las mechas llegan a los extremos.',
  'Los patrones de giro solo tienen sentido después de una tendencia que puedan revertir.',
  'El mismo patrón vale más sobre un soporte o una resistencia, y más todavía si la vela siguiente lo confirma.',
  'Los estudios encuentran poca o ninguna ventaja en operar patrones aislados una vez descontados los costos.',
  'Cada patrón trae su punto de invalidación. Ahí va el stop.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'cuerpo-largo',
    prompt: 'Una vela verde de cuerpo largo y casi sin mechas indica que…',
    options: [
      {
        id: 'a',
        text: 'El precio abrió cerca del mínimo y cerró cerca del máximo.',
      },
      { id: 'b', text: 'Compradores y vendedores terminaron empatados.' },
      { id: 'c', text: 'Se negoció poco volumen.' },
      { id: 'd', text: 'El precio cerró donde abrió.' },
    ],
    answer: 'a',
    explanation:
      'Sin mechas, la apertura y el cierre coinciden con los extremos del periodo: los compradores mandaron de principio a fin.',
  },
  {
    id: 'martillo-colgado',
    prompt: '¿Qué distingue a un martillo de un hombre colgado?',
    options: [
      { id: 'a', text: 'El color del cuerpo.' },
      { id: 'b', text: 'La tendencia que los precede.' },
      { id: 'c', text: 'El largo de la mecha superior.' },
      { id: 'd', text: 'La temporalidad del gráfico.' },
    ],
    answer: 'b',
    explanation:
      'La forma es la misma. Después de una caída se llama martillo y sugiere giro al alza; después de una subida se llama hombre colgado y advierte lo contrario.',
  },
  {
    id: 'agrupar',
    prompt:
      'Si pasa un gráfico de 15 minutos a velas de 1 hora, cada vela nueva…',
    options: [
      { id: 'a', text: 'Promedia los cierres de cuatro velas.' },
      {
        id: 'b',
        text: 'Toma la apertura de la primera de cuatro velas, el cierre de la última y los extremos del grupo.',
      },
      { id: 'c', text: 'Usa solo la vela de mayor volumen.' },
      { id: 'd', text: 'Muestra precios distintos a los del gráfico corto.' },
    ],
    answer: 'b',
    explanation:
      'Agrupar no cambia los datos. Cuatro velas de 15 minutos se resumen en una de 1 hora con la primera apertura, el último cierre, el máximo más alto y el mínimo más bajo.',
  },
  {
    id: 'sin-contexto',
    prompt:
      'Aparece una envolvente alcista a media caída, lejos de cualquier soporte y con poco volumen. Lo más prudente es…',
    options: [
      { id: 'a', text: 'Comprar de inmediato: el patrón es alcista.' },
      {
        id: 'b',
        text: 'Esperar una confirmación y un nivel que dé sentido a la entrada.',
      },
      { id: 'c', text: 'Vender en corto contra el patrón.' },
      { id: 'd', text: 'Duplicar el tamaño habitual de la posición.' },
    ],
    answer: 'b',
    explanation:
      'La forma sin contexto vale poco. Falta un nivel de referencia, falta volumen y falta que la vela siguiente confirme.',
  },
  {
    id: 'evidencia',
    prompt:
      'Según los estudios citados en esta lección, operar patrones de velas por sí solos…',
    options: [
      { id: 'a', text: 'Garantiza ganancias en acciones grandes.' },
      {
        id: 'b',
        text: 'No mostró una ventaja clara en las pruebas más estrictas.',
      },
      { id: 'c', text: 'Solo funciona con criptomonedas.' },
      { id: 'd', text: 'Funciona mejor en gráficos de un minuto.' },
    ],
    answer: 'b',
    explanation:
      'La prueba más amplia de las citadas no encontró ganancias superiores a las esperables por azar. El patrón sirve como parte de un plan, no como plan completo.',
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
    note: 'Acciones del Dow Jones Industrial Average, 1992–2002.',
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
    note: 'Velas de cinco minutos en las 30 acciones del Dow Jones.',
  },
  CAGINALP_1998: {
    id: 'caginalp-laurent-1998',
    short: 'Caginalp y Laurent',
    title: 'The predictive power of price patterns',
    publisher: 'Applied Mathematical Finance, 5(3–4), 181–205',
    url: 'https://ideas.repec.org/a/taf/apmtfi/v5y1998i3-4p181-205.html',
    published: '1998',
    accessed: '2026-12-06',
    note: 'Acciones del S&P 500, 1992–1996.',
  },
} satisfies Record<string, Source>

export const TERMS = {
  VELA: {
    id: 'vela',
    term: 'Vela',
    definition:
      'Dibujo que resume apertura, máximo, mínimo y cierre del precio en un periodo.',
  },
  CUERPO: {
    id: 'cuerpo',
    term: 'Cuerpo',
    definition:
      'Parte gruesa de la vela, entre el precio de apertura y el de cierre.',
  },
  MECHA: {
    id: 'mecha',
    term: 'Mecha',
    definition:
      'Línea delgada que sale del cuerpo de la vela hasta el máximo o el mínimo del periodo. También se le dice sombra.',
  },
  TEMPORALIDAD: {
    id: 'temporalidad',
    term: 'Temporalidad',
    definition:
      'Duración que resume cada vela de un gráfico: un minuto, una hora, un día.',
  },
  CONFIRMACION: {
    id: 'confirmacion',
    term: 'Confirmación',
    definition:
      'Movimiento posterior a una señal que va en la dirección que la señal sugería, como un cierre más alto después de un patrón alcista.',
  },
  SOPORTE: {
    id: 'soporte',
    term: 'Soporte',
    definition:
      'Zona de precios donde la compra ha frenado las caídas más de una vez.',
  },
  RESISTENCIA: {
    id: 'resistencia',
    term: 'Resistencia',
    definition:
      'Zona de precios donde la venta ha frenado las subidas más de una vez.',
  },
} satisfies Record<string, GlossaryTerm>
