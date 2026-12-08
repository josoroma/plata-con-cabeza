import { GuaranteeChecker } from '@/app/en/costa-rica/components/guarantee-checker'
import { SOURCES, TERMS } from '@/app/en/costa-rica/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ProtectionSection = () => (
  <LessonSection
    id='proteccion'
    title='What protects you if the institution fails'
  >
    <Prose>
      <p>
        A deposit is a loan you make to the institution, and it carries{' '}
        <Term term={TERMS.RIESGO_DE_CONTRAPARTE}>counterparty risk</Term>: if
        the institution fails, your money depends on what someone pays you back.
        In Costa Rica, the basic protection is the FGD. As of December 6, 2026,
        its cap was ₡6,000,000 per person per institution, in any currency, on
        accounts and term deposits. The fund pays the principal without the
        interest, and before paying it deducts anything you owe the institution.
        <Cite source={SOURCES.BCCR_FGD} />
        <Cite source={SOURCES.EF_FGD_2024} /> Coverage began in May 2021 and
        does not include securities or investment funds.
        <Cite source={SOURCES.OBSERVADOR_FGD_2021} /> Nor does it include a
        cooperative’s{' '}
        <Term term={TERMS.CAPITAL_SOCIAL}>member share capital</Term>, which is
        paid last in a liquidation.
        <Cite source={SOURCES.EF_COOPESERVIDORES_2024} />
      </p>
      <p>
        In December 2026, 37 institutions paid into the fund: BCR, Banco
        Nacional and Banco Popular, 11 private banks, four finance companies, 18
        savings and credit cooperatives and the Caja de ANDE (a savings and loan
        fund for educators). Mutuales and Banhvi (the state housing finance
        bank) are outside the FGD.
        <Cite source={SOURCES.BCCR_FGD} /> At BCR and Banco Nacional the{' '}
        <Term term={TERMS.GARANTIA_DEL_ESTADO}>State guarantee</Term> is added,
        which according to the Procuraduría (the Attorney General’s Office) has
        no limit other than the solvency of the State itself. It does not reach
        private banks, cooperatives or asociaciones solidaristas (employee
        savings associations).
        <Cite source={SOURCES.EF_FGD_2024} /> The fund is small for what it
        covers: at the end of 2025 it held ₡20,482 million, less than 1% of
        guaranteed deposits, and at the pace of the time it would take about 50
        years to reach the legal target of 5%.
        <Cite source={SOURCES.EF_FGD_2026} />
      </p>
      <p>
        In 2024, CONASSIF ordered the intervention of two supervised
        institutions. At Coopeservidores, taken over on May 13, 97% of customers
        had less than ₡6,000,000 and recovered everything, but repayments began
        on August 28, three and a half months later. Those above the cap
        recovered 63.44% of the excess, and ₡158,130 million belonging to 5,558
        savers went unrecovered.
        <Cite source={SOURCES.EF_COOPESERVIDORES_2024} />
        <Cite source={SOURCES.SEMANARIO_COOPESERVIDORES_2025} /> At the finance
        company Desyfin, taken over on August 13, the covered depositors were
        paid on August 18, 2025, a year later and only in colones; those above
        the cap received 48.97% of the excess in the first payment.
        <Cite source={SOURCES.EF_DESYFIN_2025} /> In neither case was the FGD
        used: the covered amounts were paid out of each institution’s own
        assets.
        <Cite source={SOURCES.SEMANARIO_FGD_2024} />
      </p>
      <p>Move the amount, the institutions and the type of institution.</p>
    </Prose>
    <GuaranteeChecker />
    <Prose>
      <p>
        Abroad, protection depends on the entity that opens your account. If it
        is a US broker that is a member of <Term term={TERMS.SIPC}>SIPC</Term>{' '}
        and it fails with assets missing, SIPC replaces up to $500,000 per
        customer, of which $250,000 can be cash, and it does not require the
        customer to live in the United States. It does not cover falls in price,
        bad advice, futures, currencies or digital assets that are not
        securities.
        <Cite source={SOURCES.SIPC} /> If the account is opened by an entity in
        another country, that country’s rules apply: eToro’s entity in
        Seychelles, for example, offers no compensation fund at all.
        <Cite source={SOURCES.ETORO_ENTIDADES} />
      </p>
    </Prose>
    <Callout
      tone='cuidado'
      title='More than ₡6,000,000 at a single institution'
    >
      <p>
        The cap is per person per institution: two CDPs at the same cooperative
        share a single ₡6,000,000 cap, even if one is in colones and the other
        in dollars.
        <Cite source={SOURCES.BCCR_FGD} /> Outside BCR and Banco Nacional,
        anything above that amount depends on what is recovered from the
        institution’s assets, and in 2024 even the covered part took between
        three and a half months and a year to be paid.
        <Cite source={SOURCES.EF_COOPESERVIDORES_2024} />
        <Cite source={SOURCES.EF_DESYFIN_2025} />
      </p>
    </Callout>
  </LessonSection>
)
