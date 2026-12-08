import { DetailExplorer } from '@/app/(es)/bitcoin-y-cripto/components/detail-explorer'
import { FAILURE_OPTIONS } from '@/app/(es)/bitcoin-y-cripto/constants'
import { VerdictDrill } from '@/app/en/bitcoin-y-cripto/components/verdict-drill'
import {
  FAILURE_DETAILS,
  SCAM_ROUNDS,
  SOURCES,
} from '@/app/en/bitcoin-y-cripto/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const RisksSection = () => (
  <LessonSection id='riesgos' title='How the money gets lost'>
    <Prose>
      <p>
        In crypto, money gets lost in three ways: the price falls, the
        intermediary fails or someone deceives you. The first has already been
        covered. The other two have enough history to learn from without paying
        for the lesson yourself.
      </p>
      <p>
        The explorer brings together seven cases. The figures come from the
        court records and public accounts of each one.
        <Cite source={SOURCES.MTGOX} />
        <Cite source={SOURCES.BITCONNECT} />
        <Cite source={SOURCES.QUADRIGA} />
        <Cite source={SOURCES.TERRA} />
        <Cite source={SOURCES.CELSIUS} />
        <Cite source={SOURCES.FTX} />
        <Cite source={SOURCES.FTX_APPEAL} />
        <Cite source={SOURCES.BINANCE_HACK} />
      </p>
    </Prose>
    <DetailExplorer
      kind='Explorer'
      title='Seven ways an intermediary failed'
      label='Case'
      options={FAILURE_OPTIONS}
      initial='ftx'
      details={FAILURE_DETAILS}
    />
    <Prose>
      <p>
        Outright deception accounts for even more cases. In 2025 the FBI
        received 181,565 complaints that mentioned cryptocurrencies, with losses
        of $11,366 million. Investment fraud accounted for $7,228 million, and
        people aged 60 or over reported the largest losses of any age group.
        <Cite source={SOURCES.FBI_IC3_2025} /> These are US figures. This lesson
        found no equivalent statistics for Costa Rica.
      </p>
    </Prose>
    <VerdictDrill
      kind='Practice'
      title='Warning sign or normal practice?'
      rounds={SCAM_ROUNDS}
      yesLabel='Warning sign'
      noLabel='Normal practice'
    />
    <Callout tone='cuidado' title='Four reasons to stop'>
      <ul>
        <li>Nobody can guarantee a return.</li>
        <li>Nobody needs your seed phrase, for any reason.</li>
        <li>
          If you are asked for a payment to release a withdrawal, the money is
          already lost and the payment will be one more loss.
        </li>
        <li>The rush comes from whoever does not want you to check.</li>
      </ul>
    </Callout>
  </LessonSection>
)
