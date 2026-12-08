import { GrowthSimulator } from '@/app/(es)/fundamentos/components/growth-simulator'
import { WaitingLab } from '@/app/(es)/fundamentos/components/waiting-lab'
import { SOURCES, TERMS } from '@/app/(es)/fundamentos/constants'
import { compoundFacts } from '@/app/(es)/fundamentos/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CompoundSection = () => {
  const facts = compoundFacts()

  return (
    <LessonSection id='compuesto' title='El tiempo pesa más que la tasa'>
      <Prose>
        <p>
          Con <Term term={TERMS.INTERES_COMPUESTO}>interés compuesto</Term>, los
          rendimientos de un año se suman al saldo y al año siguiente también
          rinden. Al principio casi no se nota. Con los años, la parte del saldo
          que viene de rendimientos crece más rápido que la que viene de
          aportes.
        </p>
        <p>
          La Superintendencia de Pensiones hizo esa cuenta para el ROP. Para una
          persona promedio de {facts.age} años que se pensione en{' '}
          {facts.retires}, estimó que el saldo final tendría {facts.worker} de
          aportes del trabajador, {facts.employer} de aportes del patrono y{' '}
          {facts.returns} de rendimientos, con un rendimiento supuesto de{' '}
          {facts.assumedRate} al año.
          <Cite source={SOURCES.ROP_COMISION} />
        </p>
        <p>
          En el simulador, el rendimiento también es un supuesto, y lo pone
          usted. Como referencia del pasado, el ROP rindió en promedio{' '}
          {facts.ropReturn} nominal al año en los diez años que terminaron el{' '}
          {facts.ropAsOf}.
          <Cite source={SOURCES.ROP_RENDIMIENTOS} /> Ese dato no dice cuánto
          rendirán los próximos diez.
        </p>
      </Prose>
      <GrowthSimulator />
      <Prose>
        <p>
          Cada año de espera quita los años en que los primeros aportes más
          crecen. Compare el mismo aporte mensual empezando hoy y empezando más
          tarde, con la misma meta y el mismo rendimiento.
        </p>
      </Prose>
      <WaitingLab />
      <Prose>
        <p>
          Quien empieza tarde tiene dos salidas: aportar bastante más cada mes o
          buscar un rendimiento más alto. La segunda suele traer más riesgo.
        </p>
      </Prose>
    </LessonSection>
  )
}
