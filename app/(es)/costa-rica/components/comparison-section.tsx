import { ComparisonTable } from '@/app/(es)/costa-rica/components/comparison-table'
import { DecisionAid } from '@/app/(es)/costa-rica/components/decision-aid'
import { NetReturnLab } from '@/app/(es)/costa-rica/components/net-return-lab'
import { SOURCES, TERMS } from '@/app/(es)/costa-rica/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ComparisonSection = () => (
  <LessonSection id='comparacion' title='Ningún camino gana en todo'>
    <Prose>
      <p>
        Cada opción paga por lo que ofrece. Un CDP local se abre en la banca en
        línea, paga un impuesto único de 15% y, hasta ₡6 000 000 por entidad, lo
        cubre el FGD, salvo en las mutuales; a cambio, rinde lo que pagan las
        tasas del país, y al renovarlo recibe la tasa de ese momento. Un ETF
        comprado afuera puede reunir acciones de muchos países, pero enviar la
        plata y traerla de vuelta cuesta, Estados Unidos retiene parte de los
        dividendos y, si el fondo está domiciliado allá y usted fallece con más
        de $60 000 invertidos, sus herederos enfrentan el impuesto sucesorio de
        ese país.
        <Cite source={SOURCES.LEY_9635} />
        <Cite source={SOURCES.BCCR_FGD} />
        <Cite source={SOURCES.WISE_BNCR} />
        <Cite source={SOURCES.IRS_NO_RESIDENTES} />
        <Cite source={SOURCES.IRS_SUCESIONES} />
      </p>
      <p>
        Escoja un criterio para ver las diez opciones lado a lado, o filtre las
        que están en Costa Rica y las de afuera.
      </p>
    </Prose>
    <ComparisonTable />
    <Prose>
      <p>
        Los costos de afuera son en buena parte fijos: un envío, un retiro, una
        recepción. Los del CDP son proporcionales, porque la retención es un
        porcentaje de los intereses. Por eso el monto, el plazo y el rendimiento
        supuesto cambian cuál de los dos termina adelante. El fondo, además,
        descuenta todos los años sus{' '}
        <Term term={TERMS.GASTOS_CORRIENTES}>gastos corrientes</Term>. Pruebe
        con montos pequeños y plazos cortos, y después con lo contrario.
      </p>
    </Prose>
    <NetReturnLab />
    <Prose>
      <p>
        El peso de cada criterio depende de su situación: del monto, de cuándo
        va a necesitar la plata, de la moneda de sus gastos y del papeleo que
        esté dispuesto a llevar.
      </p>
    </Prose>
    <DecisionAid />
  </LessonSection>
)
