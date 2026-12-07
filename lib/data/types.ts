import type { ChartColor } from '@/lib/charts/types'

/** The series in the yearly returns table. */
export type AssetKey =
  'sp500' | 'nasdaq100' | 'world' | 'eafe' | 'em' | 'usAgg' | 'tbill'

/** One calendar year, in percent. `cpi` is US inflation, December to December. */
export type AnnualReturn = Record<AssetKey, number> & {
  year: number
  cpi: number
}

export type AssetInfo = {
  key: AssetKey
  /** Short Spanish name for legends and controls. */
  label: string
  /** What the index holds, in one line. */
  holds: string
  /** How the return is measured; shown in captions. */
  basis: string
  color: ChartColor
}
