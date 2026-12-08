import { SOURCES } from '@/app/(es)/tendencia-y-momentum/constants'
import { fundColumns, fundRows } from '@/app/(es)/tendencia-y-momentum/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const FundTable = () => (
  <FigureFrame
    kind='Comparación'
    title='Cuatro ETF de Estados Unidos ligados a la tendencia y al momentum'
    caption={
      <>
        Ejemplos para comparar, no recomendaciones. Los gastos anuales son los
        que mostraban las páginas el 7 de diciembre de 2026; los activos y el
        resultado de 2026 llevan su propia fecha. Los datos de DBMF vienen de un
        proveedor de información, porque la página del emisor no se pudo
        consultar.
        <Cite source={SOURCES.PIONLINE_DBMF} /> Los de KMLM, CTA y MTUM vienen
        de la página de cada emisor.
        <Cite source={SOURCES.KRANESHARES_KMLM} />
        <Cite source={SOURCES.SIMPLIFY_CTA} />
        <Cite source={SOURCES.ISHARES_MTUM} /> El resultado de 2026 se mide con
        el valor liquidativo. La página de CTA también muestra un encabezado del
        30 de setiembre de 2026, así que su fecha de corte es algo ambigua.
      </>
    }
  >
    <CompareTable
      caption='Contenido, gasto anual, activos, fecha de inicio y resultado de 2026 de DBMF, KMLM, CTA y MTUM'
      rowHeader='Dato'
      columns={fundColumns()}
      rows={fundRows()}
    />
  </FigureFrame>
)
