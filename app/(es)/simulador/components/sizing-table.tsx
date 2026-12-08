import type { SizingTableProps } from '@/app/(es)/simulador/types'

/** A short worked calculation: what each line is, how it is computed, result. */
export const SizingTable = ({ caption, lines }: SizingTableProps) => (
  <div className='overflow-x-auto'>
    <table className='w-full min-w-[19rem] text-sm'>
      <caption className='pb-1.5 text-left text-xs text-muted-foreground'>
        {caption}
      </caption>
      <tbody>
        {lines.map((line) => (
          <tr key={line.id} className='border-t align-baseline'>
            <th scope='row' className='py-2 pr-3 text-left font-medium'>
              {line.label}
            </th>
            <td className='py-2 pr-3 font-mono text-xs text-muted-foreground tabular-nums'>
              {line.formula}
            </td>
            <td className='py-2 text-right font-mono whitespace-nowrap tabular-nums'>
              {line.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
