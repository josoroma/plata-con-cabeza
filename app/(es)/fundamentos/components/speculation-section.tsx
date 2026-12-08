import Link from 'next/link'

import { ActivityDrill } from '@/app/(es)/fundamentos/components/activity-drill'
import { ActivityTable } from '@/app/(es)/fundamentos/components/activity-table'
import { SOURCES, TERMS } from '@/app/(es)/fundamentos/constants'
import { speculationFacts } from '@/app/(es)/fundamentos/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const SpeculationSection = () => {
  const facts = speculationFacts()

  return (
    <LessonSection
      id='especular'
      title='Invertir, hacer trading y apostar son tres cosas distintas'
    >
      <Prose>
        <p>
          El mismo mercado se puede usar de tres maneras. Invertir es comprar un
          activo por lo que produce (utilidades, dividendos, intereses) y darle
          años para que lo produzca. Hacer trading es buscar ganancias en los
          cambios de precio, en plazos de minutos a semanas, con reglas de
          entrada, de salida y de tamaño. El trading es una forma de{' '}
          <Term term={TERMS.ESPECULACION}>especulación</Term>: la ganancia
          depende de lo que haga el precio y no de lo que produzca el activo.
          Sin método ni límite de pérdida, la especulación se vuelve una
          apuesta.
        </p>
      </Prose>
      <ActivityTable />
      <Prose>
        <p>
          El <Term term={TERMS.DAY_TRADING}>trading intradía</Term> (day
          trading) abre y cierra las operaciones en la misma sesión. El{' '}
          <Term term={TERMS.APALANCAMIENTO}>apalancamiento</Term> permite mover
          posiciones más grandes que la plata propia, con las ganancias y las
          pérdidas multiplicadas. Las lecciones de{' '}
          <Link href='/velas'>velas</Link>,{' '}
          <Link href='/analisis-tecnico'>análisis técnico</Link>,{' '}
          <Link href='/estrategias'>estrategias</Link> y{' '}
          <Link href='/gestion-de-riesgo'>gestión de riesgo</Link> explican cómo
          funciona el trading, y el <Link href='/simulador'>simulador</Link>{' '}
          permite practicar sin plata real.
        </p>
      </Prose>
      <Callout
        tone='cuidado'
        title='La mayoría de quienes operan a corto plazo pierde'
      >
        <p>
          En Brasil, de las personas que empezaron a hacer trading intradía con
          futuros del índice de la bolsa entre {facts.brazilFrom} y{' '}
          {facts.brazilTo} y siguieron al menos {facts.brazilSessions} sesiones,{' '}
          {facts.brazil} perdió plata.
          <Cite source={SOURCES.CHAGUE_2020} /> En India, {facts.india} de las
          personas que operaron derivados sobre acciones en el año fiscal
          2025-2026 terminaron con pérdidas.
          <Cite source={SOURCES.SEBI_2026} />
        </p>
        <p>
          Seguir más tiempo no mejoró el resultado. En Brasil no hubo señales de
          que aprendieran con la experiencia, y en India la proporción de
          perdedores fue mayor entre quienes llevaban más años operando.
          <Cite source={SOURCES.CHAGUE_2020} />
          <Cite source={SOURCES.SEBI_2026} />
        </p>
      </Callout>
      <Prose>
        <p>
          Invertir también se puede hacer mal. Morningstar comparó unos{' '}
          {facts.funds} fondos y ETF de Estados Unidos en los diez años al{' '}
          {facts.gapAsOf}: los fondos rindieron {facts.fundReturn} al año y el
          dólar promedio de sus inversionistas, {facts.investorReturn}.
          <Cite source={SOURCES.MORNINGSTAR_GAP} /> La diferencia, {facts.gap}{' '}
          puntos por año, refleja en buena parte cuándo compraron y vendieron;
          Morningstar aclara que no todo es error, porque también cuenta cuándo
          tenía cada quien la plata para invertir.
        </p>
        <p>Clasifique los casos que siguen.</p>
      </Prose>
      <ActivityDrill />
    </LessonSection>
  )
}
