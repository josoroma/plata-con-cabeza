import type { LiveSnapshot } from '@/app/api/bitcoin/schema'
import {
  BLOCKS_PER_HALVING,
  BLOCKS_PER_YEAR,
  DCA_STARTS,
  DCA_UNIT,
  ERA_START_YEARS,
  HISTORY,
  HISTORY_VIEWS,
  INITIAL_SUBSIDY,
  MAX_SUPPLY,
  MINE_LIMIT,
  MINING_PAYLOADS,
  PREVIOUS_HASH,
  SAVED_SNAPSHOT,
  SHA256_INIT,
  SHA256_K,
  SUPPLY_YEARS,
} from '@/app/(es)/bitcoin-y-cripto/constants'
import type {
  CostFieldId,
  DcaStart,
  FieldValues,
  HashParts,
  HistoryMode,
  HistoryView,
  ImpactFieldId,
  LiveView,
  MineResult,
  SupplyPoint,
  VerdictFeedback,
  VerdictRound,
} from '@/app/(es)/bitcoin-y-cripto/types'
import type { ChartDatum } from '@/lib/charts/types'
import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import {
  formatBitcoin,
  formatColones,
  formatDate,
  formatDateTime,
  formatDollars,
  formatNumber,
  formatPercent,
  formatSignedPercent,
} from '@/lib/format/utils'

/* ── SHA-256, the hash function Bitcoin mining is built on ─────────────── */

export const rotateRight = (value: number, bits: number) =>
  (value >>> bits) | (value << (32 - bits))

/** SHA-256 of a text, as 64 hexadecimal characters. */
export const sha256 = (text: string) => {
  const bytes = new TextEncoder().encode(text)
  const padded = new Uint8Array((((bytes.length + 8) >> 6) + 1) << 6)
  padded.set(bytes)
  padded[bytes.length] = 0x80
  const view = new DataView(padded.buffer)
  view.setUint32(padded.length - 8, Math.floor((bytes.length * 8) / 2 ** 32))
  view.setUint32(padded.length - 4, (bytes.length * 8) >>> 0)

  const state = Uint32Array.from(SHA256_INIT)
  const words = new Uint32Array(64)

  for (let offset = 0; offset < padded.length; offset += 64) {
    for (let i = 0; i < 16; i += 1) words[i] = view.getUint32(offset + i * 4)
    for (let i = 16; i < 64; i += 1) {
      const a = words[i - 15]
      const b = words[i - 2]
      const s0 = rotateRight(a, 7) ^ rotateRight(a, 18) ^ (a >>> 3)
      const s1 = rotateRight(b, 17) ^ rotateRight(b, 19) ^ (b >>> 10)
      words[i] = words[i - 16] + s0 + words[i - 7] + s1
    }

    let [a, b, c, d, e, f, g, h] = state
    for (let i = 0; i < 64; i += 1) {
      const s1 = rotateRight(e, 6) ^ rotateRight(e, 11) ^ rotateRight(e, 25)
      const choice = (e & f) ^ (~e & g)
      const first = (h + s1 + choice + SHA256_K[i] + words[i]) >>> 0
      const s0 = rotateRight(a, 2) ^ rotateRight(a, 13) ^ rotateRight(a, 22)
      const majority = (a & b) ^ (a & c) ^ (b & c)
      h = g
      g = f
      f = e
      e = (d + first) >>> 0
      d = c
      c = b
      b = a
      a = (first + s0 + majority) >>> 0
    }

    state[0] += a
    state[1] += b
    state[2] += c
    state[3] += d
    state[4] += e
    state[5] += f
    state[6] += g
    state[7] += h
  }

  return Array.from(state, (word) => word.toString(16).padStart(8, '0')).join(
    '',
  )
}

/* ── Mining demo ───────────────────────────────────────────────────────── */

export const payloadText = (payload: string) =>
  MINING_PAYLOADS.find((item) => item.value === payload)?.text ??
  MINING_PAYLOADS[0].text

