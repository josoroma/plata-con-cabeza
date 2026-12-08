import { KellyLab } from '@/app/en/gestion-de-riesgo/components/kelly-lab'
import { SOURCES, TERMS } from '@/app/en/gestion-de-riesgo/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const KellySection = () => (
  <LessonSection id='kelly' title='Kelly sets the ceiling on what you can risk'>
    <Prose>
      <p>
        Between risking too little and risking too much there is a size that
        makes the account grow as fast as possible in the long run. The{' '}
        <Term term={TERMS.KELLY}>Kelly criterion</Term> calculates it for a
        method with an edge: f = p − (1 − p) ÷ b, where p is the win rate and b
        the ratio of the average win to the average loss. With a 55% win rate
        and wins the same size as the losses, Kelly gives 10% of the account per
        trade.
      </p>
      <p>
        Risking more than Kelly raises the risk and also reduces growth, and
        near twice Kelly the long-run growth falls to zero. Risking less trades
        some growth for safety. In a blackjack example with a 2% edge, full
        Kelly had a 67% probability of doubling the account before losing half
        of it; half Kelly had 89% and kept 75% of the growth.
        <Cite source={SOURCES.MACLEAN_2010} />
      </p>
    </Prose>
    <KellyLab />
    <Prose>
      <p>
        The formula assumes that p and b are known exactly. In trading they are
        estimated from a sample of past trades, and a small difference changes
        the answer a lot: if the 55% method actually won 50% of the time, Kelly
        would give zero, and risking 10% per trade would make the account
        shrink. MacLean, Thorp and Ziemba show that an error in estimating the
        average return weighs much more than an error in estimating the
        variability, and for that reason they recommend risking less than Kelly.
        <Cite source={SOURCES.MACLEAN_2010} />
      </p>
      <p>
        Drawdowns count too. With an approximation that Geboers and Depaire
        attribute to Thorp, someone who risks full Kelly has about a 50%
        probability of seeing the account fall to half at some point, and
        someone who risks half Kelly, 12.5%. In their simulations, risking the
        10% that Kelly gave produced drawdowns of more than 50% in 989 of 1,000
        paths; risking 2%, in 2 of 1,000.
        <Cite source={SOURCES.GEBOERS_DEPAIRE_2023} />
      </p>
      <p>
        That is why Kelly works as a ceiling. In the 55% example, the convention
        of 1% per trade is a tenth of Kelly and a fifth of half Kelly, and it
        leaves room for the real edge to turn out smaller than the estimate.
      </p>
    </Prose>
  </LessonSection>
)
