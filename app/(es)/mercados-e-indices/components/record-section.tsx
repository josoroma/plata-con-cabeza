import { DrawdownExplorer } from '@/app/(es)/mercados-e-indices/components/drawdown-explorer'
import { DrawdownTable } from '@/app/(es)/mercados-e-indices/components/drawdown-table'
import { ReturnsExplorer } from '@/app/(es)/mercados-e-indices/components/returns-explorer'
import { SOURCES, TERMS } from '@/app/(es)/mercados-e-indices/constants'
import { recordFacts } from '@/app/(es)/mercados-e-indices/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RecordSection = () => {
  const facts = recordFacts()

  return (
    <LessonSection id='historia' title='El promedio esconde años muy distintos'>
      <Prose>
        <p>
          Entre {facts.firstYear} y {facts.lastYear}, el S&amp;P 500 rindió{' '}
          {facts.sp500Rate} anual compuesto en dólares, con dividendos
          reinvertidos y antes de costos e impuestos. Descontada la inflación de
          Estados Unidos, fueron {facts.sp500Real} al año. US$1 puesto al inicio
          terminó en {facts.sp500Final}.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.FRED_CPI} /> Dentro de esos {facts.years} años
          hubo uno de {facts.sp500Best} ({facts.sp500BestYear}) y otro de{' '}
          {facts.sp500Worst} ({facts.sp500WorstYear}).
        </p>
        <p>
          Cada barra del gráfico es un año calendario. Las cifras están en
          dólares y no descuentan inflación. Cuatro series son de{' '}
          <Term term={TERMS.RENDIMIENTO_TOTAL}>rendimiento total</Term>, que
          suma los dividendos reinvertidos. La del Nasdaq-100 mide solo el
          cambio de precio, y por eso queda por debajo de lo que recibió quien
          también cobró dividendos.
        </p>
      </Prose>
      <ReturnsExplorer />
      <Prose>
        <p>
          Los años malos a veces vienen seguidos. Para eso sirve otra medida, la{' '}
          <Term term={TERMS.CAIDA_MAXIMA}>caída máxima</Term> (drawdown): cuánto
          bajó el índice desde un punto alto hasta el punto más bajo que le
          siguió, y cuánto tardó en volver. Una pérdida pesa más que una
          ganancia del mismo tamaño: después de caer {facts.halfFall}, hace
          falta subir {facts.halfFallGain} para volver al punto de partida.
        </p>
      </Prose>
      <DrawdownExplorer />
      <Prose>
        <p>
          La misma caída da cifras distintas según la regla con que se mida. El
          gráfico anterior usa cierres de fin de año, que no registran lo que
          pasó entre enero y diciembre. En la crisis de 2008, el S&amp;P 500
          perdió {facts.sp500WorstLoss} con cierres de fin de año y dividendos,{' '}
          {facts.sp500MonthlyFall} con cierres de fin de mes y dividendos, y{' '}
          {facts.sp500DailyFall} con cierres diarios y sin dividendos.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.LAZYPORTFOLIO_SPY} />
          <Cite source={SOURCES.WIKIPEDIA_BAJISTA_2007} /> La tabla reúne caídas
          medidas por las propias fuentes, cada una con su base.
        </p>
      </Prose>
      <DrawdownTable />
      <Prose>
        <p>
          La recuperación más larga de la tabla es la del Nasdaq-100 después de
          2000. Con cierres de fin de mes y dividendos, el fondo QQQ cayó{' '}
          {facts.nasdaqMonthlyFall} y no volvió a su máximo hasta octubre de
          2014. Quien compró cerca del máximo esperó más de 14 años para volver
          a ver completa su plata.
          <Cite source={SOURCES.LAZYPORTFOLIO_QQQ} />
        </p>
      </Prose>
    </LessonSection>
  )
}
