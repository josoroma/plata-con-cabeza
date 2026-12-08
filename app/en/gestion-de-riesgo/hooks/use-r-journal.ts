import { useAtom } from 'jotai'
import type { ChangeEvent } from 'react'
import { useState } from 'react'

import { journalTradesAtom } from '@/app/(es)/gestion-de-riesgo/atoms'
import {
  JOURNAL_SAMPLE,
  JOURNAL_STEP,
} from '@/app/(es)/gestion-de-riesgo/constants'
import type { NumberFieldProps } from '@/app/(es)/gestion-de-riesgo/types'
import {
  addTrade,
  journalCurve,
  journalSummary,
  parseResult,
  removeTrade,
  sanitizeTrades,
  signedResult,
} from '@/app/(es)/gestion-de-riesgo/utils'
import { JOURNAL_FIELD_LABEL } from '@/app/en/gestion-de-riesgo/constants'
import {
  buildJournalRows,
  buildQuickAdds,
  journalReading,
  journalStats,
} from '@/app/en/gestion-de-riesgo/utils'

/**
 * The reader's trades in R, kept in this browser through a Jotai atom. The
 * atom is the Spanish route's, so both editions show the same journal.
 */
export const useRJournal = () => {
  const [stored, setStored] = useAtom(journalTradesAtom)
  const [draft, setDraft] = useState('')

  const trades = sanitizeTrades(stored)
  const size = parseResult(draft)
  const summary = journalSummary(trades)

  const onAdd = (r: number) =>
    setStored((current) => addTrade(sanitizeTrades(current), r))

  const onRemove = (id: number) =>
    setStored((current) => removeTrade(sanitizeTrades(current), id))

  const onAddTyped = (sign: 1 | -1) => {
    if (size === null) return
    onAdd(signedResult(size, sign))
    setDraft('')
  }

  const field: NumberFieldProps = {
    label: JOURNAL_FIELD_LABEL,
    value: draft,
    step: JOURNAL_STEP,
    onChange: (event: ChangeEvent<HTMLInputElement>) =>
      setDraft(event.target.value),
  }

  return {
    field,
    canAdd: size !== null,
    onAddWin: () => onAddTyped(1),
    onAddLoss: () => onAddTyped(-1),
    quickAdds: buildQuickAdds(onAdd),
    rows: buildJournalRows(trades, onRemove),
    data: journalCurve(trades),
    stats: journalStats(summary),
    reading: journalReading(summary),
    onClear: () => setStored([]),
    onSample: () => setStored(JOURNAL_SAMPLE),
  }
}
