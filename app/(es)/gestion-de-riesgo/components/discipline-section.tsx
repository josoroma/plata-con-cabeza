import Link from 'next/link'

import { RJournal } from '@/app/(es)/gestion-de-riesgo/components/r-journal'
import { SOURCES, TERMS } from '@/app/(es)/gestion-de-riesgo/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const DisciplineSection = () => (
  <LessonSection
    id='disciplina'
    title='Las reglas se escriben antes de la mala racha'
  >
    <Prose>
      <p>
        Con varias posiciones abiertas, el riesgo de cada una ya no alcanza para
        saber cuánto está en juego. El{' '}
        <Term term={TERMS.RIESGO_ABIERTO}>riesgo abierto</Term> suma lo que se
        perdería si todos los stops se ejecutaran a la vez, y es la cifra que
        importa cuando las posiciones tienen una{' '}
        <Term term={TERMS.CORRELACION}>correlación</Term> alta. Tres compras de
        acciones de tecnología con 1% de riesgo cada una se comportan como una
        sola apuesta de 3%, porque una mala noticia para el sector puede tocar
        los tres stops el mismo día.
      </p>
      <p>
        Para la cuenta entera hacen falta límites fijados antes de operar: un
        riesgo abierto máximo, una pérdida diaria que obliga a parar por el
        resto del día y una pérdida mensual que obliga a revisar el método antes
        de seguir. Cada quien pone sus números. Alguien que arriesga 1% por
        operación puede decidir, por ejemplo, que deja de operar el día en que
        pierde 3R y que revisa todo si el mes llega a −6R. Escrito de antemano,
        el límite no depende de cómo se sienta usted después de tres pérdidas.
      </p>
      <p>
        Operar más seguido tampoco ayuda. Entre 1991 y 1996, en un bróker de
        descuento de Estados Unidos, la quinta parte de los hogares que más
        operaba ganó 11,4% al año después de costos, mientras el mercado rindió
        17,9%, ambos en términos nominales. La diferencia vino sobre todo de lo
        que costaba operar tanto.
        <Cite source={SOURCES.BARBER_ODEAN_2000} />
      </p>
      <p>
        La <Term term={TERMS.BITACORA}>bitácora de operaciones</Term> muestra si
        un método funciona en sus manos. En ella usted anota cada operación
        cerrada, con su motivo, su entrada, su salida, lo que arriesgaba y lo
        que dejó, medido en R. Con pocas operaciones anotadas, una sola ganancia
        grande todavía mueve mucho el promedio.
      </p>
    </Prose>
    <RJournal />
    <Prose>
      <p>
        El <Link href='/simulador'>simulador</Link> del curso lleva su propia
        bitácora de las operaciones de práctica. Las reglas para detenerse
        también van por escrito: cuántas pérdidas seguidas, qué caída de la
        cuenta o qué pérdida del día obliga a dejar de operar y revisar la
        bitácora antes de volver.
      </p>
      <p>
        Un rendimiento garantizado supone un método sin rachas de pérdidas. La
        SUGEVAL cuenta entre las señales de fraude los rendimientos altos
        garantizados, las afirmaciones de estar regulado que usted no ha
        verificado, los productos complejos «manejados por expertos» y la
        presión o los plazos para invertir.
        <Cite source={SOURCES.SUGEVAL_FRAUDES} />
      </p>
    </Prose>
    <Callout tone='tico' title='Lo que la SUGEVAL supervisa y lo que no'>
      <p>
        En su advertencia del 22 de noviembre de 2018, la SUGEVAL explicó que
        las inversiones en forex quedan fuera de su ámbito de regulación, que
        algunas ofertas han resultado fraudulentas y que, si algo sale mal, los
        mecanismos para recuperar la plata quedan fuera de los supervisores
        financieros del país y muchas veces fuera de la jurisdicción
        costarricense.
        <Cite source={SOURCES.SUGEVAL_FOREX_2018} /> El 6 de julio de 2021
        advirtió sobre plataformas de educación que podrían estar captando
        ahorros del público sin regulación ni supervisión.
        <Cite source={SOURCES.SUGEVAL_EDUCACION_2021} /> Al 6 de diciembre de
        2026, su página de alertas al inversionista lista entidades que no están
        inscritas en el Registro Nacional de Valores e Intermediarios.
        <Cite source={SOURCES.SUGEVAL_ALERTAS} /> Que una entidad aparezca en
        esa lista significa que no está inscrita; que no aparezca no prueba que
        sea segura.
      </p>
    </Callout>
  </LessonSection>
)
