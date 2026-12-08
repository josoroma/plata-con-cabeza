import { RecoveryLab } from '@/app/(es)/gestion-de-riesgo/components/recovery-lab'
import {
  DRAWDOWN_COLUMNS,
  SOURCES,
  TERMS,
} from '@/app/(es)/gestion-de-riesgo/constants'
import { drawdownRows } from '@/app/(es)/gestion-de-riesgo/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const LossesSection = () => (
  <LessonSection
    id='perdidas'
    title='Perder la mitad obliga a duplicar lo que queda'
  >
    <Prose>
      <p>
        Una cuenta de $10 000 que pierde 50% queda en $5 000. Para volver a
        $10 000, esos $5 000 tienen que ganar otros $5 000, o sea 100%. La
        ganancia necesaria es pérdida ÷ (1 − pérdida): 11,1% después de perder
        10%, 25% después de perder 20%, 100% después de perder 50% y 900%
        después de perder 90%. Hasta 20% la diferencia es pequeña; desde 50%, la
        ganancia que hace falta es mucho mayor que la pérdida.
      </p>
    </Prose>
    <RecoveryLab />
    <Prose>
      <p>
        La misma aritmética vale para quien compra un fondo y lo conserva por
        años. A la mayor baja desde un máximo hasta el mínimo que le siguió se
        le llama <Term term={TERMS.CAIDA_MAXIMA}>caída máxima</Term>. La tabla
        reúne algunas de fondos de índice, medidas con cierres de fin de mes y
        dividendos reinvertidos, en dólares.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparación'
      title='Caídas reales y lo que costó salir de ellas'
      caption={
        <>
          Rendimiento total a fin de mes, en dólares, según un agregador de
          datos, con información al 30 de noviembre de 2026. La ganancia para
          volver se calcula como pérdida ÷ (1 − pérdida).
          <Cite source={SOURCES.LAZYPORTFOLIO_QQQ} />
          <Cite source={SOURCES.LAZYPORTFOLIO_SPY} />
          <Cite source={SOURCES.LAZYPORTFOLIO_BND} />
        </>
      }
    >
      <CompareTable
        caption='Caídas de fondos de índice desde su máximo, ganancia necesaria para recuperarlas y fecha en que recuperaron el máximo'
        rowHeader='Fondo'
        columns={DRAWDOWN_COLUMNS}
        rows={drawdownRows()}
      />
    </FigureFrame>
    <Prose>
      <p>
        El fondo del Nasdaq-100 perdió 81,08% entre abril de 2000 y setiembre de
        2002, y para volver necesitaba ganar 428,5%. Lo logró en octubre de
        2014, 175 meses después del máximo.
        <Cite source={SOURCES.LAZYPORTFOLIO_QQQ} /> El fondo de bonos BND cayó
        menos, 17,28% entre agosto de 2020 y octubre de 2022, y al 30 de
        noviembre de 2026 seguía por debajo de su máximo.
        <Cite source={SOURCES.LAZYPORTFOLIO_BND} />
      </p>
    </Prose>
  </LessonSection>
)