/** The text that gets hashed: previous block, contents and nonce. */
export const blockText = (payload: string, nonce: number) =>
  `${PREVIOUS_HASH}|${payloadText(payload)}|${nonce}`

export const hashBlock = (payload: string, nonce: number) =>
  sha256(blockText(payload, nonce))

/** A hash meets the target when it starts with `difficulty` zeros. */
export const splitHash = (hash: string, difficulty: number): HashParts => ({
  lead: hash.slice(0, difficulty),
  rest: hash.slice(difficulty),
  isValid: hash.startsWith('0'.repeat(difficulty)),
})

/** Tries nonces one after another until a hash meets the target or the limit runs out. */
export const mine = (
  payload: string,
  difficulty: number,
  from: number,
  limit = MINE_LIMIT,
): MineResult => {
  const target = '0'.repeat(difficulty)
  for (let step = 0; step < limit; step += 1) {
    const nonce = from + step
    if (hashBlock(payload, nonce).startsWith(target)) {
      return { nonce, attempts: step + 1, isFound: true }
    }
  }
  return { nonce: from + limit - 1, attempts: limit, isFound: false }
}

/** Average number of tries for a hash with `difficulty` leading hex zeros. */
export const expectedAttempts = (difficulty: number) => 16 ** difficulty

export const miningStats = (
  nonce: number,
  attempts: number,
  difficulty: number,
  isValid: boolean,
): StatItem[] => [
  { id: 'nonce', label: 'Nonce', value: formatNumber(nonce) },
  {
    id: 'attempts',
    label: 'Intentos',
    value: formatNumber(attempts),
    hint: 'Desde el último cambio',
  },
  {
    id: 'expected',
    label: 'Intentos esperados',
    value: formatNumber(expectedAttempts(difficulty)),
    hint: 'En promedio, con esta dificultad',
  },
  {
    id: 'state',
    label: 'Bloque',
    value: isValid ? 'Válido' : 'No válido',
    tone: isValid ? 'good' : 'bad',
  },
]

export const miningReading = (isValid: boolean, difficulty: number) =>
  isValid
    ? `Este hash empieza con ${difficulty} ${difficulty === 1 ? 'cero' : 'ceros'}, así que el bloque cumple la meta. Cambie el contenido y verá que el hash deja de servir: habría que repetir todo el trabajo. Por eso reescribir bloques viejos sale tan caro.`
    : `El hash no empieza con ${difficulty} ${difficulty === 1 ? 'cero' : 'ceros'}. No hay atajo para acertar: solo queda probar otro nonce. Cada cero extra multiplica por 16 los intentos necesarios.`

/* ── Supply schedule ───────────────────────────────────────────────────── */

export const eraOf = (height: number) => Math.floor(height / BLOCKS_PER_HALVING)

/** Coins created by each block at a given height. */
export const subsidyAt = (height: number) =>
  INITIAL_SUBSIDY / 2 ** eraOf(height)

/** Coins in existence once the block at `height` has been mined. */
export const supplyAt = (height: number) => {
  const era = eraOf(height)
  const complete = Array.from(
    { length: era },
    (_, index) => (BLOCKS_PER_HALVING * INITIAL_SUBSIDY) / 2 ** index,
  ).reduce((sum, coins) => sum + coins, 0)
  return complete + (height - era * BLOCKS_PER_HALVING) * subsidyAt(height)
}

export const blocksToHalving = (height: number) =>
  (eraOf(height) + 1) * BLOCKS_PER_HALVING - height

/**
 * Approximate block height at the start of a calendar year, interpolated
 * between the months in which each halving happened (later ones assumed
 * four years apart).
 */
export const heightAtYear = (year: number) => {
  const era = ERA_START_YEARS.findLastIndex((start) => start <= year)
  if (era < 0) return 0
  const start = ERA_START_YEARS[era]
  const end = ERA_START_YEARS[era + 1] ?? start + 4
  const progress = Math.min((year - start) / (end - start), 1)
  return Math.round((era + progress) * BLOCKS_PER_HALVING)
}

