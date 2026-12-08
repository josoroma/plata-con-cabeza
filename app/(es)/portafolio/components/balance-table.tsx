import { BALANCE_COLUMNS, BALANCE_ROWS } from '@/app/(es)/portafolio/constants'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const BalanceTable = () => (
  <FigureFrame
    kind='Comparación'
    title='Lo que ya forma parte de su portafolio'
    caption='Cada fila es una parte del patrimonio de una persona asalariada en Costa Rica, con la moneda y el riesgo que ya trae.'
  >
    <CompareTable
      caption='ROP, pensión de la Caja, casa, salario, deudas y ahorros: en qué moneda están, a qué se parecen y qué ponen en el conjunto'
      rowHeader='Parte'
      columns={BALANCE_COLUMNS}
      rows={BALANCE_ROWS}
    />
  </FigureFrame>
)
