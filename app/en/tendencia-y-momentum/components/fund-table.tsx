import { fundColumns } from '@/app/(es)/tendencia-y-momentum/utils'
import { SOURCES } from '@/app/en/tendencia-y-momentum/constants'
import { fundRows } from '@/app/en/tendencia-y-momentum/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const FundTable = () => (
  <FigureFrame
    kind='Comparison'
    title='Four US ETFs linked to trend and momentum'
    caption={
      <>
        Examples to compare, not recommendations. The annual expenses are the
        ones the pages showed on December 7, 2026; assets and the 2026 result
        carry their own date. DBMF’s data come from an information provider,
        because the issuer’s page could not be consulted.
        <Cite source={SOURCES.PIONLINE_DBMF} /> The data for KMLM, CTA and MTUM
        come from each issuer’s page.
        <Cite source={SOURCES.KRANESHARES_KMLM} />
        <Cite source={SOURCES.SIMPLIFY_CTA} />
        <Cite source={SOURCES.ISHARES_MTUM} /> The 2026 result is measured at
        net asset value. CTA’s page also shows a heading dated September 30,
        2026, so its cut-off date is somewhat ambiguous.
      </>
    }
  >
    <CompareTable
      caption='Holdings, annual expense, assets, start date and 2026 result of DBMF, KMLM, CTA and MTUM'
      rowHeader='Item'
      columns={fundColumns()}
      rows={fundRows()}
    />
  </FigureFrame>
)
