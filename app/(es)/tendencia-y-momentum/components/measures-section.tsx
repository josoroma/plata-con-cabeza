import Link from 'next/link'

import { MomentumRanker } from '@/app/(es)/tendencia-y-momentum/components/momentum-ranker'
import { SOURCES, TERMS } from '@/app/(es)/tendencia-y-momentum/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const MeasuresSection = () => (
  <LessonSection
    id='dos-medidas'
    title='El momentum compara un precio con su pasado o con los demás'
  >
    <Prose>
      <p>
        En la lección de <Link href='/analisis-tecnico'>análisis técnico</Link>,
        usted leyó la tendencia en los máximos, los mínimos y las medias móviles
        de un gráfico. Los estudios académicos la reducen a un número: el
        rendimiento de un periodo fijo, a menudo los últimos doce meses. Ese
        número es el momentum, y se usa de dos maneras.
      </p>
      <p>
        El <Term term={TERMS.MOMENTUM_SERIE}>momentum de serie temporal</Term>{' '}
        mira cada mercado por separado. En la versión de Moskowitz, Ooi y
        Pedersen, la regla compra cada mes todo mercado cuyo rendimiento de los
        doce meses anteriores, por encima de la tasa sin riesgo, fue positivo.
        Si fue negativo, lo vende en corto, es decir, apuesta a la baja.
        Mantiene la posición un mes y vuelve a decidir.
        <Cite source={SOURCES.MOSKOWITZ_2012_PDF} /> Es una forma de{' '}
        <Term term={TERMS.SEGUIR_TENDENCIA}>seguimiento de tendencia</Term> que
        no mira lo que hacen los demás mercados.
      </p>
      <p>
        El <Term term={TERMS.MOMENTUM_TRANSVERSAL}>momentum transversal</Term>{' '}
        compara los activos entre sí. El factor de momentum que publica Kenneth
        French ordena cada mes las acciones de Estados Unidos por su rendimiento
        desde hace doce meses hasta hace dos, sin contar el mes más reciente.
        Compra el grupo de mejor rendimiento y vende en corto el de peor
        rendimiento.
        <Cite source={SOURCES.FRENCH_MOMENTUM} /> Lo que decide es el puesto en
        el orden: en un año en que todo cae, el primero de la lista puede ser
        una acción que perdió plata.
      </p>
      <p>
        La diferencia se nota cuando baja todo el mercado. La regla de serie
        temporal va saliendo de cada activo que cae y puede quedar en efectivo.
        La transversal siempre tiene algún activo arriba del orden y sigue
        comprando.
      </p>
    </Prose>
    <MomentumRanker />
    <Prose>
      <p>
        Con un periodo de 3 meses, los seis activos del ejemplo bajaron. La
        regla contra su propio pasado se queda en efectivo y la regla contra los
        demás compra de todos modos los dos que bajaron menos. El periodo
        también cambia el orden: el activo que encabeza la lista de 6 meses
        queda de cuarto en la de 12.
      </p>
    </Prose>
  </LessonSection>
)
