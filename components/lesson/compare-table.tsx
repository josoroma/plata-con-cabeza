import type { CompareTableProps } from '@/lib/course/types'

/** A scrollable comparison table: one row per criterion, one column per option. */
export const CompareTable = ({
  caption,
  rowHeader,
  columns,
  rows,
}: CompareTableProps) => (
  <div className='overflow-x-auto'>
    <table className='w-full min-w-[36rem] border-t text-left text-sm'>
      <caption className='sr-only'>{caption}</caption>
      <thead>
        <tr className='border-b text-xs text-muted-foreground'>
          <th scope='col' className='px-5 py-3 font-medium'>
            {rowHeader}
          </th>
          {columns.map((column) => (
            <th key={column.id} scope='col' className='px-4 py-3 font-medium'>
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id} className='border-b align-top last:border-b-0'>
            <th
              scope='row'
              className='px-5 py-3 font-medium whitespace-nowrap text-foreground'
            >
              {row.label}
            </th>
            {columns.map((column) => (
              <td key={column.id} className='px-4 py-3 leading-6'>
                {row.cells[column.id]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
