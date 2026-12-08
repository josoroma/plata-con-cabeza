import { RiskMirror } from '@/app/(es)/portafolio/components/risk-mirror'
import { SOURCES, TERMS } from '@/app/(es)/portafolio/constants'
import { goalsFacts } from '@/app/(es)/portafolio/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const GoalsSection = () => {
  const facts = goalsFacts()

  return (
    <LessonSection id='metas' title='Primero el para qué y el para cuándo'>
      <Prose>
        <p>
          Un <Term term={TERMS.PORTAFOLIO}>portafolio</Term> es todo lo que
          usted tiene invertido, visto como una sola cosa. Armarlo empieza por
          datos que no salen del mercado: para qué es la plata, cuánta hace
          falta, cuándo se va a usar y en qué moneda se va a gastar. La prima de
          una casa dentro de dos años y una pensión dentro de treinta piden
          portafolios distintos, aunque sean de la misma persona.
        </p>
        <p>
          El <Term term={TERMS.HORIZONTE}>horizonte</Term> marca cuánto tiempo
          hay para reponerse de una caída. Con cierres de fin de mes y
          dividendos reinvertidos, el S&amp;P 500 perdió {facts.crisisFall}{' '}
          entre noviembre de 2007 y febrero de 2009, y volvió a su máximo en
          marzo de 2012, {facts.crisisMonths} meses después de que empezó la
          caída.
          <Cite source={SOURCES.LAZYPORTFOLIO_SPY} /> Quien compró en el punto
          alto y necesitó la plata a inicios de 2009 la retiró con cerca de la
          mitad de su valor. Quien pudo esperar hasta 2012 la recuperó completa.
        </p>
        <p>
          La palabra riesgo junta dos medidas distintas. La{' '}
          <Term term={TERMS.CAPACIDAD_RIESGO}>capacidad de riesgo</Term> depende
          de la situación: el plazo, la estabilidad del ingreso, el fondo de
          emergencia y las deudas. La{' '}
          <Term term={TERMS.TOLERANCIA_RIESGO}>tolerancia al riesgo</Term>{' '}
          depende del ánimo: cuánta caída aguanta usted sin abandonar el plan.
          Cuando no coinciden, manda la más baja. Con poco plazo, el ánimo para
          aguantar no impide que una caída obligue a vender; con mucho plazo y
          poco ánimo, el peligro es vender por nervios en plena caída.
        </p>
      </Prose>
      <RiskMirror />
    </LessonSection>
  )
}
