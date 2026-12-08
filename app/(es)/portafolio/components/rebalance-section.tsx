import { RebalanceLab } from '@/app/(es)/portafolio/components/rebalance-lab'
import { SOURCES, TERMS } from '@/app/(es)/portafolio/constants'
import { rebalanceFacts } from '@/app/(es)/portafolio/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RebalanceSection = () => {
  const facts = rebalanceFacts()

  return (
    <LessonSection
      id='rebalanceo'
      title='Rebalancear devuelve el riesgo a su lugar'
    >
      <Prose>
        <p>
          Un reparto no se queda quieto. Si las acciones suben más que los
          bonos, cada año pesan más dentro del portafolio, y con ellas sube el
          riesgo. <Term term={TERMS.REBALANCEO}>Rebalancear</Term> es volver al
          reparto escogido: vender parte de lo que subió o dirigir los aportes
          nuevos hacia lo que quedó atrás.
        </p>
      </Prose>
      <RebalanceLab />
      <Prose>
        <p>
          Con {facts.shares} en el S&amp;P 500 y {facts.bonds} en bonos desde{' '}
          {facts.first}, la mezcla que nadie tocó cerró {facts.lastYear} con{' '}
          {facts.firstWeight} en acciones. Los {facts.amount} llegaron a{' '}
          {facts.firstUntouched} sin tocar y a {facts.firstRebalanced}{' '}
          rebalanceando cada enero, pero el peor año fue de{' '}
          {facts.firstUntouchedWorst} sin tocar y de{' '}
          {facts.firstRebalancedWorst} rebalanceando.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.NOVEL_INVESTOR} />
        </p>
        <p>
          La mezcla se desvía hacia lo que más sube, en cualquier dirección.
          Empezando en {facts.later}, las caídas de 2000 a 2002 y de 2008
          dejaron la mezcla sin tocar con {facts.laterLowWeight} en acciones al
          cierre de {facts.laterLowYear}; rebalancear obligaba a comprar
          acciones en ese momento. Al cierre de {facts.lastYear} las dos
          versiones terminaron casi iguales: {facts.laterUntouched} sin tocar y{' '}
          {facts.laterRebalanced} rebalanceando. Esta vez el peor año de la
          mezcla sin tocar fue el más suave, {facts.laterUntouchedWorst}, frente
          a {facts.laterRebalancedWorst} rebalanceando.
        </p>
        <p>
          En los dos casos, rebalancear mantuvo el reparto escogido al inicio;
          el saldo final dependió de qué subió más en cada período. Quien
          rebalancea puede hacerlo por calendario, por ejemplo cada enero, o
          cuando una clase de activo se aleja de su meta más de unos puntos.
          Vender puede tener costos e impuestos; dirigir los aportes nuevos
          hacia lo que quedó atrás corrige el reparto sin vender.
        </p>
      </Prose>
    </LessonSection>
  )
}
