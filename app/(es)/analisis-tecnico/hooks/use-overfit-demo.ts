import { useState } from 'react'

import { BREADTHS, OVERFIT_BATCH } from '@/app/(es)/analisis-tecnico/constants'
import {
  canAdvanceRun,
  nextRun,
  overfitBatchLabel,
  overfitCaption,
  overfitRunLabel,
  overfitView,
} from '@/app/(es)/analisis-tecnico/utils'
import { useChoice } from '@/hooks/use-choice'

/** Searches one example series at a time and keeps the running average. */
export const useOverfitDemo = () => {
  const breadth = useChoice(BREADTHS, 'muchas')
  const [run, setRun] = useState(1)
  const view = overfitView(run, breadth.value)

  const onNext = () => setRun((current) => nextRun(current, 1))
  const onBatch = () => setRun((current) => nextRun(current, OVERFIT_BATCH))
  const onRestart = () => setRun(1)

  return {
    breadth,
    runLabel: overfitRunLabel(run),
    batchLabel: overfitBatchLabel(),
    canAdvance: canAdvanceRun(run),
    canRestart: run > 1,
    onNext,
    onBatch,
    onRestart,
    scenario: view.scenario,
    label: view.label,
    stats: view.stats,
    reading: view.reading,
    tally: view.tally,
    caption: overfitCaption(),
  }
}
