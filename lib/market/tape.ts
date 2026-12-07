import type {
  Bar,
  Level,
  Marker,
  Scenario,
  Segment,
  Tone,
} from '@/lib/market/types'

/**
 * Deterministic synthetic price series.
 *
 * Pattern and indicator charts are drawn from a Tape so a pattern can be shown
 * in its cleanest form, and so server and client render the exact same bars.
 * Figures built from a Tape are labelled as example data. Real market history
 * lives in lib/data and in route constants, each with its source.
 */

function mulberry32(seed: number) {
  let a = seed | 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const r2 = (n: number) => Math.round(n * 100) / 100

export type BarSpec = {
  /** Open relative to the previous close. */
  gap?: number
  /** Signed real body: positive closes above the open. */
  body: number
  /** Upper shadow length. */
  up?: number
  /** Lower shadow length. */
  dn?: number
  /** Volume multiplier. */
  vol?: number
}

export class Tape {
  readonly bars: Bar[] = []
  private rnd: () => number
  private start: number

  constructor(start = 100, seed = 7) {
    this.start = start
    this.rnd = mulberry32(seed)
  }

  /** Last close (or the starting price before any bar exists). */
  get c() {
    return this.bars.length ? this.bars[this.bars.length - 1].c : this.start
  }
  /** Index of the most recent bar. */
  get i() {
    return this.bars.length - 1
  }
  get last() {
    return this.bars[this.bars.length - 1]
  }

  /** Add one explicitly shaped bar. */
  bar({ gap = 0, body, up = 0.15, dn = 0.15, vol = 1 }: BarSpec): this {
    const o = this.c + gap
    const c = o + body
    const h = Math.max(o, c) + Math.max(0, up)
    const l = Math.min(o, c) - Math.max(0, dn)
    const size = 0.75 + Math.min(1.5, Math.abs(body) / 2.2)
    const v = Math.round(1000 * vol * size * (0.8 + this.rnd() * 0.4))
    this.bars.push({ o: r2(o), h: r2(h), l: r2(l), c: r2(c), v })
    return this
  }

  /**
   * n noisy bars trending in the direction of `slope`. The net move is fixed
   * (and damped), so a lead-in trend is always visible but stays small next to
   * the pattern candles that follow it.
   */
  drift(n: number, slope: number, vol = 1): this {
    return this.to(this.c + slope * 0.6 * n, n, vol)
  }

  /** n noisy bars whose final close lands exactly on `target`. */
  to(target: number, n: number, vol = 1): this {
    for (let left = n; left >= 1; left--) {
      const need = (target - this.c) / left
      const jitter =
        left === 1 ? 0 : (this.rnd() - 0.5) * Math.max(0.5, Math.abs(need))
      const gap = (this.rnd() - 0.5) * 0.2
      this.bar({
        gap,
        body: need + jitter - gap,
        up: 0.08 + this.rnd() * 0.42,
        dn: 0.08 + this.rnd() * 0.42,
        vol,
      })
    }
    return this
  }

  /** n small-bodied bars milling around the current price. */
  chop(n: number, size = 0.45, vol = 0.6): this {
    const anchor = this.c
    for (let k = 0; k < n; k++) {
      const pull = (anchor - this.c) * 0.5
      this.bar({
        gap: (this.rnd() - 0.5) * 0.2,
        body: pull + (this.rnd() - 0.5) * 2 * size,
        up: 0.1 + this.rnd() * 0.35,
        dn: 0.1 + this.rnd() * 0.35,
        vol,
      })
    }
    return this
  }

  /** A bar whose low touches `price` exactly (used for tests of support). */
  dipTo(price: number, body = 0.35, vol = 1.2): this {
    const gap = -0.15
    const o = this.c + gap
    const bottom = Math.min(o, o + body)
    return this.bar({
      gap,
      body,
      up: 0.12,
      dn: Math.max(0.05, bottom - price),
      vol,
    })
  }

  /** A bar whose high touches `price` exactly (used for tests of resistance). */
  pokeTo(price: number, body = -0.35, vol = 1.2): this {
    const gap = 0.15
    const o = this.c + gap
    const top = Math.max(o, o + body)
    return this.bar({
      gap,
      body,
      up: Math.max(0.05, price - top),
      dn: 0.12,
      vol,
    })
  }
}

const flipTone = (t?: Tone): Tone | undefined =>
  t === 'bull' ? 'bear' : t === 'bear' ? 'bull' : t

/** Reflect a scenario around a pivot price: every bullish picture becomes its bearish twin. */
export function mirror(s: Scenario, pivot = 100): Scenario {
  const m = (p: number) => r2(2 * pivot - p)
  return {
    ...s,
    bars: s.bars.map((b) => ({
      o: m(b.o),
      c: m(b.c),
      h: m(b.l),
      l: m(b.h),
      v: b.v,
    })),
    markers: s.markers?.map((k): Marker => ({
      ...k,
      side: k.side === 'over' ? 'under' : 'over',
      tone: flipTone(k.tone),
    })),
    levels: s.levels?.map((l): Level => ({
      ...l,
      price: m(l.price),
      tone: flipTone(l.tone),
    })),
    segments: s.segments?.map((g): Segment => ({
      ...g,
      from: [g.from[0], m(g.from[1])],
      to: [g.to[0], m(g.to[1])],
      tone: flipTone(g.tone),
    })),
    lines: s.lines?.map((l) => ({
      ...l,
      values: l.values.map((v) => (v == null ? null : m(v))),
    })),
  }
}

export const highest = (bars: Bar[], from: number, to: number) => {
  let at = from
  for (let k = from; k <= to; k++) if (bars[k].h > bars[at].h) at = k
  return at
}

export const lowest = (bars: Bar[], from: number, to: number) => {
  let at = from
  for (let k = from; k <= to; k++) if (bars[k].l < bars[at].l) at = k
  return at
}
