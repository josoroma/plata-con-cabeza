import { SheetDrill } from '@/app/en/etfs/components/sheet-drill'
import { SOURCES } from '@/app/en/etfs/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const SheetSection = () => (
  <LessonSection id='ficha' title='The fact sheet answers six questions'>
    <Prose>
      <p>
        Issuers publish a fact sheet for each fund. The essentials are in six
        lines: how much it charges (ongoing charges or TER), what it copies
        (benchmark index), where it is set up (domicile, which the first two
        letters of the ISIN also tell you), what it does with dividends (use of
        income), how well it copied its index (the fund’s return against the
        index’s) and on which exchanges and in which currencies you can buy it.
      </p>
      <p>
        When you compare the fund with its index, check which version of the
        index the fact sheet uses. MSCI publishes its indexes in a gross and a
        net version, and iShares compares IEFA and IEMG with the net one.
        <Cite source={SOURCES.ISHARES_IEFA} />
        <Cite source={SOURCES.ISHARES_IEMG} /> Against the gross version, a fund
        seems to fall further behind than it really did.
      </p>
      <p>
        The fact sheet in the practice belongs to an invented fund. Look in it
        for what each question asks.
      </p>
    </Prose>
    <SheetDrill />
  </LessonSection>
)
