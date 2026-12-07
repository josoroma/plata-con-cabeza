import { quantile, seeded } from '@/lib/sim/random'

/**
 * The arithmetic behind a trading method, reduced to two numbers: how often it
 * wins, and how large the average win is next to the average loss. Losses are
 * the unit ("1R"), so a payoff of 2 means winners average twice the size of
 * losers.
 */
export type Edge = { winRate: number; payoff: number }

/** Average result per trade, in units of the amount risked. */
export const expectancy = ({ winRate, payoff }: Edge) =>
  winRate * payoff - (1 - winRate)

/** The win rate at which a given payoff ratio only breaks even. */
export const breakevenWinRate = (payoff: number) => 1 / (1 + payoff)

/** Fraction of capital that maximises long-run growth for this edge (Kelly). Negative means no edge. */
export const kelly = ({ winRate, payoff }: Edge) =>
  winRate - (1 - winRate) / payoff

/** Gain needed to get back to even after losing `loss` (both as fractions). */
export const recoveryGain = (loss: number) =>
  loss >= 1 ? Infinity : loss / (1 - loss)

/** Years of steady compounding at `rate` needed to recover from `loss`. */
export const recoveryYears = (loss: number, rate: number) =>
  Math.log(1 / (1 - loss)) / Math.log(1 + rate)

export function outcomes(n: number, winRate: number, rnd: () => number) {
  return Array.from({ length: n }, () => rnd() < winRate)
}

/** Compound an account through a sequence of wins and losses, risking `fraction` of it each time. */
export function equityPath(
  wins: boolean[],
  payoff: number,
  fraction: number,
  start = 100,
) {
  const path = [start]
  let equity = start
  for (const win of wins) {
    equity *= win ? 1 + fraction * payoff : 1 - fraction
    path.push(equity)
  }
  return path
}

/** Deepest peak-to-trough fall along a path, as a fraction. */
export function maxDrawdown(path: number[]) {
  let peak = path[0]
  let worst = 0
  for (const v of path) {
    if (v > peak) peak = v
    worst = Math.max(worst, 1 - v / peak)
  }
  return worst
}

export type RunStats = {
  /** Median ending value of an account that started at 100. */
  median: number
  /** One run in ten ends below this. */
  p10: number
  /** One run in ten ends above this. */
  p90: number
  /** Share of runs that end with a profit. */
  profitable: number
  /** Median of each run's deepest drawdown. */
  drawdown: number
  /** Share of runs that at some point lost half the account. */
  halved: number
}

/** Many independent runs of the same method, summarised. */
export function simulate(
  edge: Edge,
  fraction: number,
  trades: number,
  runs: number,
  seed: number,
): RunStats {
  const rnd = seeded(seed)
  const finals: number[] = []
  const drawdowns: number[] = []
  let halved = 0
  for (let r = 0; r < runs; r++) {
    let equity = 100
    let peak = 100
    let worst = 0
    for (let t = 0; t < trades; t++) {
      equity *= rnd() < edge.winRate ? 1 + fraction * edge.payoff : 1 - fraction
      if (equity > peak) peak = equity
      worst = Math.max(worst, 1 - equity / peak)
    }
    finals.push(equity)
    drawdowns.push(worst)
    if (worst >= 0.5) halved++
  }
  finals.sort((a, b) => a - b)
  drawdowns.sort((a, b) => a - b)
  return {
    median: quantile(finals, 0.5),
    p10: quantile(finals, 0.1),
    p90: quantile(finals, 0.9),
    profitable: finals.filter((v) => v > 100).length / runs,
    drawdown: quantile(drawdowns, 0.5),
    halved: halved / runs,
  }
}

/** Probability of at least one run of `k` or more consecutive losses somewhere in `n` trades. */
export function streakProbability(n: number, lossRate: number, k: number) {
  // state[j] = probability of no qualifying run so far, with j losses in a row right now
  let state = new Array<number>(k).fill(0)
  state[0] = 1
  for (let t = 0; t < n; t++) {
    const next = new Array<number>(k).fill(0)
    let alive = 0
    for (let j = 0; j < k; j++) {
      alive += state[j]
      if (j + 1 < k) next[j + 1] = state[j] * lossRate
    }
    next[0] = alive * (1 - lossRate)
    state = next
  }
  return 1 - state.reduce((a, b) => a + b, 0)
}
