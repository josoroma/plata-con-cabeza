import { UPSTREAM, UPSTREAM_TIMEOUT_MS } from '@/app/api/bitcoin/constants'
import {
  CoinbaseSpotSchema,
  HaciendaRateSchema,
  type LiveSnapshot,
  MempoolFeesSchema,
} from '@/app/api/bitcoin/schema'

/** Runs a task and turns any failure into null, so one source cannot break the rest. */
export const settle = async <Value>(task: () => Promise<Value>) => {
  try {
    return await task()
  } catch {
    return null
  }
}

export const fetchUpstream = async (url: string) => {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    headers: { accept: 'application/json, text/plain' },
  })
  if (!response.ok) throw new Error(`Upstream answered ${response.status}`)
  return response
}

/** When a source answered: its own Date header, which a cached response keeps. */
export const takenAtFrom = (header: string | null, fallback: Date) => {
  const at = header ? new Date(header) : fallback
  return (Number.isNaN(at.getTime()) ? fallback : at).toISOString()
}

export const loadPrice = async () => {
  const response = await fetchUpstream(UPSTREAM.PRICE)
  return {
    amount: CoinbaseSpotSchema.parse(await response.json()).data.amount,
    takenAt: takenAtFrom(response.headers.get('date'), new Date()),
  }
}

export const loadRate = async () => {
  const response = await fetchUpstream(UPSTREAM.RATE)
  return HaciendaRateSchema.parse(await response.json()).venta.valor
}

export const loadFees = async () => {
  const response = await fetchUpstream(UPSTREAM.FEES)
  return MempoolFeesSchema.parse(await response.json())
}

export const loadHeight = async () => {
  const response = await fetchUpstream(UPSTREAM.HEIGHT)
  const height = Number(await response.text())
  if (!Number.isInteger(height) || height <= 0) throw new Error('Bad height')
  return height
}

/** Asks every source at once and reports whatever answered. */
export const loadSnapshot = async (): Promise<LiveSnapshot> => {
  const [price, colonesPerDollar, fees, height] = await Promise.all([
    settle(loadPrice),
    settle(loadRate),
    settle(loadFees),
    settle(loadHeight),
  ])

  return {
    takenAt: price?.takenAt ?? new Date().toISOString(),
    priceUsd: price?.amount ?? null,
    colonesPerDollar,
    height,
    feeFast: fees?.fastestFee ?? null,
    feeSlow: fees?.hourFee ?? null,
  }
}
