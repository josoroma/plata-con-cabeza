'use client'

import { useLiveSnapshot } from '@/app/(es)/bitcoin-y-cripto/hooks/use-live-snapshot'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const LivePanel = () => {
  const { stats, network, status } = useLiveSnapshot()

  return (
    <FigureFrame
      kind='Datos'
      title='Bitcoin en la última consulta'
      caption={
        <span aria-live='polite'>
          {status} Precio de Coinbase, tipo de cambio de venta del Ministerio de
          Hacienda y datos de red de mempool.space y Blockchain.com.
        </span>
      }
    >
      <StatRow stats={stats} />
      <StatRow stats={network} className='border-t' />
    </FigureFrame>
  )
}
