'use client'

import { SizingTable } from '@/app/(es)/simulador/components/sizing-table'
import { TradeTable } from '@/app/(es)/simulador/components/trade-table'
import {
  JOURNAL_CAPTION,
  PLAN_CAPTION,
  RESULT_SERIES,
} from '@/app/(es)/simulador/constants'
import { useTradeJournal } from '@/app/(es)/simulador/hooks/use-trade-journal'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const TradeJournal = () => {
  const journal = useTradeJournal()

  return (
    <FigureFrame
      kind='Simulador'
      title='Bitácora de la cuenta de práctica'
      caption={JOURNAL_CAPTION}
    >
      <StatRow stats={journal.stats} />
      {journal.hasTrades && (
        <TrendChart
          label={journal.curveLabel}
          data={journal.curve}
          series={RESULT_SERIES}
          xKey='trade'
          yFormat='dollars'
          xFormat='number'
          reference={0}
          size='sm'
        />
      )}
      <Reading>{journal.reading}</Reading>
      {journal.hasTrades && (
        <div className='border-t px-5 py-4'>
          <SizingTable caption={PLAN_CAPTION} lines={journal.plans} />
        </div>
      )}
      {journal.hasTrades && <TradeTable rows={journal.rows} />}
    </FigureFrame>
  )
}
