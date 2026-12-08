import { RegulatorExplorer } from '@/app/en/costa-rica/components/regulator-explorer'
import { SOURCES, TERMS } from '@/app/en/costa-rica/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const SupervisionSection = () => (
  <LessonSection id='supervision' title='Who watches each product'>
    <Prose>
      <p>
        In Costa Rica, the supervisor depends on the product. A single financial
        group can sell you a CDP (a fixed-term deposit), units in an investment
        fund and an insurance policy, and each one answers to a different{' '}
        <Term term={TERMS.SUPERINTENDENCIA}>superintendency</Term>: the CDP to
        SUGEF, the fund to SUGEVAL and the insurance to SUGESE. Supplementary
        pensions fall to SUPEN. Above all four sits{' '}
        <Term term={TERMS.CONASSIF}>CONASSIF</Term>, the council that on May 13,
        2024 ordered the intervention of the cooperative Coopeservidores.
        <Cite source={SOURCES.EF_COOPESERVIDORES_2024} />
      </p>
      <p>
        Taking savings from the public requires authorisation. According to a
        SUGEF statement of June 17, 2021, only public and private banks, savings
        and credit cooperatives, non-bank finance companies, mutuales (mutual
        savings and loan associations) and institutions created by a special law
        may do so.
        <Cite source={SOURCES.EF_SUGEF_2021} /> SUGEF publishes the list of
        institutions it supervises in dated documents; the most recent update is
        from October 8, 2026.
        <Cite source={SOURCES.SUGEF_LISTA} />
      </p>
      <p>
        Other companies present themselves as “registered with SUGEF”. That
        registration, under articles 15 and 15 bis of Ley 7786, is an
        anti-money-laundering control: SUGEF does not review those companies’
        solvency, does not authorise them to take savings and does not allow
        them to advertise themselves as supervised.
        <Cite source={SOURCES.EF_SUGEF_2021} /> Ley 10961, in force since
        September 19, 2026, applies the same logic to{' '}
        <Term term={TERMS.PSAV}>virtual asset service providers</Term>: they
        must register with SUGEF, and registration is not an authorisation to
        operate.
        <Cite source={SOURCES.CONSORTIUM_10961} />
        <Cite source={SOURCES.LEXLATIN_10961} /> As of December 6, 2026, SUGEF’s
        website still did not show a list of those providers.
        <Cite source={SOURCES.SUGEF_INICIO} />
      </p>
      <p>
        For securities and funds, the reference is SUGEVAL’s Registro Nacional
        de Valores e Intermediarios (RNVI, the national register of securities
        and intermediaries). A platform that is not on it has no authorisation
        to offer securities in the country, and SUGEVAL publishes alerts about
        those that do so anyway, from forex operators to sites that present
        themselves as financial education.
        <Cite source={SOURCES.SUGEVAL_INICIO} />
        <Cite source={SOURCES.SUGEVAL_ALERTAS} /> An account at a broker in
        another country is supervised by the regulator of the country where the
        entity that opens it is based. Schwab, for example, says it is
        registered with the US SEC and in no other jurisdiction.
        <Cite source={SOURCES.SCHWAB_CUENTA} />
      </p>
      <p>
        The Central Bank (BCCR) is not a superintendency, but it runs the{' '}
        <Term term={TERMS.FGD}>Fondo de Garantía de Depósitos</Term> (FGD, the
        deposit guarantee fund), operates SINPE (the national payments system),
        Monex (its wholesale foreign exchange market) and Central Directo (its
        investment platform for the public), and sets monetary policy.
        <Cite source={SOURCES.BCCR_FGD} />
        <Cite source={SOURCES.BCCR_TPM_2026_11} />
      </p>
    </Prose>
    <RegulatorExplorer />
  </LessonSection>
)
