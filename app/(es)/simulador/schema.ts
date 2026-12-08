import { z } from 'zod'

import {
  MARKET_IDS,
  MARKET_LENGTH,
  MARKET_MODES,
  RISK_RANGE,
  SETUP_IDS,
  STOP_RANGE,
  STORAGE_VERSION,
  TARGET_RANGE,
  WARMUP,
} from '@/app/(es)/simulador/constants'

/*
 * Everything the simulator keeps in localStorage is described here, so a
 * stored value from an older build (or a hand-edited one) is dropped instead
 * of crashing the page.
 */

const side = z.enum(['long', 'short'])
const setup = z.enum(SETUP_IDS)
const price = z.number().positive().finite()
const money = z.number().finite()
const barIndex = z
  .number()
  .int()
  .min(0)
  .max(MARKET_LENGTH - 1)

export const PositionSchema = z.object({
  side,
  qty: z.number().int().positive(),
  entryIndex: barIndex,
  entryPrice: price,
  stop: price,
  /** Where the stop sat when the order filled; R is measured against it. */
  initialStop: price,
  target: price.nullable(),
  /** Risk per trade chosen on the ticket, in percent (1 = 1%). */
  riskPct: z.number().positive().finite(),
  /** Dollars the ticket meant to risk. */
  plannedRisk: money,
  /** Dollars actually at risk at the fill: stop distance times size. */
  initialRisk: money,
  /** Largest risk held at any moment; grows when the stop moves away. */
  maxRisk: money,
  setup,
  /** Entry on the side of the moving average the price closed on. */
  withTrend: z.boolean(),
})

export type Position = z.infer<typeof PositionSchema>

export const TradeSchema = z.object({
  id: z.number().int().positive(),
  session: z.number().int().positive(),
  side,
  qty: z.number().int().positive(),
  entryIndex: barIndex,
  entryPrice: price,
  exitIndex: barIndex,
  exitPrice: price,
  reason: z.enum(['stop', 'target', 'manual', 'end']),
  /** Filled at the open because the candle jumped past the order's price. */
  isGap: z.boolean(),
  initialStop: price,
  riskPct: z.number().positive().finite(),
  plannedRisk: money,
  initialRisk: money,
  maxRisk: money,
  /** Net of both commissions and of slippage. */
  pnl: money,
  /** `pnl` in units of `initialRisk`. */
  r: money,
  setup,
  withTrend: z.boolean(),
  balanceAfter: money,
})

export type Trade = z.infer<typeof TradeSchema>

export const SessionSchema = z.object({
  version: z.literal(STORAGE_VERSION),
  /** Counts the markets loaded since the account was last reset. */
  number: z.number().int().positive(),
  /** What the reader picked; "sorpresa" keeps the market's name hidden. */
  mode: z.enum(MARKET_MODES),
  market: z.enum(MARKET_IDS),
  seed: z.number().int(),
  /** Index of the last candle the reader has seen. */
  cursor: z
    .number()
    .int()
    .min(WARMUP - 1)
    .max(MARKET_LENGTH - 1),
  startBalance: money,
  /** Realised cash: every closed result and every commission paid so far. */
  balance: money,
  position: PositionSchema.nullable(),
  isFinished: z.boolean(),
})

export type Session = z.infer<typeof SessionSchema>

export const JournalSchema = z.object({
  version: z.literal(STORAGE_VERSION),
  trades: z.array(TradeSchema),
})

export type Journal = z.infer<typeof JournalSchema>

export const TicketSchema = z.object({
  side,
  /** Percent of the account to risk (1 = 1%). */
  riskPct: z.number().min(RISK_RANGE.min).max(RISK_RANGE.max),
  /** Price units between the last close and the stop. */
  stopDistance: z.number().min(STOP_RANGE.min).max(STOP_RANGE.max),
  /** Target as a multiple of the stop distance; 0 means no target. */
  targetR: z.number().min(TARGET_RANGE.min).max(TARGET_RANGE.max),
  setup,
})

export type Ticket = z.infer<typeof TicketSchema>

export const MissionLogSchema = z.object({
  done: z.array(z.string().max(64)).max(32),
})

export type MissionLog = z.infer<typeof MissionLogSchema>
