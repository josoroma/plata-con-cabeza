import type { TradeTableProps } from '@/app/(es)/simulador/types'
import { STAT_TONES } from '@/lib/controls/constants'
import { cn } from '@/lib/utils'

/** Closed trades, newest first; scrolls inside its own box on small screens. */
export const TradeTable = ({ rows }: TradeTableProps) => (
  <div className='max-h-[26rem] overflow-auto border-t'>
    <table className='w-full min-w-[46rem] text-left text-sm'>
      <caption className='sr-only'>
        Closed trades, from the most recent to the oldest
      </caption>
      <thead className='sticky top-0 bg-card'>
        <tr className='border-b text-xs text-muted-foreground'>
          <th scope='col' className='py-2.5 pr-3 pl-5 font-medium'>
            No.
          </th>
          <th scope='col' className='px-3 py-2.5 font-medium'>
            Session
          </th>
          <th scope='col' className='px-3 py-2.5 font-medium'>
            Side
          </th>
          <th scope='col' className='px-3 py-2.5 font-medium'>
            Plan
          </th>
          <th scope='col' className='px-3 py-2.5 text-right font-medium'>
            Entry
          </th>
          <th scope='col' className='px-3 py-2.5 text-right font-medium'>
            Exit
          </th>
          <th scope='col' className='px-3 py-2.5 text-right font-medium'>
            Result
          </th>
          <th scope='col' className='px-3 py-2.5 text-right font-medium'>
            R
          </th>
          <th scope='col' className='py-2.5 pr-5 pl-3 font-medium'>
            Reason
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id} className='border-b last:border-b-0'>
            <th
              scope='row'
              className='py-2 pr-3 pl-5 font-mono font-normal tabular-nums'
            >
              {row.number}
            </th>
            <td className='px-3 py-2 tabular-nums'>{row.session}</td>
            <td className='px-3 py-2 whitespace-nowrap'>{row.side}</td>
            <td className='px-3 py-2 whitespace-nowrap'>{row.setup}</td>
            <td className='px-3 py-2 text-right font-mono tabular-nums'>
              {row.entry}
            </td>
            <td className='px-3 py-2 text-right font-mono tabular-nums'>
              {row.exit}
            </td>
            <td
              className={cn(
                'px-3 py-2 text-right font-mono whitespace-nowrap tabular-nums',
                STAT_TONES[row.tone],
              )}
            >
              {row.pnl}
            </td>
            <td
              className={cn(
                'px-3 py-2 text-right font-mono whitespace-nowrap tabular-nums',
                STAT_TONES[row.tone],
              )}
            >
              {row.r}
            </td>
            <td className='py-2 pr-5 pl-3 whitespace-nowrap'>{row.reason}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
