import { CompositionExplorer } from '@/app/en/mercados-e-indices/components/composition-explorer'
import { IndexDrill } from '@/app/en/mercados-e-indices/components/index-drill'
import { SOURCES, TERMS } from '@/app/en/mercados-e-indices/constants'
import { worldFacts } from '@/app/en/mercados-e-indices/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const WorldSection = () => {
  const facts = worldFacts()

  return (
    <LessonSection
      id='mundo'
      title='A world index has two thirds in the United States'
    >
      <Prose>
        <p>
          MSCI and FTSE Russell calculate indexes that span the stock exchanges
          of dozens of countries. The MSCI ACWI (All Country World Index) takes
          large and mid-sized companies from 23 developed and 24 emerging
          markets, and MSCI states in its fact sheet that it covers about{' '}
          {facts.acwiCoverage} of the world’s investable shares. The FTSE Global
          All Cap adds small companies. As of {facts.asOf}, the first had{' '}
          {facts.acwiStocks} stocks and the second {facts.ftseGlobalStocks} in{' '}
          {facts.ftseGlobalMarkets} markets.
          <Cite source={SOURCES.MSCI_ACWI} />
          <Cite source={SOURCES.FTSE_GLOBAL_ALL_CAP} />
        </p>
        <p>
          Both weight by market capitalisation and arrive at a similar split.
          The United States took up {facts.usInAcwi} of the ACWI and{' '}
          {facts.usInFtseGlobal} of the FTSE Global All Cap; the second country,
          Japan, did not reach 6% in either. The ten largest lines of the ACWI
          weighed {facts.acwiTopTen}, and nine of them were US companies.
          <Cite source={SOURCES.MSCI_ACWI} />
          <Cite source={SOURCES.FTSE_GLOBAL_ALL_CAP} />
        </p>
        <p>
          Each provider decides with its own rules which countries are{' '}
          <Term term={TERMS.DESARROLLADO}>developed markets</Term> and which are{' '}
          <Term term={TERMS.EMERGENTE}>emerging</Term>, and the partial indexes
          come out of that division. The MSCI World holds only the 23 developed
          markets; the EAFE is that same group without the United States or
          Canada, and the MSCI Emerging Markets brings together the 24 emerging
          ones. By market value, the World was {facts.developedShare} of the
          ACWI and the emerging markets {facts.emergingShare}, by a calculation
          from the fact sheets dated {facts.asOf}.
          <Cite source={SOURCES.MSCI_ACWI} />
          <Cite source={SOURCES.MSCI_WORLD} />
          <Cite source={SOURCES.MSCI_EM} />
        </p>
        <p>
          The explorer has nine indexes, with the weights from their fact sheets
          or from the funds that copy them, each with its date. Compare the MSCI
          World with the FTSE Developed, and the MSCI Emerging Markets with the
          FTSE Emerging.
        </p>
      </Prose>
      <CompositionExplorer />
      <Prose>
        <p>
          MSCI and FTSE do not always put a country in the same group, and the
          case with the most weight is South Korea. MSCI counts it as emerging:
          as of {facts.asOf}, it weighed {facts.koreaInMsciEmerging} of its
          emerging-markets index. FTSE, on the other hand, classifies it as
          developed: it weighed {facts.koreaInFtseDeveloped} of the FTSE
          Developed and did not appear in the FTSE Emerging.
          <Cite source={SOURCES.MSCI_EM} />
          <Cite source={SOURCES.FTSE_DEVELOPED} />
          <Cite source={SOURCES.FTSE_EMERGING} /> Poland and Greece were also
          among the developed markets of FTSE and the emerging markets of MSCI.
          <Cite source={SOURCES.FTSE_DEVELOPED} />
          <Cite source={SOURCES.MSCI_ACWI} /> FTSE moved Greece to the developed
          group on {facts.greeceFtseMove}.
          <Cite source={SOURCES.FTSE_CLASIFICACION} />
        </p>
        <p>
          The difference matters when you combine funds from different
          providers. A developed-markets fund that follows MSCI, together with
          an emerging-markets fund that follows FTSE, leaves South Korea out of
          both. The opposite combination holds it twice.
        </p>
        <p>
          The emerging group was also very concentrated. As of {facts.asOf},
          Taiwan was the largest market in the MSCI Emerging Markets with{' '}
          {facts.taiwan}, ahead of China with {facts.china}, and the top four
          countries added up to {facts.topFour}. A single company, the chipmaker
          TSMC, weighed {facts.tsmc}. Brazil, the largest Latin American market
          in the index, weighed {facts.brazil}.
          <Cite source={SOURCES.MSCI_EM} />
        </p>
        <p>
          Eight rounds on what gets into each index and what stays out. When you
          finish, the series starts over.
        </p>
      </Prose>
      <IndexDrill />
    </LessonSection>
  )
}
