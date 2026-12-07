import { CandleChart } from '@/components/charts/candle-chart'
import { ChartLegend } from '@/components/charts/chart-legend'
import { FigureFrame } from '@/components/lesson/figure-frame'
import type { CandleFigureProps } from '@/lib/charts/types'

/** A titled card with a price chart, its legend and a caption. */
export const CandleFigure = ({
  title,
  kind,
  scenario,
  label,
  caption,
  height = 300,
  showTime = true,
  chartKind,
  className,
}: CandleFigureProps) => (
  <FigureFrame
    title={title}
    kind={kind}
    caption={caption}
    className={className}
  >
    <div className='px-1 sm:px-2'>
      <CandleChart
        scenario={scenario}
        label={label}
        height={height}
        showTime={showTime}
        kind={chartKind}
      />
    </div>
    <ChartLegend scenario={scenario} />
  </FigureFrame>
)
