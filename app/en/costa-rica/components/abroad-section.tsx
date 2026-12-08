import { BrokerEvidence } from '@/app/en/costa-rica/components/broker-evidence'
import { WireLab } from '@/app/en/costa-rica/components/wire-lab'
import { SOURCES, TERMS } from '@/app/en/costa-rica/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AbroadSection = () => (
  <LessonSection
    id='exterior'
    title='Who will open an account for you abroad, and what it costs'
  >
    <Prose>
      <p>
        Before comparing fees, you need to know whether the platform will open
        an account for a resident of Costa Rica. The firmest evidence comes from
        the platform itself: its list of countries, a deposit method designed
        for the country or an explicit exclusion. As of December 6, 2026,
        Interactive Brokers included Costa Rica on its list of countries, and
        Hapi offered deposits by SafetyPay with Banco Nacional.
        <Cite source={SOURCES.IBKR_PAISES} />
        <Cite source={SOURCES.HAPI_COMISIONES} /> Schwab showed Costa Rica in
        its application’s country selector, but that selector also includes
        Cuba, Iran and North Korea, so it does not prove that the account will
        be approved.
        <Cite source={SOURCES.SCHWAB_APERTURA} /> Vanguard requires US
        citizenship or permanent residence, and Robinhood a Social Security
        number and an address in that country. Firstrade does not include Costa
        Rica on its list, and XTB, since March 2026, does not open new accounts
        for residents of the country.
        <Cite source={SOURCES.VANGUARD_APERTURA} />
        <Cite source={SOURCES.ROBINHOOD_REQUISITOS} />
        <Cite source={SOURCES.FIRSTRADE_PAISES} />
        <Cite source={SOURCES.XTB_PAISES} />
      </p>
    </Prose>
    <BrokerEvidence />
    <Prose>
      <p>
        To move the money you need an{' '}
        <Term term={TERMS.TRANSFERENCIA_INTERNACIONAL}>
          international wire transfer
        </Term>
        , and more than one bank can charge along the way. At Banco Nacional,
        according to the fee schedule Wise compiled on October 11, 2024, sending
        cost 0.35% of the amount plus $7, with a minimum of $22 and a maximum of
        $85, and receiving cost $17. The transfer took three to five business
        days, and intermediary banks charged separately.
        <Cite source={SOURCES.WISE_BNCR} /> According to its help centre,
        updated on November 19, 2026, BAC charges 0.20% to receive, with a
        minimum of $20 and a maximum of $40, and asks for proof of the source of
        funds when an individual receives more than $25,000. To send, you first
        have to activate the service; the app allows up to $10,000 and shows the
        fee before you confirm, but the help centre does not publish the amount.
        <Cite source={SOURCES.BAC_RECIBIR} />
        <Cite source={SOURCES.BAC_ENVIAR} />
      </p>
      <p>
        With a $22 minimum, the cost weighs more the smaller the transfer: $500
        pays $22, or 4.4%, and $6,000 pays $28, less than 0.5%.
        <Cite source={SOURCES.WISE_BNCR} /> Try it with the amount you would
        send in a year and the number of transfers you would split it into.
      </p>
    </Prose>
    <WireLab />
    <Prose>
      <p>
        The broker has minimums too. As of December 6, 2026, at Interactive
        Brokers a $100 order in US stocks paid $1, the minimum per order on its
        IBKR Pro fixed plan, which is 1% of what was invested.
        <Cite source={SOURCES.IBKR_COMISIONES} /> At Hapi, depositing by
        SafetyPay cost 1.55%, with a minimum of $2.99, well above the $0.10
        charge per order on whole shares.
        <Cite source={SOURCES.HAPI_COMISIONES} /> Withdrawing cost money too:
        $25 per wire at Schwab, $20 at Hapi and, at Interactive Brokers, $10
        from the third withdrawal of the month.
        <Cite source={SOURCES.SCHWAB_CUENTA} />
        <Cite source={SOURCES.HAPI_COMISIONES} />
        <Cite source={SOURCES.IBKR_OTROS_CARGOS} />
      </p>
    </Prose>
  </LessonSection>
)
