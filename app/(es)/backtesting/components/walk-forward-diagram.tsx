import { WALK_KINDS } from '@/app/(es)/backtesting/constants'
import { walkDiagram } from '@/app/(es)/backtesting/utils'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { cn } from '@/lib/utils'

export const WalkForwardDiagram = () => {
  const diagram = walkDiagram()

  return (
    <FigureFrame
      kind='Gráfico'
      title='Afinar, descartar un tramo, probar y correr la ventana'
      caption={diagram.caption}
    >
      <div role='img' aria-label={diagram.label} className='px-5 pb-4'>
        <div className='flex flex-col gap-2'>
          {diagram.rows.map((row) => (
            <div
              key={row.id}
              className='grid grid-cols-[4.5rem_1fr] items-center gap-3'
            >
              <span className='text-xs text-muted-foreground'>{row.label}</span>
              <div className='relative h-3.5 rounded-full bg-muted'>
                {row.segments.map((segment) => (
                  <span
                    key={segment.id}
                    className={cn(
                      'absolute inset-y-0 rounded-full',
                      segment.className,
                    )}
                    style={segment.style}
                  />
                ))}
              </div>
            </div>
          ))}
          <div className='grid grid-cols-[4.5rem_1fr] gap-3'>
            <span className='text-xs text-muted-foreground'>Año</span>
            <div className='relative h-4'>
              {diagram.ticks.map((tick) => (
                <span
                  key={tick.id}
                  className='absolute -translate-x-1/2 font-mono text-[11px] text-muted-foreground tabular-nums'
                  style={tick.style}
                >
                  {tick.label}
                </span>
              ))}
            </div>
          </div>
        </div>
        <ul className='mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground'>
          {WALK_KINDS.map((kind) => (
            <li key={kind.id} className='inline-flex items-center gap-1.5'>
              <span
                aria-hidden
                className={cn('h-2 w-4 rounded-full', kind.className)}
              />
              {kind.label}
            </li>
          ))}
        </ul>
      </div>
    </FigureFrame>
  )
}
