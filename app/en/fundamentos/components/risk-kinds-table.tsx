import {
  RISK_KIND_COLUMNS,
  RISK_KINDS,
  SOURCES,
} from '@/app/en/fundamentos/constants'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const RiskKindsTable = () => (
  <FigureFrame
    kind='Comparison'
    title='Six things called risk'
    caption={
      <>
        Sources for the examples, in the order of the table.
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
      caption='Six kinds of risk, what each one is and an example'
      rowHeader='Risk'
      columns={RISK_KIND_COLUMNS}
      rows={RISK_KINDS}
    />
  </FigureFrame>
)
