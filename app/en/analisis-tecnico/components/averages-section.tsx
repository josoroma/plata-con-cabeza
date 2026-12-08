import { AverageLab } from '@/app/en/analisis-tecnico/components/average-lab'
import { TERMS } from '@/app/en/analisis-tecnico/constants'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AveragesSection = () => (
  <LessonSection id='medias' title='Moving averages smooth and arrive late'>
    <Prose>
      <p>
        A 20-session simple <Term term={TERMS.MEDIA_MOVIL}>moving average</Term>{' '}
        averages the last 20 closes and repeats the calculation every day. That
        smooths out the noise from one session to the next, and it pays for that
        with lag: if the price turns, the average is slow to follow, because old
        closes keep their weight until they drop out of the average. The longer
        it is, the smoother and the slower. A 50-session average on daily
        candles reacts weeks late.
      </p>
      <p>
        The{' '}
        <Term term={TERMS.MEDIA_EXPONENCIAL}>exponential moving average</Term>{' '}
        spreads the weight differently. In a 10-session one, the last close
        weighs about 18% and each earlier close weighs a little less than the
        one after it. In the 10-session simple average, each close weighs 10%.
        That is why the exponential one reacts sooner, and is also fooled
        sooner.
      </p>
      <p>
        Two averages make a rule: buy when the fast one crosses above the slow
        one and sell when it crosses below. That{' '}
        <Term term={TERMS.CRUCE_DE_MEDIAS}>moving average crossover</Term> gets
        in when the rise has already started and gets out when the fall has
        already started. In a long trend, the middle stretch can make up for
        that delay. In a range, every swing produces a purchase near the ceiling
        and a sale near the floor: these are{' '}
        <Term term={TERMS.SENAL_FALSA}>false signals</Term>, and each one pays
        the cost of getting in and the cost of getting out.
      </p>
      <p>
        The fair comparison is against{' '}
        <Term term={TERMS.COMPRAR_Y_MANTENER}>buying and holding</Term> the same
        series, with the same cost.
      </p>
    </Prose>
    <AverageLab />
    <Prose>
      <p>
        With the starting values, the same rule ended far above buy and hold in
        the trending series and far below it in the sideways one. The two series
        were built that way on purpose. With real prices nobody knows in advance
        which of the two situations they are in: the rule is applied the same
        way, and the result depends on the market that came next.
      </p>
      <p>
        From Costa Rica, every purchase and every sale pays the commission of
        the puesto de bolsa (a licensed local brokerage firm) or the broker, and
        the spread between the buying and the selling price. If the money comes
        out of an account in colones, the conversion to dollars adds its own
        spread. Raise the cost in the lab to 0.5% and see how much the rule
        loses in the sideways series, where it crosses more often.
      </p>
    </Prose>
  </LessonSection>
)
