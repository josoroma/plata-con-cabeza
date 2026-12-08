import { KEY_INITIAL } from '@/app/(es)/bots-de-trading/constants'
import { useToggleSet } from '@/app/(es)/bots-de-trading/hooks/use-toggle-set'
import { KEY_OPTIONS } from '@/app/en/bots-de-trading/constants'
import { assessKey, keyNotes, keyStats } from '@/app/en/bots-de-trading/utils'

/** Permissions and restrictions of one API key, and what a copy of it allows. */
export const useKeyLab = () => {
  const key = useToggleSet(KEY_OPTIONS, KEY_INITIAL)
  const assessment = assessKey(key.state)

  return {
    items: key.items,
    stats: keyStats(key.state),
    threats: assessment.threats,
    notes: keyNotes(key.state),
    onReset: key.onReset,
  }
}
