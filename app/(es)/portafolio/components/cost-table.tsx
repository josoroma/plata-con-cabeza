import { COST_COLUMNS } from '@/app/(es)/portafolio/constants'
import { behaviourFacts, costRows } from '@/app/(es)/portafolio/utils'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const CostTable = () => {
  const rows = costRows()
  const facts = behaviourFacts()

  return (
    <FigureFrame
      kind='Comparación'
      title='Lo que se lleva un costo anual'
      caption={`Cálculo con ${facts.costAmount} invertidos una sola vez durante ${facts.costYears} años y un rendimiento supuesto de ${facts.costRate} anual antes de costos. Ese rendimiento es un supuesto para la cuenta, no un pronóstico. El costo se cobra sobre el saldo, así que la proporción que se pierde no cambia con el rendimiento supuesto.`}
    >
      <CompareTable
        caption='Saldo final según el costo anual y cuánto menos es que sin costos'
        rowHeader='Costo anual'
        columns={COST_COLUMNS}
        rows={rows}
      />
    </FigureFrame>
  )
}
