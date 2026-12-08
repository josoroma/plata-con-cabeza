'use client'

import { useLiveSnapshot } from '@/app/en/bitcoin-y-cripto/hooks/use-live-snapshot'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const LivePanel = () => {
  const { stats, network, status } = useLiveSnapshot()

  return (
    <FigureFrame
      kind='Data'
      title='Bitcoin as of the last check'
      caption={
        <span aria-live='polite'>
          {status} Price from Coinbase, selling exchange rate from the
          Ministerio de Hacienda (Costa Rica’s finance ministry) and network
          data from mempool.space and Blockchain.com.
        </span>
      }
    >
      <StatRow stats={stats} />
      <StatRow stats={network} className='border-t' />
    </FigureFrame>
  )
}
