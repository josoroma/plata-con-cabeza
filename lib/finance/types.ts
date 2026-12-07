/** Inputs for a savings plan that compounds monthly. */
export type SavingsPlan = {
  /** Amount already saved at the start. */
  initial: number
  /** Added at the end of every month. */
  monthly: number
  years: number
  /** Assumed yearly return, as a fraction (0.07 = 7%). */
  rate: number
  /** Yearly cost charged on the balance, as a fraction. */
  fee?: number
}

/** The plan's state at the end of a year. */
export type SavingsPoint = {
  year: number
  balance: number
  contributed: number
}

export type Drawdown = {
  /** Largest fall from a previous high, as a negative fraction. */
  depth: number
  /** Index of the high the fall started from. */
  peak: number
  /** Index of the lowest point. */
  trough: number
}
