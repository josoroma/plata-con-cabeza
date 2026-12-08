import { useAtomValue } from 'jotai'

import { journalAtom, sessionAtom } from '@/app/(es)/simulador/atoms'
import {
  journalStats,
  marketBars,
  resultCurve,
} from '@/app/(es)/simulador/utils'
import {
  curveLabel,
  journalReading,
  journalStatItems,
  planLines,
  tradeRows,
} from '@/app/en/simulador/utils'

/** The journal of the practice account, read from the same atoms as the desk. */
export const useTradeJournal = () => {
  const { trades } = useAtomValue(journalAtom)
  const session = useAtomValue(sessionAtom)
  const bars = marketBars(session.market, session.seed)
  const stats = journalStats(trades)

  return {
    stats: journalStatItems(stats, session, bars),
    curve: resultCurve(trades),
    curveLabel: curveLabel(stats),
    hasTrades: stats.count > 0,
    reading: journalReading(stats),
    plans: planLines(trades),
    rows: tradeRows(trades),
  }
}
