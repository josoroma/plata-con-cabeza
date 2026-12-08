'use client'

import { FeedbackLine } from '@/app/(es)/simulador/components/feedback-line'
import { MarketPicker } from '@/app/(es)/simulador/components/market-picker'
import { OrderTicket } from '@/app/(es)/simulador/components/order-ticket'
import { PositionPanel } from '@/app/(es)/simulador/components/position-panel'
import { ReplayBar } from '@/app/(es)/simulador/components/replay-bar'
import { SessionDebrief } from '@/app/(es)/simulador/components/session-debrief'
import { DESK_CHART_HEIGHT } from '@/app/(es)/simulador/constants'
import { useTradingDesk } from '@/app/(es)/simulador/hooks/use-trading-desk'
import { CandleChart } from '@/components/charts/candle-chart'
import { ChartLegend } from '@/components/charts/chart-legend'
import { ChoiceField } from '@/components/controls/choice-field'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const TradingDesk = () => {
  const desk = useTradingDesk()

  return (
    <FigureFrame
      kind='Simulador'
      title='Mesa de práctica con plata de mentira'
      caption={desk.assumptions}
    >
      <MarketPicker
        choice={desk.picker.choice}
        canLoad={desk.picker.canLoad}
        loadHint={desk.picker.loadHint}
        resetNote={desk.picker.resetNote}
        isConfirming={desk.picker.isConfirming}
        onLoad={desk.picker.onLoad}
        onAskReset={desk.picker.onAskReset}
        onConfirmReset={desk.picker.onConfirmReset}
        onCancelReset={desk.picker.onCancelReset}
      />
      <div className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t px-5 py-3'>
        <p className='text-sm font-medium'>{desk.market}</p>
        <ChoiceField
          label='Velas a la vista'
          options={desk.view.options}
          value={desk.view.value}
          onChange={desk.view.onChange}
        />
      </div>
      <div className='px-1 sm:px-2'>
        <CandleChart
          scenario={desk.scene}
          label={desk.chartLabel}
          height={DESK_CHART_HEIGHT}
        />
      </div>
      <ChartLegend scenario={desk.legend} />
      <ReplayBar
        progress={desk.replay.progress}
        canAdvance={desk.replay.canAdvance}
        onNext={desk.replay.onNext}
        onSkip={desk.replay.onSkip}
      />
      <FeedbackLine feedback={desk.feedback} />
      <StatRow stats={desk.stats} className='border-t sm:grid-cols-3' />
      {desk.order && (
        <OrderTicket
          side={desk.order.side}
          setup={desk.order.setup}
          fields={desk.order.fields}
          lines={desk.order.lines}
          levels={desk.order.levels}
          note={desk.order.note}
          submitLabel={desk.order.submitLabel}
          canSubmit={desk.order.canSubmit}
          swingLabel={desk.order.swingLabel}
          onSwingStop={desk.order.onSwingStop}
          onSubmit={desk.order.onSubmit}
        />
      )}
      {desk.holding && (
        <PositionPanel
          title={desk.holding.title}
          rows={desk.holding.rows}
          stopDownLabel={desk.holding.stopDownLabel}
          stopUpLabel={desk.holding.stopUpLabel}
          canStopDown={desk.holding.canStopDown}
          canStopUp={desk.holding.canStopUp}
          hasTarget={desk.holding.hasTarget}
          canStopToEntry={desk.holding.canStopToEntry}
          onStopDown={desk.holding.onStopDown}
          onStopUp={desk.holding.onStopUp}
          onStopToEntry={desk.holding.onStopToEntry}
          onRemoveTarget={desk.holding.onRemoveTarget}
          onClose={desk.holding.onClose}
        />
      )}
      {desk.summary && <SessionDebrief summary={desk.summary} />}
    </FigureFrame>
  )
}
