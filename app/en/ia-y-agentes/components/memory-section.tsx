import Link from 'next/link'

import { CutoffDrill } from '@/app/en/ia-y-agentes/components/cutoff-drill'
import { SOURCES, TERMS } from '@/app/en/ia-y-agentes/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const MemorySection = () => (
  <LessonSection
    id='memoria'
    title='A model that has already read the future cannot test it'
  >
    <Prose>
      <p>
        A language model learns from texts written up to its knowledge cutoff,
        and many of those texts talk about prices, economic data and company
        results. If a <Term term={TERMS.BACKTEST}>backtest</Term> asks a model
        trained on texts from 2023 to trade on headlines from 2021, the model
        may have read what happened after each headline. It is like sitting an
        exam with the answers printed in the textbook: the{' '}
        <Term term={TERMS.ANTICIPACION}>look-ahead bias</Term> sits inside the
        model, where nobody can see it.
      </p>
      <p>
        Lopez-Lira, Tang and Zhu measured that memory in GPT-4o, whose knowledge
        cutoff is October 2023. The model remembered some exact S&amp;P 500
        levels, unemployment rates to one decimal place and quarterly GDP
        growth. They asked it to ignore everything after 2010 and forecast the
        direction of quarterly GDP growth: it was right 97.6% of the time before
        that date and 98.0% after it, against about 40% with data from after its
        real cutoff. With earnings call transcripts stripped of names, figures
        and dates, it recognised the company in every Apple, Meta and Microsoft
        call, and got the exact quarter and year right in 93.2% of the Apple
        calls.
        <Cite source={SOURCES.LOPEZ_LIRA_TANG_ZHU} />
      </p>
      <p>
        Agents that trade with these models inherit the problem. In the Profit
        Mirage study, Li and co-authors ran five published agent systems, all
        with GPT-4o, over two stretches in which the market rose by a similar
        amount. The first, from the second to the third quarter of 2021, falls
        within what the model read, and the market rose 13.79%. The second, from
        the third to the fourth quarter of 2024, falls outside it, and the
        market rose 13.35%. In the stretch after the cutoff, the agents’ Sharpe
        ratio fell by between 51.48% and 62.23%, and their total return by
        between 50.18% and 71.85%.
        <Cite source={SOURCES.PROFIT_MIRAGE} />
      </p>
      <p>
        A striking result can also fall apart because of its data. In 2024 Kim,
        Muhn and Nikolaev published that GPT-4 predicted the direction of
        earnings better than analysts, working from financial statements with
        the names removed. On February 20, 2025, the same authors withdrew the
        paper because one of them found inconsistencies in the data and the
        analyses.
        <Cite source={SOURCES.KIM_MUHN_NIKOLAEV} /> Its figures still circulate;
        this course does not use them.
      </p>
      <p>A test with a language model is judged with four questions:</p>
      <ul>
        <li>Which model version was used, and what is its knowledge cutoff?</li>
        <li>Does the whole test period start after that date?</li>
        <li>
          Was the same version used from start to finish? Repeating an old test
          with a new model contaminates it again.
        </li>
        <li>Does it charge commissions, spread and slippage?</li>
      </ul>
      <p>
        As of December 7, 2026, Anthropic’s four current models (Fable 5.2, Opus
        5.5, Sonnet 5.5 and Haiku 5.5) have a knowledge cutoff of June 2026, so
        a test with them on 2024 or 2025 falls within what they could have read.
        <Cite source={SOURCES.MODELS_OVERVIEW} /> The only test no model could
        have read is one that runs forward, for example in a paper account.
      </p>
    </Prose>
    <CutoffDrill />
    <Prose>
      <p>
        The lesson{' '}
        <Link href='/en/backtesting'>
          Testing a strategy without fooling yourself
        </Link>{' '}
        covers the other biases of a test, such as trying hundreds of variants
        until one wins by luck. The model’s memory adds one more to that list.
      </p>
    </Prose>
  </LessonSection>
)
