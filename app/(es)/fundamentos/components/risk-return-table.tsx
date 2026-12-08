import { RISK_RETURN_COLUMNS, SOURCES } from '@/app/(es)/fundamentos/constants'
import { returnsPeriod, riskReturnRows } from '@/app/(es)/fundamentos/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const RiskReturnTable = () => (
  <FigureFrame
    kind='Comparación'
    title='Lo que rindió cada activo y lo que hubo que aguantar'
    caption={
      <>
        Rendimiento compuesto anual en dólares de {returnsPeriod()}, por año
        calendario, antes de costos e impuestos. La inflación descontada es la
        de Estados Unidos. La volatilidad es la desviación estándar de los
        rendimientos anuales. Las letras del Tesoro se miden con la tasa
        promedio de cada año. Son resultados pasados y no anticipan los que
        vienen.
        <Cite source={SOURCES.DAMODARAN} />
        <Cite source={SOURCES.NOVEL_INVESTOR} />
        <Cite source={SOURCES.SP500_TR} />
        <Cite source={SOURCES.MSCI_WORLD} />
        <Cite source={SOURCES.MSCI_ACWI} />
        <Cite source={SOURCES.FRED_CPI} />
      </>
    }
  >
    <CompareTable
      caption='Rendimiento anual, rendimiento después de inflación, volatilidad, peor año y años en negativo de cinco tipos de activos en dólares'
      rowHeader='Activo'
      columns={RISK_RETURN_COLUMNS}
      rows={riskReturnRows()}
    />
  </FigureFrame>
)