export const supplyPoint = (year: number): SupplyPoint => {
  const supply = supplyAt(heightAtYear(year))
  const next = supplyAt(heightAtYear(year + 1))
  return {
    year,
    supply: supply / 1e6,
    rate: supply > 0 ? ((next - supply) / supply) * 100 : 0,
  }
}

export const supplyCurve = (): SupplyPoint[] =>
  Array.from(
    { length: SUPPLY_YEARS.LAST - SUPPLY_YEARS.FIRST + 1 },
    (_, index) => supplyPoint(SUPPLY_YEARS.FIRST + index),
  )

export const supplyStats = (year: number): StatItem[] => {
  const height = heightAtYear(year)
  const supply = supplyAt(height)
  return [
    {
      id: 'subsidy',
      label: 'Monedas nuevas por bloque',
      value: formatNumber(subsidyAt(height), 4),
      hint: `${formatNumber(eraOf(height))} halvings antes`,
    },
    {
      id: 'supply',
      label: 'Monedas emitidas',
      value: `${formatNumber(supply / 1e6, 2)} M`,
      hint: 'Millones de BTC, a inicios del año',
    },
    {
      id: 'share',
      label: 'Del máximo',
      value: formatPercent(supply / MAX_SUPPLY, 1),
      hint: 'Sobre 21 millones',
    },
    {
      id: 'rate',
      label: 'Emisión del año',
      value: formatPercent(supplyPoint(year).rate / 100, 2),
      hint: 'Sobre lo ya emitido',
      tone: 'accent',
    },
  ]
}

export const supplyReading = (year: number) => {
  const point = supplyPoint(year)
  const share = formatPercent((point.supply * 1e6) / MAX_SUPPLY, 1)
  return point.rate > 1
    ? `A inicios de ${year} ya existía el ${share} de todos los bitcoins posibles, y la emisión de ese año todavía agregaba un ${formatPercent(point.rate / 100, 1)}. Los primeros dueños recibieron monedas mucho más rápido que quienes llegaron después.`
    : `A inicios de ${year} existe el ${share} del máximo y la emisión anual ronda el ${formatPercent(point.rate / 100, 2)}. Con tan pocas monedas nuevas, lo que mueve el precio es cuánta gente quiere comprar o vender las que ya hay.`
}

/* ── Live panel ────────────────────────────────────────────────────────── */

/** "2 a 5 sat/vB", or "1 sat/vB" when both estimates agree. */
export const feeRange = (slow: number, fast: number) =>
  slow === fast
    ? `${formatNumber(fast)} sat/vB`
    : `${formatNumber(slow)} a ${formatNumber(fast)} sat/vB`

export const liveView = (snapshot: LiveSnapshot | null): LiveView => {
  const price = snapshot?.priceUsd ?? SAVED_SNAPSHOT.priceUsd
  const rate = snapshot?.colonesPerDollar ?? SAVED_SNAPSHOT.colonesPerDollar
  const height = snapshot?.height ?? SAVED_SNAPSHOT.height
  const feeFast = snapshot?.feeFast ?? SAVED_SNAPSHOT.feeFast
  const feeSlow = snapshot?.feeSlow ?? SAVED_SNAPSHOT.feeSlow
  const supply = supplyAt(height)

  return {
    status: snapshot?.priceUsd
      ? `Datos consultados el ${formatDateTime(snapshot.takenAt)}, hora de Costa Rica.`
      : `Datos guardados el ${formatDate(SAVED_SNAPSHOT.asOf)}. Se actualizan solos cuando hay conexión.`,
    stats: [
      {
        id: 'usd',
        label: 'Un bitcoin en dólares',
        value: formatDollars(price),
        tone: 'accent',
      },
      {
        id: 'crc',
        label: 'Un bitcoin en colones',
        value: formatColones(price * rate),
        hint: `A ₡${formatNumber(rate, 2)} por dólar`,
      },
      {
        id: 'sats',
        label: '₡1 000 compran',
        value: `${formatNumber((1000 / (price * rate)) * 1e8)} sats`,
        hint: 'Satoshis: cienmillonésimas de bitcoin',
      },
      {
        id: 'fee',
        label: 'Comisión de red',
        value: feeRange(feeSlow, feeFast),
        hint:
          feeSlow === feeFast
            ? 'Igual para el próximo bloque que para dentro de una hora'
            : 'De una hora al próximo bloque',
      },
    ],
    network: [
      { id: 'height', label: 'Bloques minados', value: formatNumber(height) },
      {
        id: 'supply',
        label: 'Bitcoins emitidos',
        value: formatNumber(supply),
        hint: `${formatPercent(supply / MAX_SUPPLY, 2)} de 21 millones`,
      },
      {
        id: 'subsidy',
        label: 'Nuevos por bloque',
        value: formatBitcoin(subsidyAt(height)),
      },
      {
        id: 'halving',
        label: 'Bloques para el próximo halving',
        value: formatNumber(blocksToHalving(height)),
        hint: `Unos ${formatNumber(blocksToHalving(height) / BLOCKS_PER_YEAR, 1)} años a diez minutos por bloque`,
      },
    ],
  }
}

