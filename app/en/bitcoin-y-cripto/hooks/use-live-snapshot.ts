import { useEffect, useState } from 'react'

import { type LiveSnapshot, LiveSnapshotSchema } from '@/app/api/bitcoin/schema'
import { LIVE_ENDPOINT } from '@/app/(es)/bitcoin-y-cripto/constants'
import { liveView } from '@/app/en/bitcoin-y-cripto/utils'
import { withBasePath } from '@/lib/site/utils'

/**
 * Price and network figures from the snapshot the last build wrote, the same
 * file the Spanish edition reads. Until it arrives, or if it does not, the
 * saved figures show.
 */
export const useLiveSnapshot = () => {
  const [snapshot, setSnapshot] = useState<LiveSnapshot | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    const load = async () => {
      try {
        const response = await fetch(withBasePath(LIVE_ENDPOINT), {
          signal: controller.signal,
        })
        const parsed = LiveSnapshotSchema.safeParse(await response.json())
        if (parsed.success) setSnapshot(parsed.data)
      } catch {
        // Offline or aborted: keep what is on screen.
      }
    }

    void load()

    return () => controller.abort()
  }, [])

  return liveView(snapshot)
}
