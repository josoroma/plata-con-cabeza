import { RecoveryLab } from '@/app/en/gestion-de-riesgo/components/recovery-lab'
import {
  DRAWDOWN_COLUMNS,
  SOURCES,
  TERMS,
} from '@/app/en/gestion-de-riesgo/constants'
import { drawdownRows } from '@/app/en/gestion-de-riesgo/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const LossesSection = () => (
  <LessonSection id='perdidas' title='Losing half means doubling what is left'>
    <Prose>
      <p>
        A $10,000 account that loses 50% is left with $5,000. To get back to
        $10,000, that $5,000 has to make another $5,000, which is 100%. The gain
        needed is loss ÷ (1 − loss): 11.1% after losing 10%, 25% after losing
        20%, 100% after losing 50% and 900% after losing 90%. Up to 20% the
        difference is small; from 50% on, the gain required is much larger than
        the loss.
      </p>
    </Prose>
    <RecoveryLab />
    <Prose>
      <p>
        The same arithmetic applies to someone who buys a fund and holds it for
        years. The largest fall from a peak to the low that followed is called
        the <Term term={TERMS.CAIDA_MAXIMA}>maximum drawdown</Term>. The table
        gathers some from index funds, measured with month-end closes and
        reinvested dividends, in dollars.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparison'
      title='Real drawdowns and what it took to get out of them'
      caption={
        <>
          Month-end total return, in dollars, according to a data aggregator,
          with data as of November 30, 2026. The gain to get back is calculated
          as loss ÷ (1 − loss).
          <Cite source={SOURCES.LAZYPORTFOLIO_QQQ} />
          <Cite source={SOURCES.LAZYPORTFOLIO_SPY} />
          <Cite source={SOURCES.LAZYPORTFOLIO_BND} />
        </>
      }
    >
      <CompareTable
        caption='Index fund drawdowns from their peak, gain needed to recover them and date on which they regained the peak'
        rowHeader='Fund'
        columns={DRAWDOWN_COLUMNS}
        rows={drawdownRows()}
      />
    </FigureFrame>
    <Prose>
      <p>
        The Nasdaq-100 fund lost 81.08% between April 2000 and September 2002,
        and to get back it needed to gain 428.5%. It did so in October 2014, 175
        months after the peak.
        <Cite source={SOURCES.LAZYPORTFOLIO_QQQ} /> The BND bond fund fell less,
        17.28% between August 2020 and October 2022, and as of November 30, 2026
        it was still below its peak.
        <Cite source={SOURCES.LAZYPORTFOLIO_BND} />
      </p>
    </Prose>
  </LessonSection>
)