/* ── Price history ─────────────────────────────────────────────────────── */

export const historyData = (mode: HistoryMode): ChartDatum[] =>
  HISTORY.map((row) => ({
    year: row.year,
    btc: row[mode].btc,
    nasdaq: row[mode].nasdaq,
  }))

export const historyView = (mode: HistoryMode): HistoryView => ({
  ...HISTORY_VIEWS[mode],
  data: historyData(mode),
})

/* ── Periodic purchases ────────────────────────────────────────────────── */

export const dcaOptions = (): ChoiceOption[] =>
  DCA_STARTS.map((start) => ({ value: start.id, label: start.label }))

export const findDcaStart = (id: string): DcaStart =>
  DCA_STARTS.find((start) => start.id === id) ?? DCA_STARTS[0]

export const dcaGain = (start: DcaStart) => start.value / start.invested - 1

export const dcaChart = (): ChartDatum[] =>
  DCA_STARTS.map((start) => {
    const gain = dcaGain(start)
    return {
      start: start.label,
      gain,
      fill: gain >= 0 ? 'var(--bull)' : 'var(--bear)',
    }
  })

export const dcaStats = (start: DcaStart, monthly: number): StatItem[] => {
  const scale = monthly / DCA_UNIT
  const gain = dcaGain(start)
  return [
    {
      id: 'invested',
      label: 'Aportado',
      value: formatDollars(start.invested * scale),
      hint: `${formatNumber(start.purchases)} compras mensuales`,
    },
    {
      id: 'value',
      label: 'Valor al 6 de diciembre de 2026',
      value: formatDollars(start.value * scale),
    },
    {
      id: 'gain',
      label: 'Resultado',
      value: formatSignedPercent(gain),
      tone: gain >= 0 ? 'good' : 'bad',
    },
    {
      id: 'lump',
      label: 'Todo de una vez',
      value: formatSignedPercent(start.lumpGain / 100),
      hint: 'El mismo total, el primer día',
      tone: start.lumpGain >= 0 ? 'good' : 'bad',
    },
  ]
}

export const dcaReading = (start: DcaStart) => {
  const gain = dcaGain(start)
  const versus =
    start.lumpGain / 100 > gain
      ? 'Poner todo el primer día habría terminado mejor, porque el precio subió después.'
      : 'Repartir las compras terminó mejor que poner todo el primer día, porque el precio cayó después.'
  return gain >= 0
    ? `Quien empezó en ${start.when} y no dejó de comprar tiene hoy más de lo que aportó. ${versus} Ese resultado pasó por caídas de más del 70% en el camino.`
    : `Quien empezó en ${start.when} tiene hoy menos de lo que aportó, aunque compró todos los meses. ${versus} Comprar por partes baja el precio promedio, pero no evita perder cuando el mercado cae.`
}

/* ── Size of the position ──────────────────────────────────────────────── */

