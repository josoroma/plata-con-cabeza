import { EstateLab } from '@/app/en/costa-rica/components/estate-lab'
import { TaxTable } from '@/app/en/costa-rica/components/tax-table'
import { SOURCES, TERMS } from '@/app/en/costa-rica/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const TaxesSection = () => (
  <LessonSection id='impuestos' title='What each country takes from your gains'>
    <Prose>
      <p>
        As of December 6, 2026, Costa Rican-source interest, dividends and
        capital gains pay 15% in Costa Rica. Interest and dividends arrive with
        that tax already withheld by whoever pays them, as a single, final tax.
        Interest on savings and current accounts is exempt, and in a local fund
        the fund pays the tax, so you are exempt on that part. A loss on selling
        securities can only be offset against capital gains from the previous 12
        months or the following three years.
        <Cite source={SOURCES.LEY_9635} />
      </p>
      <p>
        Income from abroad is governed by Ley 10381, in force since October 2,
        2023. That law defines Costa Rican income by geography: income generated
        within the territory, regardless of where the capital came from or where
        it is traded. Passive{' '}
        <Term term={TERMS.RENTA_DE_FUENTE_EXTRANJERA}>
          foreign-source income
        </Term>{' '}
        is only taxed when it is received by an entity of a multinational group
        with no economic substance in the country, so today it does not reach an
        individual.
        <Cite source={SOURCES.LEY_10381} />
        <Cite source={SOURCES.KPMG_25796} /> What counts is where the capital is
        invested: the interest on a Costa Rican bond is still Costa Rican income
        even if the bond sits in an account abroad.
        <Cite source={SOURCES.LEY_10381} /> Before October 2023, Tributación
        (the tax administration) applied a broader reading that taxed foreign
        income earned with Costa Rican capital, and the tax courts generally
        accepted it.
        <Cite source={SOURCES.ECIJA_TERRITORIALIDAD} />
      </p>
      <p>
        Bill 25.796 (expediente 25.796 in the Asamblea Legislativa, Costa Rica’s
        legislature), which the executive branch introduced on September 22,
        2026, would tax the foreign-source dividends, interest, rental income
        and capital gains of all residents, individuals included, at a general
        rate of 15%. Tax paid abroad would be deducted from the base instead of
        credited, and losses abroad would not be recognised.
        <Cite source={SOURCES.KPMG_25796} />
        <Cite source={SOURCES.NACION_RENTAS_PASIVAS} /> In the example given by
        the newspaper La Nación, income of $10,000 that paid $1,500 in tax
        abroad would leave a base of $8,500 in Costa Rica.
        <Cite source={SOURCES.NACION_RENTAS_PASIVAS} /> As of December 6, 2026,
        the bill was in the Comisión de Asuntos Hacendarios (the legislature’s
        finance committee), with no committee report and no votes.
        <Cite source={SOURCES.DELFINO_25796} />
      </p>
      <p>
        The United States charges on its own side and, as of December 6, 2026,
        Costa Rica had no income tax treaty with that country.
        <Cite source={SOURCES.IRS_TRATADOS} /> That is why the broker applies a{' '}
        <Term term={TERMS.RETENCION_SOBRE_DIVIDENDOS}>
          dividend withholding
        </Term>{' '}
        of 30% to every dividend a US company or ETF pays to a non-resident.
        <Cite source={SOURCES.IRS_NO_RESIDENTES} /> The broker knows you are not
        a US person from the <Term term={TERMS.W_8BEN}>Form W-8BEN</Term> you
        sign when you open the account. With that same documentation, interest
        on bank deposits and on most registered bonds, Treasury bonds included,
        is exempt, and the amount withheld is reported on Form 1042-S.
        <Cite source={SOURCES.IRS_INTERESES} />
        <Cite source={SOURCES.IRS_PUB_515} /> The gain on selling pays no tax
        there if you spend fewer than 183 days a year in the United States.
        <Cite source={SOURCES.IRS_GANANCIAS} />
      </p>
      <p>
        The <Term term={TERMS.DOMICILIO_DEL_FONDO}>fund’s domicile</Term>{' '}
        changes the arithmetic. An ETF domiciled in Ireland under the{' '}
        <Term term={TERMS.UCITS}>UCITS</Term> rules that holds US shares pays a
        15% withholding inside the fund, under the treaty between those two
        countries, and Ireland withholds nothing from an investor who does not
        live there.
        <Cite source={SOURCES.SSGA_UCITS} /> In exchange, those funds trade on
        European exchanges, with less volume visible on screen and wider{' '}
        <Term term={TERMS.DIFERENCIAL_DE_COMPRA_Y_VENTA}>bid-ask spreads</Term>
        .
        <Cite source={SOURCES.SSGA_UCITS} /> To buy them you need a broker with
        access to those exchanges. Interactive Brokers publishes its fee
        schedule for European exchanges, and its restriction on funds without a
        KID document applies only to retail clients in Europe and the United
        Kingdom.
        <Cite source={SOURCES.IBKR_COMISIONES_EUROPA} />
        <Cite source={SOURCES.IBKR_PRIIPS} />
      </p>
      <p>
        Another tax appears at death. Under the rules in force on December 6,
        2026, the United States charges non-resident foreigners an{' '}
        <Term term={TERMS.IMPUESTO_SUCESORIO}>estate tax</Term> on their
        property situated in that country, and shares of US corporations, ETFs
        domiciled there included, count as such.
        <Cite source={SOURCES.USC_2104} />
        <Cite source={SOURCES.TAXES_FOR_EXPATS} /> If that property exceeds
        $60,000, the heirs must file Form 706-NA and pay within nine months of
        the death. The tax runs from 18% to 40%, with a credit of $13,000 equal
        to the tax on the first $60,000.
        <Cite source={SOURCES.IRS_SUCESIONES} />
        <Cite source={SOURCES.IRS_706_NA} />
        <Cite source={SOURCES.USC_2001} /> Bank deposits and portfolio interest
        debt, such as Treasury bonds, do not count, and an Irish ETF, being a
        foreign company, generally stays outside it.
        <Cite source={SOURCES.USC_2105} />
        <Cite source={SOURCES.TAXES_FOR_EXPATS} />
      </p>
    </Prose>
    <EstateLab />
    <TaxTable />
    <Callout tone='tico' title='One dollar, three different tax loads'>
      <p>
        As of December 6, 2026, for a person who lives in Costa Rica, the
        interest on a local CDP pays 15% here. An ETF domiciled in the United
        States has 30% of each dividend withheld there and nothing here; one
        domiciled in Ireland, 15% inside the fund. If bill 25.796 were passed as
        introduced, income from abroad would also pay 15% here on what is left
        after the foreign tax. These rules change, and each case has its own
        details: confirm yours with a tax professional.
        <Cite source={SOURCES.LEY_9635} />
        <Cite source={SOURCES.IRS_NO_RESIDENTES} />
        <Cite source={SOURCES.SSGA_UCITS} />
        <Cite source={SOURCES.NACION_RENTAS_PASIVAS} />
      </p>
    </Callout>
  </LessonSection>
)
