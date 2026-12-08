import Link from 'next/link'

import { CapWeightLab } from '@/app/en/mercados-e-indices/components/cap-weight-lab'
import { SOURCES, TERMS } from '@/app/en/mercados-e-indices/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const IndexSection = () => (
  <LessonSection id='indices' title='An index is a list with weights'>
    <Prose>
      <p>
        To know how “the market” did on a given day, thousands of prices have to
        be summed up in one number. A{' '}
        <Term term={TERMS.INDICE}>stock index</Term> does it with two decisions:
        which companies get in and how much each one weighs. The index is a
        calculation that a provider publishes, and nobody can buy it directly.
        What you buy is a fund that copies it, like the ones explained in the
        lesson on <Link href='/en/etfs'>ETFs</Link>.
      </p>
      <p>
        The S&amp;P 500, the Nasdaq-100 and the world indexes from MSCI and FTSE
        weight companies by their market capitalisation: one worth ten times as
        much weighs ten times as much. This is called{' '}
        <Term term={TERMS.PONDERACION}>market-cap weighting</Term>. The
        calculation usually counts only the{' '}
        <Term term={TERMS.FLOTANTE}>free float</Term>, the shares that circulate
        among the public, leaving out those kept by the founders or a
        government. The S&amp;P 500 and the Nasdaq-100 do it that way.
        <Cite source={SOURCES.SPDJI_MEGACAP_2026} />
        <Cite source={SOURCES.NASDAQ100_PRICE} />
      </p>
      <p>
        That method has a practical consequence. When a stock rises, its market
        value grows and its weight in the index rises with it, without anyone
        having to buy or sell. The index ends up moving mostly with its largest
        companies.
      </p>
      <p>
        The lab has six made-up companies, each with the return it had in one
        year. Change the size of any of them and notice how much of the result
        depends on the first two.
      </p>
    </Prose>
    <CapWeightLab />
    <Prose>
      <p>
        With the starting values, the index rose much more than the average of
        its companies, even though two of the six fell during the year. If you
        take Transportes Guaria to the maximum and Volcán Chips to the minimum,
        the index ends up negative even though four companies rose. A
        cap-weighted index tells what happened to the money invested, which sits
        mostly in the large companies. What happened to the typical company is
        another question.
      </p>
      <p>
        Copying an index like this costs a fund little, because the weights
        adjust on their own with prices. In exchange, when a few companies rise
        much more than the rest, whoever holds the index ends up with a good
        part of their money in those few.
      </p>
    </Prose>
  </LessonSection>
)
