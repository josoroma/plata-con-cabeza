import Link from 'next/link'

import { BreakoutSimulator } from '@/app/(es)/tendencia-y-momentum/components/breakout-simulator'
import { SOURCES, TERMS } from '@/app/(es)/tendencia-y-momentum/constants'
import { breakoutFacts } from '@/app/(es)/tendencia-y-momentum/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const BreakoutSection = () => {
  const facts = breakoutFacts()

  return (
    <LessonSection
      id='ruptura'
      title='Una ruptura de canal pone la tendencia en reglas escritas'
    >
      <Prose>
        <p>
          Una regla de tendencia tiene que decir cuándo entra y cuándo sale sin
          dejar nada al criterio de quien opera. Una forma de escribirla usa un{' '}
          <Term term={TERMS.CANAL}>canal de precios</Term>: el techo es el
          cierre más alto de las últimas sesiones y el piso, el cierre más bajo.
          Un cierre por encima del techo es una{' '}
          <Term term={TERMS.RUPTURA}>ruptura</Term>, y la regla compra. Un
          cierre por debajo del piso de un canal más corto la saca. Como ese
          piso sube junto con el precio, funciona como un{' '}
          <Term term={TERMS.STOP_LOSS}>stop</Term> que va detrás de la ganancia.
        </p>
        <p>
          La idea es pariente del momentum de serie temporal. Si el precio
          cierra por encima del cierre más alto de las 20 sesiones anteriores,
          también queda por encima del cierre de hace 20 sesiones, así que su
          rendimiento en ese periodo es positivo. Levine y Pedersen mostraron en
          2016 que los cruces de{' '}
          <Term term={TERMS.MEDIA_MOVIL}>medias móviles</Term> y los demás
          filtros lineales de tendencia se pueden escribir como casos
          particulares del momentum de serie temporal; así lo resumen Hurst, Ooi
          y Pedersen en una nota de su artículo.
          <Cite source={SOURCES.HURST_2017_PDF} /> Un canal usa máximos y
          mínimos, que no forman un filtro lineal, y ninguno de los estudios
          consultados para esta lección prueba reglas de canal. El simulador
          muestra cómo se comporta la regla; no prueba que funcione.
        </p>
      </Prose>
      <BreakoutSimulator />
      <Prose>
        <p>
          Con los valores iniciales, en la serie con tendencia la regla{' '}
          {facts.trendTally} y aun así {facts.trendResult}, antes de costos.
          Unas pocas operaciones que agarraron subidas largas pagaron todas las
          demás. Usted ya lo vio en la lección de{' '}
          <Link href='/estrategias#esperanza'>estrategias</Link>: el porcentaje
          de aciertos, por sí solo, no dice si una regla gana. En la serie sin
          tendencia, la misma regla {facts.rangeResult}, porque la mayoría de
          las rupturas fueron{' '}
          <Term term={TERMS.SENAL_FALSA}>señales falsas</Term> que el precio
          desmintió poco después.
        </p>
        <p>
          Fíjese también en comprar y mantener. En la serie con tendencia,
          quedarse comprado de principio a fin dio {facts.trendHold}, más que la
          regla. La regla compra cuando la subida ya arrancó y vende cuando el
          precio ya bajó hasta el piso del canal. Su ventaja aparece en las
          caídas largas, porque sale antes de sufrirlas completas, y esta serie
          tiene una sola. Pruebe un piso de 5 sesiones: la regla sale antes,
          opera más veces, acierta más y, en esta serie, termina con menos
          ganancia.
        </p>
        <p>
          El ejemplo usa un solo activo. Las estrategias que estudiaron Hurst y
          sus coautores repartían el riesgo entre decenas de mercados y
          ajustaban cada posición por su volatilidad.
          <Cite source={SOURCES.HURST_2017_PDF} /> Una regla aplicada a un solo
          activo se queda con las señales falsas y sin esa diversificación. La
          lección{' '}
          <Link href='/backtesting'>Probar una estrategia sin engañarse</Link>{' '}
          explica cómo evaluar una regla con datos del pasado.
        </p>
      </Prose>
    </LessonSection>
  )
}