export const impactStats = ({
  weight,
  fall,
  portfolio,
}: FieldValues<ImpactFieldId>): StatItem[] => {
  const position = portfolio * weight
  const loss = position * fall
  return [
    { id: 'position', label: 'En bitcoin', value: formatDollars(position) },
    {
      id: 'loss',
      label: 'Pérdida en dólares',
      value: formatDollars(loss),
      tone: 'bad',
    },
    {
      id: 'share',
      label: 'Pérdida sobre el total',
      value: formatSignedPercent(-weight * fall),
      tone: 'bad',
    },
    {
      id: 'after',
      label: 'Peso después de la caída',
      value: formatPercent(
        portfolio - loss > 0 ? (position - loss) / (portfolio - loss) : 0,
      ),
    },
  ]
}

export const impactReading = ({ weight, fall }: FieldValues<ImpactFieldId>) => {
  const hit = weight * fall
  if (hit < 0.05) {
    return `Con el ${formatPercent(weight, 0)} en bitcoin, una caída del ${formatPercent(fall, 0)} le resta ${formatPercent(hit)} al total. Duele, pero el resto del portafolio sigue casi intacto.`
  }
  if (hit < 0.2) {
    return `Con el ${formatPercent(weight, 0)} en bitcoin, una caída del ${formatPercent(fall, 0)} le resta ${formatPercent(hit)} al total. Es una pérdida comparable a un mal año de la bolsa, causada por una sola posición.`
  }
  return `Con el ${formatPercent(weight, 0)} en bitcoin, una caída del ${formatPercent(fall, 0)} le resta ${formatPercent(hit)} al total. A ese tamaño, el portafolio entero se comporta como bitcoin.`
}

/* ── Cost of buying ────────────────────────────────────────────────────── */

export const costStats = ({
  amount,
  fee,
  spread,
  withdrawal,
}: FieldValues<CostFieldId>): StatItem[] => {
  const rate = SAVED_SNAPSHOT.colonesPerDollar
  const spreadCost = amount * spread
  const feeCost = (amount - spreadCost) * fee
  const withdrawalCost = withdrawal * rate
  const total = spreadCost + feeCost + withdrawalCost
  const net = Math.max(amount - total, 0)
  return [
    {
      id: 'total',
      label: 'Costo total',
      value: formatColones(total),
      tone: 'bad',
    },
    {
      id: 'share',
      label: 'Sobre lo que puso',
      value: formatPercent(amount > 0 ? total / amount : 0),
    },
    {
      id: 'net',
      label: 'Queda invertido',
      value: formatColones(net),
    },
    {
      id: 'breakeven',
      label: 'Subida para quedar igual',
      value: formatSignedPercent(net > 0 ? amount / net - 1 : 0),
      hint: 'Antes de pagar por vender',
      tone: 'accent',
    },
  ]
}

export const costReading = ({
  amount,
  spread,
  withdrawal,
}: FieldValues<CostFieldId>) => {
  const withdrawalShare =
    amount > 0 ? (withdrawal * SAVED_SNAPSHOT.colonesPerDollar) / amount : 0
  if (withdrawalShare > 0.03) {
    return 'En montos pequeños, la comisión fija de retiro pesa más que todo lo demás. Por eso mucha gente acumula varias compras antes de mover las monedas a su propia billetera.'
  }
  if (spread > 0.02) {
    return 'El mayor costo está en el precio al que le venden, no en la comisión que anuncia la plataforma. En el mercado entre personas conviene comparar el precio del anuncio con el tipo de cambio del día.'
  }
  return 'Con un precio cercano al de referencia, lo que queda es la comisión de la plataforma. Vender después tiene costos parecidos, así que el viaje de ida y vuelta cuesta más o menos el doble.'
}

/* ── Drills ────────────────────────────────────────────────────────────── */

export const roundAt = (rounds: VerdictRound[], index: number) =>
  rounds[index % rounds.length]

export const verdictFeedback = (
  round: VerdictRound,
  answer: boolean,
): VerdictFeedback => ({
  isCorrect: round.truth === answer,
  text: round.explanation,
})

export const drillProgress = (index: number, total: number) =>
  `Caso ${(index % total) + 1} de ${total}`

export const drillScore = (hits: number, answered: number) =>
  `${hits} de ${answered}`
