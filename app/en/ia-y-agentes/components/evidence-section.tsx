import Link from 'next/link'

import { EdgeCostLab } from '@/app/en/ia-y-agentes/components/edge-cost-lab'
import {
  SHARPE_BY_PERIOD,
  SHARPE_CHART_LABEL,
  SHARPE_SERIES,
  SOURCES,
  TERMS,
} from '@/app/en/ia-y-agentes/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const EvidenceSection = () => (
  <LessonSection
    id='evidencia'
    title='Real signals, but weak and costly to trade'
  >
    <Prose>
      <p>
        Artificial intelligence reached the markets by two paths.{' '}
        <Term term={TERMS.APRENDIZAJE_AUTOMATICO}>Machine learning</Term> looks
        for patterns in numbers: prices, company sizes, past returns.{' '}
        <Term term={TERMS.MODELO_DE_LENGUAJE}>Language models</Term> (LLMs),
        like the ones behind ChatGPT or Claude, read text: news, reports and
        transcripts. Both paths turned up real signals, but small ones.
      </p>
      <p>
        The best-known large study on the first path is by Gu, Kelly and Xiu,
        published in 2020. Using almost 30,000 US stocks between 1957 and 2016,
        they tested neural networks and decision trees, and measured them{' '}
        <Term term={TERMS.FUERA_DE_MUESTRA}>out of sample</Term> from 1987 to
        2016. The best network explained 0.40% of the monthly variation in each
        stock’s return. An edge that small only carried weight in portfolios of
        thousands of stocks, some bought and others sold short, with{' '}
        <Term term={TERMS.ROTACION}>turnover</Term> of 110% to 130% a month and
        returns measured before costs.
        <Cite source={SOURCES.GKX_2020} /> With ten stocks in an account, that
        average cannot be built, and what is left is mostly noise.
      </p>
      <p>
        In 2023 Kelly, Malamud and Zhou argued that models with more parameters
        than observations predict returns better than simple models.
        <Cite source={SOURCES.KELLY_MALAMUD_ZHOU} /> Nagel replied in August
        2025, in a working paper not yet peer reviewed, that with so little
        training data such a model ends up averaging recent returns: it builds a{' '}
        <Link href='/en/tendencia-y-momentum'>momentum</Link> strategy with its
        exposure adjusted for volatility, which worked in those years. On
        simulated data in which returns tend to reverse, the method still builds
        a momentum strategy, and it does badly.
        <Cite source={SOURCES.NAGEL_2025} /> A complex model can win a test just
        by rediscovering a known strategy.
      </p>
      <p>
        On the text side, Lopez-Lira and Tang put together a careful test. They
        gave GPT-4 headlines on 4,123 US stocks, from October 2021 to May 2024:
        159,137 observations, all after the model’s{' '}
        <Term term={TERMS.FECHA_DE_CORTE}>knowledge cutoff</Term>. A strategy
        that each day bought the stocks with good news and sold short those with
        bad news earned an average of 34{' '}
        <Term term={TERMS.PUNTO_BASICO}>basis points</Term> (bp) a day before
        costs.
        <Cite source={SOURCES.LOPEZ_LIRA_TANG} />
      </p>
      <p>
        The strategy turned over about 190% of the portfolio every day, so it
        paid the cost of a round trip almost twice a day. At 5 bp per round
        trip, the cumulative return was still above 300%; at 10 bp, above 100%;
        at 20 bp, it lost money. The authors write that only very low-cost
        participants, such as market makers, could exploit it.
        <Cite source={SOURCES.LOPEZ_LIRA_TANG} />
      </p>
    </Prose>
    <EdgeCostLab />
    <Prose>
      <p>
        The edge also shrank over the years. The strategy’s{' '}
        <Term term={TERMS.RAZON_DE_SHARPE}>Sharpe ratio</Term>, which measures
        how much it returned per unit of swings, fell from 6.54 in the last
        quarter of 2021 to 1.22 between January and May 2024. The authors read
        this as a sign that the use of these models is making prices more
        efficient.
        <Cite source={SOURCES.LOPEZ_LIRA_TANG} />
      </p>
    </Prose>
    <FigureFrame
      title='The edge from reading headlines shrank every year'
      caption={
        <>
          Annualised Sharpe ratio of the long-short strategy with GPT-4
          headlines, by period, according to Lopez-Lira and Tang. The last
          stretch covers only five months.
          <Cite source={SOURCES.LOPEZ_LIRA_TANG} />
        </>
      }
    >
      <BarsChart
        label={SHARPE_CHART_LABEL}
        data={SHARPE_BY_PERIOD}
        series={SHARPE_SERIES}
        xKey='periodo'
        yFormat='decimal'
      />
    </FigureFrame>
    <Prose>
      <p>
        The lesson{' '}
        <Link href='/en/backtesting'>
          Testing a strategy without fooling yourself
        </Link>{' '}
        explains how to charge costs to a test. With an edge of a few basis
        points a day, the result depends on how much the person using it pays to
        trade.
      </p>
    </Prose>
  </LessonSection>
)
