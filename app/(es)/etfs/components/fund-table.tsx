import type { FundTableProps } from '@/app/(es)/etfs/types'
import { Cite } from '@/components/lesson/cite'

/** Reference funds, one per row, each with the page its figures come from. */
export const FundTable = ({ caption, rows }: FundTableProps) => (
  <div className='overflow-x-auto'>
    <table className='w-full min-w-[46rem] border-t text-left text-sm'>
      <caption className='sr-only'>{caption}</caption>
      <thead>
        <tr className='border-b text-xs text-muted-foreground'>
          <th scope='col' className='px-5 py-3 font-medium'>
            Fondo
          </th>
          <th scope='col' className='px-4 py-3 font-medium'>
            Índice
          </th>
          <th scope='col' className='px-4 py-3 font-medium'>
            Domicilio
          </th>
          <th scope='col' className='px-4 py-3 font-medium'>
            Comisión anual
          </th>
          <th scope='col' className='px-4 py-3 font-medium'>
            Inicio
          </th>
          <th scope='col' className='px-4 py-3 font-medium'>
            Dividendos
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id} className='border-b align-top last:border-b-0'>
            <th scope='row' className='max-w-72 px-5 py-3 font-normal'>
              <span className='font-mono font-medium text-foreground'>
                {row.tickers}
              </span>
              <Cite source={row.source} />
              <span className='block text-xs leading-5 text-muted-foreground'>
                {row.name}
              </span>
              {row.detail && (
                <span className='block text-xs leading-5 text-muted-foreground'>
                  {row.detail}
                </span>
              )}
            </th>
            <td className='px-4 py-3 leading-6'>{row.index}</td>
            <td className='px-4 py-3 leading-6 whitespace-nowrap'>
              {row.domicile}
            </td>
            <td className='px-4 py-3 leading-6 whitespace-nowrap tabular-nums'>
              {row.fee}
              {row.isUnconfirmed && (
                <span className='block text-xs text-muted-foreground'>
                  por confirmar
                </span>
              )}
            </td>
            <td className='px-4 py-3 leading-6 whitespace-nowrap'>
              {row.inception}
            </td>
            <td className='px-4 py-3 leading-6'>{row.policy}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
