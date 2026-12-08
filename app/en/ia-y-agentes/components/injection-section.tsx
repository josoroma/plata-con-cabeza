import { ATTACK_RATES } from '@/app/(es)/ia-y-agentes/constants'
import { InjectionDemo } from '@/app/en/ia-y-agentes/components/injection-demo'
import {
  ATTACK_CHART_LABEL,
  ATTACK_SERIES,
  SOURCES,
  TERMS,
} from '@/app/en/ia-y-agentes/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const InjectionSection = () => (
  <LessonSection id='inyeccion' title='A headline can give orders too'>
    <Prose>
      <p>
        An agent that reads news also reads whatever someone hid in it.{' '}
        <Term term={TERMS.INYECCION}>Prompt injection</Term> slips orders for
        the model into the content it processes: a page, an email, a comment or
        a headline. Claude Code’s documentation defines it as an attacker’s
        attempt to change or manipulate an AI assistant’s instructions by
        inserting malicious text.
        <Cite source={SOURCES.CC_SECURITY} />
        <Cite source={SOURCES.ANTHROPIC_INJECTION} />
      </p>
      <p>
        Simon Willison calls the combination of three things in a single agent
        the <Term term={TERMS.TRIADA_LETAL}>lethal trifecta</Term>: access to
        private data, exposure to untrusted content and the ability to
        communicate externally. With all three together, a hidden instruction
        can send the data to an attacker. In his view, nobody yet knows how to
        prevent that in every case, and the only safe course is not to combine
        them.
        <Cite source={SOURCES.WILLISON_TRIFECTA} /> In trading, the third piece
        includes the order tool: a hidden instruction could sell, as well as
        leak data.
      </p>
      <p>
        In November 2025 Anthropic measured how often an adaptive attacker, with
        100 attempts per environment, got an agent that browses the web to
        follow hidden instructions. With the model alone, attacks succeeded
        between 8.0% and 13.8% of the time, depending on the model; with its
        improved safeguards, between 1.4% and 2.4%. The company writes that the
        problem is far from solved and that even about 1% is a considerable
        risk.
        <Cite source={SOURCES.ANTHROPIC_INJECTION} />
      </p>
    </Prose>
    <FigureFrame
      title='Attacks went down, but not to zero'
      caption={
        <>
          Rate of successful attacks in web browsing tasks, with an adaptive
          attacker making 100 attempts per environment. Anthropic’s measurement,
          published on November 24, 2025, with the models of that date.
          <Cite source={SOURCES.ANTHROPIC_INJECTION} />
        </>
      }
    >
      <SeriesLegend series={ATTACK_SERIES} />
      <BarsChart
        label={ATTACK_CHART_LABEL}
        data={ATTACK_RATES}
        series={ATTACK_SERIES}
        xKey='modelo'
        yFormat='percent'
      />
    </FigureFrame>
    <Prose>
      <p>
        The documentation for Anthropic’s browser tool warns that Claude
        sometimes follows instructions on a page that contradict the user’s, and
        asks that a person confirm actions with consequences, such as purchases
        or changes to an account.
        <Cite source={SOURCES.BROWSER_USE} /> Read-only data servers also bring
        in third-party text: the README of one of the servers in the table above
        includes instructions addressed to agents, telling them to always use
        that service.
        <Cite source={SOURCES.ALPHA_VANTAGE_MCP} />
      </p>
      <p>
        Since the model’s defence does not reach zero, the safest design splits
        up the trifecta. A reader agent receives the news, has no access to the
        account and no order tools, and writes a summary. You read it and
        decide. If you want an agent to place the order, that second agent
        receives only what you wrote, never reads outside text, and every order
        waits for your approval. The Interactive Brokers connector in the Claude
        directory follows the same idea: the model drafts the order and the
        client reviews and approves it inside their account.
        <Cite source={SOURCES.IBKR_CONNECTOR} />
      </p>
    </Prose>
    <InjectionDemo />
    <Callout title='The approver gets tired too'>
      <p>
        A brake that asks for approval works if you read what you approve. If
        the agent asks for permission dozens of times a day, the temptation is
        to approve everything without looking. With fewer tools and fewer orders
        to review, each approval gets more attention.
      </p>
    </Callout>
  </LessonSection>
)
