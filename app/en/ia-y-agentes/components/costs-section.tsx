import Link from 'next/link'

import { TokenCostLab } from '@/app/en/ia-y-agentes/components/token-cost-lab'
import { PRICE_COLUMNS, SOURCES, TERMS } from '@/app/en/ia-y-agentes/constants'
import { costFacts, priceRows } from '@/app/en/ia-y-agentes/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CostsSection = () => {
  const facts = costFacts()

  return (
    <LessonSection
      id='costos-y-reglas'
      title='An agent costs money, and with AI the rules still apply'
    >
      <Prose>
        <p>
          The Claude API charges per <Term term={TERMS.TOKEN}>token</Term>, the
          piece of text a model reads and writes with, with one price for input
          and another, higher one for output. The{' '}
          <Term term={TERMS.CACHE}>prompt cache</Term> makes the part that
          repeats in every call cheaper: writing it for one hour costs twice the
          input price and reading it costs a fraction.
          <Cite source={SOURCES.API_PRICING} /> The subscription plans that
          include Claude Code charge a flat fee with usage limits: as of
          December 7, 2026, Pro cost {facts.pro} a month, or {facts.proAnnual} a
          month paid annually; Max, {facts.max}, and Ultra, {facts.ultra},
          before taxes.
          <Cite source={SOURCES.CLAUDE_PLANS} />
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='API prices per million tokens'
        caption={
          <>
            In dollars, list prices as of December 7, 2026. Haiku 5.5 charges a
            higher rate when a prompt goes over {facts.longPrompt} tokens. The
            table shows the one-hour cache, which is the one the lab uses.
            <Cite source={SOURCES.API_PRICING} />
          </>
        }
      >
        <CompareTable
          caption='Price per million tokens for input, for writing and reading the one-hour cache, and for output, by model.'
          rowHeader='Model'
          columns={PRICE_COLUMNS}
          rows={priceRows()}
        />
      </FigureFrame>
      <Prose>
        <p>
          An agent that watches the market during the session makes many calls a
          day. The lab starts with assumed values: one run every 15 minutes for
          6.5 hours, 26 a day, and the account of a small investor. With them it
          shows what share of the account the bill eats up in a year. The
          colones come from the selling{' '}
          <Term term={TERMS.TIPO_DE_CAMBIO}>exchange rate</Term> at the
          state-owned banks.
        </p>
      </Prose>
      <TokenCostLab />
      <Prose>
        <p>
          Anthropic’s usage policy, in force since November 12, 2026, treats
          finance as a high-risk area. A personalised recommendation to buy,
          sell, hold or allocate money among specific investments requires two
          things: that a qualified person genuinely review it, with the
          authority to change it, before it is delivered as advice or used to
          carry out a decision, and that the person affected be told clearly
          that AI was used. The same policy makes each user responsible for what
          their agents do with connected tools or systems.
          <Cite source={SOURCES.USAGE_POLICY} /> It does not say whether someone
          who reviews recommendations for their own account counts as that
          person; this lesson does not settle that question and is not legal
          advice.
        </p>
        <p>
          Regulators apply to AI the rules they already had. In the United
          States, the SEC proposed a rule in July 2023 on conflicts of interest
          in the use of predictive analytics by broker-dealers and advisers, and
          withdrew it on June 12, 2025.
          <Cite source={SOURCES.SEC_PREDICTIVE_ANALYTICS} /> In June 2024 FINRA
          reminded firms that its rules are technology-neutral and apply to
          generative AI as well.
          <Cite source={SOURCES.FINRA_24_09} /> Its oversight report for 2026,
          published on December 9, 2025, covered AI agents for the first time,
          with risks such as acting without human validation or going beyond the
          authority they were given.
          <Cite source={SOURCES.FINRA_2026_REPORT} /> On December 5, 2024, CFTC
          staff published a reminder of the obligations the entities it
          regulates already have when they use AI.
          <Cite source={SOURCES.CFTC_AI_ADVISORY} />
        </p>
        <p>
          In the European Union, ESMA stated in May 2024 that investment firms
          remain bound to act in the client’s best interest even when they use
          AI, that they must explain the role of AI in their investment
          decisions, and that their management body answers for its use.
          <Cite source={SOURCES.ESMA_AI} /> According to a summary of Annex III
          of the European AI Act (the official text could not be opened), the
          act classifies as high-risk, among financial uses, the credit
          assessment of individuals and the pricing of life and health
          insurance; trading and investment advice are not on that list.
          <Cite source={SOURCES.EU_AI_ACT} /> The AI omnibus regulation, in
          force since July 27, 2026, postponed the obligations for those
          high-risk systems until December 2, 2027.
          <Cite source={SOURCES.EP_OMNIBUS} />
        </p>
      </Prose>
      <Callout tone='tico' title='In Costa Rica'>
        <p>
          In February 2026, according to CRHoy, the superintendent of SUGEVAL
          (Costa Rica’s securities regulator) said the country would not rush to
          regulate AI or financial automation, that no rules would be issued
          yet, and that the four superintendencies and CONASSIF (the council
          that oversees them) were studying those topics in a working group.
          <Cite source={SOURCES.CRHOY_SUGEVAL} /> The sources reviewed for this
          lesson, as of December 7, 2026, show no later rule. In June 2026, El
          Observador attributed to SUGEVAL the principle of “same activity, same
          risk, same regulation”: using AI does not take anyone out of
          supervision.
          <Cite source={SOURCES.OBSERVADOR_SUGEVAL} /> The Bolsa Nacional de
          Valores (Costa Rica’s stock exchange), quoted by Infobae, holds that
          AI should not replace the final investment decision or human oversight
          in high-impact operations, and that the scarcity of local data can
          weaken tools built for larger markets.
          <Cite source={SOURCES.INFOBAE_BOLSA} />
        </p>
        <p>
          Fake videos made with AI are already circulating in the country. In
          May 2026, a bank warned about a fake video of its chief executive,
          made with AI to promote a fraudulent investment, that was circulating
          on social media.
          <Cite source={SOURCES.DELFINO_VIDEO_FALSO} /> In June, the Asociación
          Bancaria Costarricense (the Costa Rican bankers’ association) warned
          that AI makes the usual scams more convincing.
          <Cite source={SOURCES.OBSERVADOR_ABC} /> A video in which a well-known
          figure promises profits with AI proves nothing: check the offer
          through the official channels of the person or the institution and in
          SUGEVAL’s Registro Nacional de Valores e Intermediarios (its public
          register of securities and licensed intermediaries). The lesson{' '}
          <Link href='/en/costa-rica'>Investing from Costa Rica</Link> explains
          how to look it up.
        </p>
      </Callout>
      <Prose>
        <p>
          AI has shown measurable help on well-defined tasks. In a 2023
          experiment, programmers with GitHub Copilot finished a task 55.8%
          faster.
          <Cite source={SOURCES.COPILOT} /> In another, with 758 BCG
          consultants, those who used GPT-4 on tasks inside what AI did well
          completed 12.2% more tasks, 25.1% faster and with more than 40%
          improvement in quality; on a task chosen to fall outside that zone,
          their accuracy was 19 percentage points lower. The authors call that
          uneven edge the jagged frontier.
          <Cite source={SOURCES.DELL_ACQUA} />
        </p>
        <p>
          The help is not automatic either. In a 2025 METR trial, the 16
          experienced developers who took part took 19% longer with AI tools,
          although when they finished they believed they had worked 20% faster.
          METR warns that those results are out of date and published new data
          in February 2026.
          <Cite source={SOURCES.METR} /> In the Vals AI Finance Agent benchmark,
          with 449 questions of analyst work on SEC filings, the accuracy of 48
          models with partial credit ranged from 44.78% to 69.47% as of December
          2, 2026.
          <Cite source={SOURCES.VALS_FINANCE_AGENT} />
        </p>
        <p>
          For an investor, that points to uses with review: summarising reports
          and news while asking for the source of each figure, writing and
          testing the code for a backtest, keeping the trading journal and
          watching alerts. Asking a chatbot whether a stock will go up, or
          letting an agent trade on its own, has no support in the evidence in
          this lesson.
        </p>
      </Prose>
      <Callout tone='cuidado' title='Two quick ways to lose money with AI'>
        <p>
          The first is letting an agent send real orders without your approval:
          as of December 7, 2026, no test cited here shows an agent that beats a
          passive index after costs, over several years and after its knowledge
          cutoff; prompt injection is not solved, and tokens are billed even
          when the agent gets it wrong. The second is paying for a product that
          promises profits with “AI trading”: the promise proves nothing, and
          the <Link href='/en/bots-de-trading'>Trading bots</Link> lesson goes
          over the scam signs that use that label.
        </p>
      </Callout>
    </LessonSection>
  )
}
