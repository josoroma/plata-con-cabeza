import { HorizonLab } from '@/app/en/fundamentos/components/horizon-lab'
import { TERMS } from '@/app/en/fundamentos/constants'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const HorizonSection = () => (
  <LessonSection id='plazo' title='The time horizon decides how much risk fits'>
    <Prose>
      <p>
        The <Term term={TERMS.HORIZONTE}>time horizon</Term> is the time left
        until you use the money. With money you will need next year, a fall like
        the one in 2008 leaves no time to recover. With money for twenty years
        from now the falls still come, but there are years for them to pass.
      </p>
      <p>
        Pick an asset and compare the worst and the best result of all the runs
        of 1, 5, 10 and 20 consecutive years that fit in the data.
      </p>
    </Prose>
    <HorizonLab />
    <Prose>
      <p>
        For all four assets, a longer holding period improved the worst result
        and narrowed the gap with the best. That does not make a long-term
        investment safe: there are few periods, they overlap, and the next one
        may turn out worse. It does explain why short-term money and long-term
        money are usually kept in different places.
      </p>
    </Prose>
  </LessonSection>
)
