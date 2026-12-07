import type { Bar } from '@/lib/market/types'

type Series = (number | null)[]

export function sma(values: number[], period: number): Series {
  const out: Series = []
  let sum = 0
  for (let i = 0; i < values.length; i++) {
    sum += values[i]
    if (i >= period) sum -= values[i - period]
    out.push(i >= period - 1 ? sum / period : null)
  }
  return out
}

/** Linearly weighted: the newest close counts `period` times, the oldest once. */
export function wma(values: number[], period: number): Series {
  const denom = (period * (period + 1)) / 2
  return values.map((_, i) => {
    if (i < period - 1) return null
    let acc = 0
    for (let k = 0; k < period; k++) acc += values[i - k] * (period - k)
    return acc / denom
  })
}

export function ema(values: number[], period: number): Series {
  const out: Series = []
  const k = 2 / (period + 1)
  let prev: number | null = null
  let seed = 0
  for (let i = 0; i < values.length; i++) {
    if (i < period - 1) {
      seed += values[i]
      out.push(null)
    } else if (prev === null) {
      seed += values[i]
      prev = seed / period
      out.push(prev)
    } else {
      prev = values[i] * k + prev * (1 - k)
      out.push(prev)
    }
  }
  return out
}

/** Wilder's Relative Strength Index. */
export function rsi(values: number[], period = 14): Series {
  const out: Series = [null]
  let gain = 0
  let loss = 0
  for (let i = 1; i < values.length; i++) {
    const d = values[i] - values[i - 1]
    const up = Math.max(d, 0)
    const dn = Math.max(-d, 0)
    if (i <= period) {
      gain += up
      loss += dn
      if (i < period) {
        out.push(null)
        continue
      }
      gain /= period
      loss /= period
    } else {
      gain = (gain * (period - 1) + up) / period
      loss = (loss * (period - 1) + dn) / period
    }
    out.push(loss === 0 ? 100 : 100 - 100 / (1 + gain / loss))
  }
  return out
}

/** Slow stochastic: %K smoothed by `smooth`, %D = SMA(%K, d). */
export function stochastic(bars: Bar[], period = 14, smooth = 3, d = 3) {
  const raw: number[] = []
  const rawSeries: Series = bars.map((b, i) => {
    if (i < period - 1) return null
    let hi = -Infinity
    let lo = Infinity
    for (let k = i - period + 1; k <= i; k++) {
      hi = Math.max(hi, bars[k].h)
      lo = Math.min(lo, bars[k].l)
    }
    const v = hi === lo ? 50 : ((b.c - lo) / (hi - lo)) * 100
    raw.push(v)
    return v
  })
  const pad = (s: Series, offset: number): Series => [
    ...Array<null>(offset).fill(null),
    ...s,
  ]
  const kLine = pad(sma(raw, smooth), period - 1)
  const kVals = kLine.filter((v): v is number => v != null)
  const dLine = pad(sma(kVals, d), kLine.length - kVals.length)
  return { raw: rawSeries, k: kLine, d: dLine }
}

export function macd(values: number[], fast = 12, slow = 26, signal = 9) {
  const f = ema(values, fast)
  const s = ema(values, slow)
  const line: Series = values.map((_, i) =>
    f[i] != null && s[i] != null ? (f[i] as number) - (s[i] as number) : null,
  )
  const defined = line.filter((v): v is number => v != null)
  const sig = ema(defined, signal)
  const offset = line.length - defined.length
  const signalLine: Series = line.map((_, i) =>
    i < offset ? null : sig[i - offset],
  )
  const hist: Series = line.map((v, i) =>
    v != null && signalLine[i] != null ? v - (signalLine[i] as number) : null,
  )
  return { line, signal: signalLine, hist }
}

/** Indices where `a` crosses `b`: +1 = crosses above, -1 = crosses below. */
export function crossings(a: Series, b: Series) {
  const out: { at: number; dir: 1 | -1 }[] = []
  for (let i = 1; i < a.length; i++) {
    const [a0, a1, b0, b1] = [a[i - 1], a[i], b[i - 1], b[i]]
    if (a0 == null || a1 == null || b0 == null || b1 == null) continue
    if (a0 <= b0 && a1 > b1) out.push({ at: i, dir: 1 })
    else if (a0 >= b0 && a1 < b1) out.push({ at: i, dir: -1 })
  }
  return out
}
