import { RealEstateChart } from '@/app/en/costa-rica/components/real-estate-chart'
import { SOURCES, TERMS } from '@/app/en/costa-rica/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const LocalMenuSection = () => (
  <LessonSection
    id='menu-local'
    title='What you can buy without leaving the country'
  >
    <Prose>
      <p>
        The best-known local product is the{' '}
        <Term term={TERMS.CDP}>certificate of deposit, or CDP</Term>. In
        September 2026, a 12-month CDP was agreed at an average of 5.7% gross in
        colones (5.4% at state banks and 5.5% at private ones) and 4.7% in
        dollars (4.1% and 5.0%).
        <Cite source={SOURCES.BCCR_IMCE_2026_10} /> Those rates predate November
        27, 2026, when the <Term term={TERMS.TPM}>monetary policy rate</Term>{' '}
        fell to 2.75%.
        <Cite source={SOURCES.BCCR_TPM_2026_11} />
      </p>
      <p>
        From the interest, the institution deducts 15% as{' '}
        <Term term={TERMS.RETENCION_EN_LA_FUENTE}>withholding at source</Term>,
        and that settles the tax. Ley 9635 (the 2018 law to strengthen public
        finances) set a lower transitional rate for securities issued by Banco
        Popular and by cooperatives, which rises one point a year until it
        reaches 15%.
        <Cite source={SOURCES.LEY_9635} /> Getting out before the end of the
        term depends on the institution: some charge a fee and others, such as
        BAC, do not allow it.
        <Cite source={SOURCES.NACION_CDP_COLONES_2026_05} />
        <Cite source={SOURCES.BAC_CDP} /> Minimums are low. In August 2026 they
        ran from ₡10,000 at Banco Popular to ₡250,000 at BAC for a CDP in
        colones, and started at $100 at Banco Nacional, BCR and several
        cooperatives for one in dollars.
        <Cite source={SOURCES.EF_CDP_COLONES_2026_08} />
        <Cite source={SOURCES.EF_CDP_DOLARES_2026_08} />
      </p>
      <p>
        An investment fund pools many people’s money and invests it as its
        prospectus says. It is run by a <Term term={TERMS.SAFI}>SAFI</Term> (a
        fund management company): in March 2026 there were 12, with 98 funds,
        and money market funds held 53% of the industry’s assets.
        <Cite source={SOURCES.CHACON_FONDOS} /> A{' '}
        <Term term={TERMS.FONDO_DE_MERCADO_DE_DINERO}>money market fund</Term>{' '}
        pays the money back in two days at most.
        <Cite source={SOURCES.SUGEVAL_EN_QUE_INVERTIR} /> Popular SAFI’s dollar
        fund asked for a minimum of $100, charged a management fee of 0.75% a
        year, the same as the industry average, and returned 2.50% nominal,
        after that fee, in the 12 months to December 31, 2025; the average was
        2.63%.
        <Cite source={SOURCES.POPULAR_SAFI_INFORME} /> The fund pays the tax,
        and you are exempt on that part of the gain.
        <Cite source={SOURCES.LEY_9635} />
      </p>
      <p>
        Real estate funds buy buildings and distribute the rent. In October 2025
        they asked for a minimum of $1,000, or $5,000 if they held property
        outside the country, and what they paid out in cash was equivalent on
        average to 3.22% a year as of the third quarter of 2025.
        <Cite source={SOURCES.EF_INMOBILIARIOS_2025} /> They are{' '}
        <Term term={TERMS.FONDO_CERRADO}>closed-end funds</Term>: to get out you
        have to sell the unit on the Bolsa Nacional de Valores (the national
        stock exchange), through a puesto de bolsa (a licensed brokerage firm),
        at the price another investor offers.
        <Cite source={SOURCES.EF_INMOBILIARIOS_2025} /> With so little{' '}
        <Term term={TERMS.LIQUIDEZ}>liquidity</Term>, the exchange price can end
        up far from the book value. BCR SAFI’s non-diversified real estate fund
        bought the Parque Empresarial del Pacífico (a business park) in February
        2020 for $70.8 million; on SUGEVAL’s orders, BCR SAFI bought it back
        from the fund and paid $89.36 million on October 27, 2026. The book
        value of each unit rose from $1,008 to $1,221, and on the exchange it
        kept trading at $600.
        <Cite source={SOURCES.NACION_BCR_SAFI_2026} />
      </p>
    </Prose>
    <RealEstateChart />
    <Prose>
      <p>
        To lend to the government without an intermediary there is{' '}
        <Term term={TERMS.TESORO_DIRECTO}>Tesoro Directo</Term>. It requires a
        digital signature, the Central Bank’s “Conozca a su cliente”
        (know-your-customer) form and a bank account; the minimum is ₡250,000 or
        $1,000, and the interest pays the same 15% withholding.
        <Cite source={SOURCES.HACIENDA_TESORO_DIRECTO} /> What you invest is not
        traded on the exchange, and only the issuer decides whether to accept
        redeeming it before maturity.
        <Cite source={SOURCES.CENTRAL_DIRECTO_GUIA} /> In August 2026, the
        average gross rates for terms of one to three years were 5.63% in
        colones and 5.21% in dollars.
        <Cite source={SOURCES.BCCR_IMCE_2026_10} />
      </p>
      <p>
        To buy <Term term={TERMS.BONO}>bonds</Term> or shares on the Bolsa
        Nacional de Valores (BNV) you need a{' '}
        <Term term={TERMS.PUESTO_DE_BOLSA}>puesto de bolsa</Term>; the BNV’s
        list had 16 in December 2026.
        <Cite source={SOURCES.BNV_PUESTOS} /> According to the BNV itself,
        investing through a puesto is aimed at amounts of about $150,000, while
        a fund can be opened from about ₡5,000 or $10.
        <Cite source={SOURCES.BNV_FAQ} /> Almost everything traded is public
        debt: in September 2026 it was 92.8% of the amount traded, and shares
        added up to about ₡20 million for the whole month.
        <Cite source={SOURCES.BCCR_IMCE_2026_10} /> Each puesto charges a
        commission per purchase or sale; those commissions were 40.6% of the
        industry’s revenue in 2024.
        <Cite source={SOURCES.EF_PUESTOS_2025} />
      </p>
      <p>
        In 2025 and 2026, two apps from puestos de bolsa appeared that accept
        small amounts. In July 2026, avit, from Mercado de Valores, offered
        money market funds from $1 or ₡1, international{' '}
        <Term term={TERMS.ETF}>ETF</Term> portfolios from $200 and US Treasury
        bonds, and charged 1% a year on managed portfolios. Órbita, from ARI,
        built an automatic portfolio from $10, with an S&amp;P 500 ETF and a
        part in the local market; it charged no commission per investment and
        planned a monthly subscription with no published amount. To buy shares
        directly on the New York Stock Exchange, the same article points to
        puestos such as Acobo or BN Valores.
        <Cite source={SOURCES.EF_APPS_2026_07} />
      </p>
      <p>
        If you are a salaried employee, you already invest in Costa Rica even if
        you did not choose to. The <Term term={TERMS.ROP}>ROP</Term> (the
        mandatory supplementary pension) receives 4.25% of your salary: you put
        in 1% and your employer 3.25%. Another 1.5%, also from the employer,
        goes to the <Term term={TERMS.FCL}>FCL</Term> (a labour savings fund).
        <Cite source={SOURCES.NACION_ROP_2025} />
        <Cite source={SOURCES.BAC_PENSION_OBLIGATORIA} /> In November 2025, the
        pension operators charged 0.35% a year on the ROP balance.
        <Cite source={SOURCES.NACION_COMISION_ROP_2025} /> On the FCL balance
        they charged 2% in July 2024 (1.97% at OPC CCSS, the pension operator of
        the CCSS, Costa Rica’s social security fund).
        <Cite source={SOURCES.EF_COMISIONES_PENSIONES_2024} /> In the ten years
        to January 31, 2026, the ROP’s nominal return averaged 8.63% a year, and
        what pension funds earn is tax-exempt.
        <Cite source={SOURCES.POPULAR_PENSIONES_2026_01} />
        <Cite source={SOURCES.LEY_9635} /> The voluntary pension takes
        contributions from ₡5,000 a month; in January 2026 it charged 1.50% a
        year on the balance in colones and 0.80% to 1.00% in dollars.
        <Cite source={SOURCES.TELETICA_PENSION_VOLUNTARIA_2026} />
        <Cite source={SOURCES.POPULAR_PENSIONES_2026_01} />
      </p>
    </Prose>
  </LessonSection>
)
