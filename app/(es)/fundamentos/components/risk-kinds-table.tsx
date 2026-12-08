import {
  RISK_KIND_COLUMNS,
  RISK_KINDS,
  SOURCES,
} from '@/app/(es)/fundamentos/constants'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const RiskKindsTable = () => (
  <FigureFrame
    kind='Comparación'
    title='Seis cosas que se llaman riesgo'
    caption={
      <>
        Fuentes de los ejemplos, en el orden de la tabla.
        <Cite source={SOURCES.SP500_TR} />
        <Cite source={SOURCES.NACION_TPM_2026} />
        <Cite source={SOURCES.TC_EL_FINANCIERO_2022} />
        <Cite source={SOURCES.TC_LA_NACION_2026} />
        <Cite source={SOURCES.NACION_CDP_2026} />
        <Cite source={SOURCES.FINANCIERO_COOPESERVIDORES} />
        <Cite source={SOURCES.FINANCIERO_DESYFIN} />
      </>
    }
  >
    <CompareTable
      caption='Seis tipos de riesgo, qué es cada uno y un ejemplo'
      rowHeader='Riesgo'
      columns={RISK_KIND_COLUMNS}
      rows={RISK_KINDS}
    />
  </FigureFrame>
)
