import type { Drawdown, SavingsPlan, SavingsPoint } from '@/lib/finance/types'

/** Growth factor of a run of yearly returns given in percent. */
export const compound = (percents: number[]) =>
  percents.reduce((growth, percent) => growth * (1 + percent / 100), 1)

/** Yearly rate (fraction) that turns 1 into `growth` over `years`. */
export const annualised = (growth: number, years: number) =>
  years > 0 && growth > 0 ? growth ** (1 / years) - 1 : 0

/** Value after each yearly return, starting at `start`. Includes the start. */
export const growthPath = (percents: number[], start = 1) =>
  percents.reduce(
    (path, percent) => [...path, path[path.length - 1] * (1 + percent / 100)],
    [start],
  )

export const mean = (values: number[]) =>
  values.length === 0
    ? 0
    : values.reduce((sum, value) => sum + value, 0) / values.length

/** Sample standard deviation. */
export const deviation = (values: number[]) => {
  if (values.length < 2) return 0
  const centre = mean(values)
  const squares = values.reduce((sum, value) => sum + (value - centre) ** 2, 0)
  return Math.sqrt(squares / (values.length - 1))
}

/** Deepest fall from a running high along a path of values. */
export const maxDrawdown = (path: number[]): Drawdown => {
  let high = 0
  let worst: Drawdown = { depth: 0, peak: 0, trough: 0 }
  path.forEach((value, index) => {
    if (value > path[high]) high = index
    const depth = path[high] > 0 ? value / path[high] - 1 : 0
    if (depth < worst.depth) worst = { depth, peak: high, trough: index }
  })
  return worst
}

/** Return after inflation; both arguments are fractions. */
export const realRate = (nominal: number, inflation: number) =>
  (1 + nominal) / (1 + inflation) - 1

/** Gain needed to get back to the starting value after a loss (fractions). */
export const recoveryGain = (loss: number) =>
  loss >= 1 ? Infinity : loss / (1 - loss)

/** Weighted sum; weights are fractions that should add up to 1. */
export const weighted = (values: number[], weights: number[]) =>
  values.reduce((sum, value, index) => sum + value * (weights[index] ?? 0), 0)

/**
 * Year-end balances of a plan with monthly contributions. The rate and the
 * fee are converted to monthly equivalents; the fee comes off the balance.
 */
export const savingsPath = ({
  initial,
  monthly,
  years,
  rate,
  fee = 0,
}: SavingsPlan): SavingsPoint[] => {
  const monthlyGrowth = ((1 + rate) * (1 - fee)) ** (1 / 12)
  const points: SavingsPoint[] = [
    { year: 0, balance: initial, contributed: initial },
  ]
  let balance = initial
  for (let month = 1; month <= Math.round(years * 12); month += 1) {
    balance = balance * monthlyGrowth + monthly
    if (month % 12 === 0) {
      points.push({
        year: month / 12,
        balance,
        contributed: initial + monthly * month,
      })
    }
  }
  return points
}
