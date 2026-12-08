import {
  TAX_COLUMNS,
  TAX_ROWS,
  TAX_TABLE_SOURCES,
} from '@/app/(es)/costa-rica/constants'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const TaxTable = () => (
  <FigureFrame
    kind='Comparación'
    title='Quién cobra qué sobre cada ingreso'
    caption={
      <>
        Reglas vigentes al 6 de diciembre de 2026 para una persona que reside en
        Costa Rica y no es ciudadana ni residente de Estados Unidos. Si se
        aprueba el expediente 25.796, que a esa fecha seguía en comisión, la
        renta de fuente extranjera pagaría 15% en Costa Rica. Confirme su caso
        con un profesional tributario.
        {TAX_TABLE_SOURCES.map((source) => (
          <Cite key={source.id} source={source} />
        ))}
      </>
    }
  >
    <CompareTable
      caption='Impuestos sobre los ingresos de una inversión, en Costa Rica y en Estados Unidos, al 6 de diciembre de 2026'
      rowHeader='Ingreso'
      columns={TAX_COLUMNS}
      rows={TAX_ROWS}
    />
  </FigureFrame>
)
