import { PriceLab } from '@/app/en/bonos/components/price-lab'
import { TERMS } from '@/app/en/bonos/constants'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const PriceSection = () => (
  <LessonSection id='precio' title='When the rate goes up, the price goes down'>
    <Prose>
      <p>
        Suppose you bought a new bond at 100 with a 4% coupon and, shortly
        after, similar bonds start paying 5%. Nobody is going to give you 100
        for yours if with that money they can buy one that pays more. To sell
        it, you have to lower the price until it makes no difference to the
        buyer: the 4% coupons plus the gain from paying less than 100 for
        something that returns 100 at the end.
      </p>
      <p>
        That rate, the one earned by someone who buys today and holds the bond
        to the end, is the{' '}
        <Term term={TERMS.RENDIMIENTO_AL_VENCIMIENTO}>yield to maturity</Term>.
        Price and yield always move in opposite directions: if market rates
        rise, the bonds that already exist are worth less, and if they fall,
        they are worth more. When the coupon and the market rate match, the bond
        is worth 100: it trades at par.
      </p>
    </Prose>
    <PriceLab />
    <Prose>
      <p>
        Move the years to maturity too. With the same jump in the rate, a bond
        with one year left barely changes price, and one with 30 years left
        changes a lot: it has more coupons still tied to a rate that is no
        longer the market’s.
      </p>
    </Prose>
  </LessonSection>
)
