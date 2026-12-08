import { LIMIT_COLUMNS, LIMIT_ROWS } from '@/app/en/simulador/constants'
import { Callout } from '@/components/lesson/callout'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const LimitsSection = () => (
  <LessonSection id='limites' title='What play money cannot teach'>
    <Prose>
      <p>
        The simulator charges commission, applies slippage and fills stops on
        the other side of a gap. There are parts of a real market it cannot
        imitate, and several of them have nothing to do with prices.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparison'
      title='What the simulator imitates and what it does not'
    >
      <CompareTable
        caption='Differences between the simulator and a real market'
        rowHeader='Aspect'
        columns={LIMIT_COLUMNS}
        rows={LIMIT_ROWS}
      />
    </FigureFrame>
    <Prose>
      <p>
        Fear is the difference this simulator has no way to imitate. With your
        own money, a losing streak weighs on decisions that come easily here:
        closing a gain too early, skipping the next entry, moving the stop. With
        nothing at stake, following the rule costs less.
      </p>
      <p>
        Waiting does not get practised either. On a daily chart, the 120 candles
        of a session are about 24 weeks of market, and holding off while the
        rule is not met is also part of the method.
      </p>
      <p>
        That is why a balance of $12,000 in play money after fifty trades says
        one thing only: that you followed a procedure with these data. It does
        not say how much you would win or lose with real money, or whether the
        rule works outside these five drawn markets.
      </p>
    </Prose>
    <Callout tone='tico' title='An account in dollars, a life in colones'>
      <p>
        The simulator keeps everything in dollars and never changes currency.
        Someone who earns in colones (Costa Rica’s currency) and buys or sells
        in dollars carries two things that do not show up here: the difference
        between the buying and the selling exchange rate each time they move
        from one currency to the other, and the movement of the exchange rate,
        which raises or lowers the result measured in colones even when the
        dollar balance does not move.
      </p>
    </Callout>
  </LessonSection>
)
