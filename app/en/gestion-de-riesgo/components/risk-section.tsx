import Link from 'next/link'

import { PositionSizer } from '@/app/en/gestion-de-riesgo/components/position-sizer'
import { TERMS } from '@/app/en/gestion-de-riesgo/constants'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RiskSection = () => (
  <LessonSection id='riesgo' title='Risk is set before you enter'>
    <Prose>
      <p>
        Every trade has a price at which the idea is proven wrong. If the price
        gets there, you sell and accept the loss. The distance between the entry
        and that price, multiplied by the units you bought, is the money you are
        risking. That amount is decided before you buy, while there is still no
        open position rushing the decision.
      </p>
      <p>
        One way to set that amount is a fixed{' '}
        <Term term={TERMS.RIESGO_POR_OPERACION}>risk per trade</Term>: a small
        share of the account that you accept losing each time. A convention
        often repeated among traders is 1%, and its logic is arithmetic: at 1%
        per trade, ten losses in a row take 9.6% of the account; at 5%, they
        take 40.1%. What percentage to use depends on each person’s account and
        method.
      </p>
      <p>
        With the risk set,{' '}
        <Term term={TERMS.TAMANO_DE_POSICION}>position sizing</Term> comes down
        to a division: units = money at risk ÷ distance to the stop. In a
        ₡2,500,000 account with 1% risk, the trade can lose ₡25,000. If the
        entry is at ₡25,000 and the stop at ₡23,750, each unit risks ₡1,250 and
        there is room for 20 units. The position is worth ₡500,000, a fifth of
        the account, and what is at stake is ₡25,000.
      </p>
    </Prose>
    <PositionSizer />
    <Prose>
      <p>
        The order matters: first the stop, then the size. A distant stop leaves
        fewer units and a close one leaves more, until the position is worth
        more than the account and can only be opened with borrowed money. Moving
        the stop closer so that more units fit changes the place where the idea
        counts as wrong, and that makes it a different trade.
      </p>
      <p>
        The same division works for something you plan to hold without a stop,
        such as a fund or a cryptocurrency. There the distance is the fall you
        consider possible. If you accept losing ₡200,000 out of savings of
        ₡5,000,000 and assume the asset can fall by half, the arithmetic gives a
        position of ₡400,000: with it, a 50% fall costs what you accepted. The{' '}
        <Link href='/en/bitcoin-y-cripto'>Bitcoin and crypto</Link> lesson goes
        over Bitcoin’s largest falls.
      </p>
    </Prose>
  </LessonSection>
)
