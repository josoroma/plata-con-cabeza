import Link from 'next/link'

import { CostTable } from '@/app/(es)/portafolio/components/cost-table'
import { PolicyTable } from '@/app/(es)/portafolio/components/policy-table'
import { SOURCES, TERMS } from '@/app/(es)/portafolio/constants'
import { behaviourFacts } from '@/app/(es)/portafolio/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const BehaviourSection = () => {
  const facts = behaviourFacts()

  return (
    <LessonSection
      id='conducta'
      title='Un plan escrito frena los errores caros'
    >
      <Prose>
        <p>
          El rendimiento de un fondo y lo que ganan quienes invierten en él no
          coinciden, y la diferencia se llama{' '}
          <Term term={TERMS.BRECHA_COMPORTAMIENTO}>
            brecha de comportamiento
          </Term>
          . Morningstar la midió en unos {facts.funds} fondos y ETF de Estados
          Unidos durante los diez años al 31 de diciembre de 2025: el dólar
          promedio invertido ganó {facts.investorReturn} al año, frente a{' '}
          {facts.fundReturn} de los fondos, una brecha de {facts.gapPoints}{' '}
          puntos. En los fondos menos volátiles rondó {facts.calmGapPoints}{' '}
          puntos y en los más volátiles pasó de {facts.wildGapPoints}.
          <Cite source={SOURCES.MORNINGSTAR_GAP} /> Morningstar aclara que una
          parte de la brecha refleja cuándo tenía la gente plata para invertir,
          además de los errores.
        </p>
        <p>
          Vender en una caída tiene un costo difícil de ver. Según J.P. Morgan,
          en los veinte años previos a abril de 2025, {facts.bestDaysNearWorst}{' '}
          de los {facts.bestDays} mejores días del mercado llegaron a{' '}
          {facts.nearDays} días o menos de alguno de los {facts.bestDays}{' '}
          peores.
          <Cite source={SOURCES.JPMORGAN_DIAS_2025} /> Quien sale después de un
          día malo corre el riesgo de no estar en los días buenos, que en ese
          período llegaron cerca.
        </p>
        <p>
          Los costos funcionan como un rendimiento negativo que se cobra todos
          los años, suba o baje el mercado, y también sobre lo que ya creció.
        </p>
      </Prose>
      <CostTable />
      <Prose>
        <p>
          Con los impuestos pasa algo parecido: lo que se paga cada año deja de
          crecer. Las reglas para quien invierte desde Costa Rica están en la
          lección <Link href='/costa-rica'>Invertir desde Costa Rica</Link>.
        </p>
        <p>
          Una <Term term={TERMS.POLITICA_INVERSION}>política de inversión</Term>{' '}
          es un documento corto que usted escribe antes de que el mercado lo
          ponga a prueba: meta, plazo, reparto, aportes, rebalanceo y qué hacer
          en una caída. Cuando la caída llega, la decisión ya está tomada y solo
          queda releerla.
        </p>
      </Prose>
      <PolicyTable />
      <Callout tone='cuidado' title='Vender en pánico fija la pérdida'>
        Mientras usted no venda, una caída es un saldo más bajo en el estado de
        cuenta. Si vende, la pérdida queda fija y su plata ya no está para la
        recuperación, si llega. Después de la caída de 2007 a 2009, el S&amp;P
        500 con dividendos tardó {facts.crisisMonths} meses en volver a su
        máximo.
        <Cite source={SOURCES.LAZYPORTFOLIO_SPY} /> Quien vendió cerca del fondo
        y no volvió a comprar se quedó con la pérdida completa.
      </Callout>
    </LessonSection>
  )
}
