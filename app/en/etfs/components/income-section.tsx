import {
  INCOME_COLUMNS,
  INCOME_ROWS,
  SOURCES,
  TERMS,
} from '@/app/en/etfs/constants'
import { factsDate, incomeFacts } from '@/app/en/etfs/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const IncomeSection = () => {
  const facts = incomeFacts()
  const asOf = factsDate()

  return (
    <LessonSection id='reparto' title='What the fund does with dividends'>
      <Prose>
        <p>
          Many companies pay dividends, and bonds pay interest. The fund
          receives them and has two paths. An{' '}
          <Term term={TERMS.ACUMULACION}>accumulating class</Term> (Acc)
          reinvests them inside the fund, and the value of each share grows with
          them. A <Term term={TERMS.DISTRIBUCION}>distributing class</Term>{' '}
          (Dist) pays them out in cash, usually every quarter, and the value of
          the share drops by what was paid.
        </p>
        <p>
          The two classes can belong to the same fund, with the same portfolio
          and the same fee. Vanguard’s Irish S&amp;P 500 fund has VUAA, which
          accumulates, and VUSA, which pays out every quarter. As of {asOf},
          both charged {facts.vanguardFee} a year.
          <Cite source={SOURCES.JUSTETF_VUAA} />
          <Cite source={SOURCES.JUSTETF_VUSA} />
        </p>
        <p>
          ETFs domiciled in the United States generally have no accumulating
          class. According to State Street, that country’s rules require a fund
          to pay out at least {facts.payoutFloor} of its taxable income.
          <Cite source={SOURCES.SSGA_UCITS} />
        </p>
        <p>
          Accumulating does not avoid the taxes of the companies’ home country.
          The withholding on dividends happens before they reach the fund and is
          the same in both classes.
          <Cite source={SOURCES.SSGA_UCITS} /> What changes is who reinvests and
          what it costs: in the accumulating class the fund does it, with no
          broker commissions; in the distributing class it is up to you, if you
          want to reinvest.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='Two classes of the same fund'
        caption={
          <>
            General differences between the classes of the same UCITS fund. US
            ETFs generally only distribute.
            <Cite source={SOURCES.SSGA_UCITS} />
          </>
        }
      >
        <CompareTable
          caption='Comparison of an accumulating class and a distributing class of the same fund'
          rowHeader='Feature'
          columns={INCOME_COLUMNS}
          rows={INCOME_ROWS}
        />
      </FigureFrame>
      <Callout
        tone='idea'
        title='One class gives income; the other saves paperwork'
      >
        <p>
          The distributing class deposits cash without you selling anything,
          which helps if you are going to spend that money. The accumulating
          class reinvests with no commissions or orders on your part, and to
          take money out you have to sell shares. Both have the same portfolio;
          what can change is the tax, depending on the fund’s domicile and the
          law of the country where you live.
        </p>
      </Callout>
    </LessonSection>
  )
}
