import { useAtom, useAtomValue } from 'jotai'

import { journalAtom, missionsAtom } from '@/app/(es)/simulador/atoms'
import type { MissionId } from '@/app/(es)/simulador/types'
import { toggleMission } from '@/app/(es)/simulador/utils'
import { missionItems, missionSummary } from '@/app/en/simulador/utils'

/** The practice missions: ticked by the reader, measured on the journal. */
export const useMissionList = () => {
  const [log, setLog] = useAtom(missionsAtom)
  const { trades } = useAtomValue(journalAtom)

  const onToggle = (id: MissionId) =>
    setLog((current) => toggleMission(current, id))

  return {
    items: missionItems(log, trades, onToggle),
    summary: missionSummary(log),
  }
}
