import Link from 'next/link'

import { LevelLab } from '@/app/en/analisis-tecnico/components/level-lab'
import { SOURCES, TERMS } from '@/app/en/analisis-tecnico/constants'
import { breakoutCaption, breakoutScene } from '@/app/en/analisis-tecnico/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const LevelsSection = () => (
  <LessonSection id='niveles' title='Levels: where the price already stopped'>
    <Prose>
      <p>
        The <Link href='/en/velas'>candlestick charts</Link> lesson defined
        support and resistance: prices where a fall or a rise had already
        stopped before. In practice, a level takes up a narrow band around a
        price, because turns never land on exactly the same point.
      </p>
      <p>
        What separates a useful level from any line drawn on a chart can be
        counted: how many times the price turned in that zone and how many times
        it crossed it on a close. Move the line in the lab. At 104 there is a
        complete case, at 98 one that is half formed and at 101 a line the price
        crosses without stopping.
      </p>
    </Prose>
    <LevelLab />
    <Prose>
      <p>
        The line at 104 also shows a{' '}
        <Term term={TERMS.CAMBIO_DE_PAPEL}>role reversal</Term>: it stopped
        three rises, the price got past it and, when the price came back, the
        line held it up. One possible explanation lies in pending orders.
        Whoever sold near 104 and watched the rise carry on may want to buy back
        if the price returns there, and whoever stayed out is waiting for that
        same chance.
      </p>
      <p>
        There is evidence that orders pile up at certain prices. Osler reviewed
        the customer orders of a large bank in the currency market: take-profit
        orders clustered at round numbers, and stop-loss orders just past them.
        That would help explain why the price often stalls at those levels and
        speeds up when it gets through them, although the author does not claim
        to have proven that this is the cause.
        <Cite source={SOURCES.OSLER_2003} />
      </p>
      <p>
        In another study, Osler compared the levels that six firms published for
        their clients with minute-by-minute currency quotes from 1996 to 1998.
        Those levels marked pauses in the price more often than levels chosen at
        random, although the firms barely agreed with one another. The study
        measured where the price stopped. It did not measure whether trading on
        those levels made money.
        <Cite source={SOURCES.OSLER_2000} />
      </p>
      <p>
        A <Term term={TERMS.RUPTURA}>breakout</Term> is a close on the other
        side of the level. <Term term={TERMS.VOLUMEN}>Volume</Term> helps judge
        it: a breakout with much more trading than usual shows that there were
        buyers willing to pay that price, and one with little trading leaves the
        question open. Both charts start from a similar range.
      </p>
    </Prose>
    <div className='grid gap-6 2xl:grid-cols-2'>
      <CandleFigure
        title='Breakout on volume: the resistance becomes support'
        scenario={breakoutScene('confirmada')}
        label='Candlestick chart with a volume panel: the price breaks a resistance with a long candle on heavy volume, comes back to the same line days later on low volume, bounces and keeps rising.'
        height={240}
        caption={breakoutCaption('confirmada')}
      />
      <CandleFigure
        title='Breakout without volume: two candles later, the price is back below'
        scenario={breakoutScene('fallida')}
        label='Candlestick chart with a volume panel: the price closes just above a resistance on low volume, and two candles later it closes below it on heavy volume. Then it keeps falling.'
        height={240}
        caption={breakoutCaption('fallida')}
      />
    </div>
    <Prose>
      <p>
        Volume does not decide on its own either: some breakouts on heavy volume
        fail, and some quiet ones carry on. In some markets the figure is also
        incomplete. In currencies there is no central exchange, so each platform
        shows only the trading that goes through it. In crypto, volume is spread
        across many exchanges.
      </p>
    </Prose>
  </LessonSection>
)
