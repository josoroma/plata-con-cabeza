import { GrowthSimulator } from '@/app/en/fundamentos/components/growth-simulator'
import { WaitingLab } from '@/app/en/fundamentos/components/waiting-lab'
import { SOURCES, TERMS } from '@/app/en/fundamentos/constants'
import { compoundFacts } from '@/app/en/fundamentos/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CompoundSection = () => {
  const facts = compoundFacts()

  return (
    <LessonSection id='compuesto' title='Time matters more than the rate'>
      <Prose>
        <p>
          With <Term term={TERMS.INTERES_COMPUESTO}>compound interest</Term>,
          one year’s returns are added to the balance and earn returns of their
          own the following year. At first it is barely noticeable. Over the
          years, the part of the balance that comes from returns grows faster
          than the part that comes from contributions.
        </p>
        <p>
          The Superintendencia de Pensiones (SUPEN, the pension regulator) did
          that calculation for the ROP. For an average person aged {facts.age}{' '}
          who retires in {facts.retires}, it estimated that the final balance
          would be {facts.worker} worker contributions, {facts.employer}{' '}
          employer contributions and {facts.returns} returns, with an assumed
          return of {facts.assumedRate} a year.
          <Cite source={SOURCES.ROP_COMISION} />
        </p>
        <p>
          In the simulator the return is also an assumption, and you set it. As
          a reference from the past, the ROP returned an average of{' '}
          {facts.ropReturn} a year in nominal terms over the ten years that
          ended on {facts.ropAsOf}.
          <Cite source={SOURCES.ROP_RENDIMIENTOS} /> That figure does not say
          how much the next ten years will return.
        </p>
      </Prose>
      <GrowthSimulator />
      <Prose>
        <p>
          Each year of waiting takes away the years in which the first
          contributions grow the most. Compare the same monthly contribution
          starting today and starting later, with the same goal and the same
          return.
        </p>
      </Prose>
      <WaitingLab />
      <Prose>
        <p>
          Whoever starts late has two ways out: contribute a good deal more each
          month or look for a higher return. The second usually brings more
          risk.
        </p>
      </Prose>
    </LessonSection>
  )
}
