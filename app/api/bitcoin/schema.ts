import { z } from 'zod'

/** Coinbase spot price: { data: { amount: "47678.77", ... } }. */
export const CoinbaseSpotSchema = z.object({
  data: z.object({ amount: z.coerce.number().positive() }),
})

export type CoinbaseSpot = z.infer<typeof CoinbaseSpotSchema>

/** Ministerio de Hacienda reference rate for the dollar. */
export const HaciendaRateSchema = z.object({
  venta: z.object({ valor: z.number().positive() }),
})

export type HaciendaRate = z.infer<typeof HaciendaRateSchema>

/** mempool.space recommended fee rates, in satoshis per virtual byte. */
export const MempoolFeesSchema = z.object({
  fastestFee: z.number().nonnegative(),
  hourFee: z.number().nonnegative(),
})

export type MempoolFees = z.infer<typeof MempoolFeesSchema>

/** What /api/bitcoin returns. A null field means that source did not answer. */
export const LiveSnapshotSchema = z.object({
  /** When the build asked the sources (ISO 8601, UTC). */
  takenAt: z.iso.datetime(),
  priceUsd: z.number().positive().nullable(),
  colonesPerDollar: z.number().positive().nullable(),
  height: z.number().int().positive().nullable(),
  feeFast: z.number().nonnegative().nullable(),
  feeSlow: z.number().nonnegative().nullable(),
})

export type LiveSnapshot = z.infer<typeof LiveSnapshotSchema>
