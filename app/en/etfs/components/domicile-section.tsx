import { DomicileComparator } from '@/app/en/etfs/components/domicile-comparator'
import {
  DOMICILE_COLUMNS,
  DOMICILE_ROWS,
  SOURCES,
  TERMS,
} from '@/app/en/etfs/constants'
import {
  domicileExampleColumns,
  domicileExampleRows,
  domicileFacts,
} from '@/app/en/etfs/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const DomicileSection = () => {
  const facts = domicileFacts()
  const columns = domicileExampleColumns()
  const rows = domicileExampleRows()

  return (
    <LessonSection id='domicilio' title='The fund’s country changes the taxes'>
      <Prose>
        <p>
          A fund’s <Term term={TERMS.DOMICILIO}>domicile</Term> is the country
          where it is set up. For someone investing from Costa Rica, two of them
          matter: the United States, home of IVV, VOO and SPY, and Ireland, base
          of many European funds that follow the{' '}
          <Term term={TERMS.UCITS}>UCITS</Term> rules. According to State
          Street, more than three quarters of European ETFs are domiciled in
          Ireland.
          <Cite source={SOURCES.SSGA_UCITS} /> The same index is available in
          both domiciles: the S&amp;P 500 is in IVV and in CSPX.
        </p>
        <h3>Dividends lose more in a US fund</h3>
        <p>
          As of {facts.asOf}, the United States has an income tax treaty with
          Ireland and none with Costa Rica.
          <Cite source={SOURCES.IRS_TRATADOS} /> Without a treaty, US-source
          dividends received by a non-resident pay a flat{' '}
          <Term term={TERMS.RETENCION}>withholding</Term> of{' '}
          {facts.usWithholding}.
          <Cite source={SOURCES.IRS_NO_RESIDENTES} /> A fund domiciled in the
          United States receives its companies’ dividends in full, and the{' '}
          {facts.usWithholding} withholding applies when the fund pays you.
          <Cite source={SOURCES.SSGA_UCITS} />
        </p>
        <p>
          In an Irish fund holding US stocks, the withholding on those dividends
          is {facts.irishWithholding} and happens inside the fund, under the
          treaty between the two countries; what the fund pays out to people who
          do not live in Ireland carries no Irish withholding. Both statements
          come from State Street, a fund issuer, and not from an official
          source.
          <Cite source={SOURCES.SSGA_UCITS} /> The United States generally does
          not withhold on dividends paid by a foreign company.
          <Cite source={SOURCES.IRS_PUB_515} />
        </p>
        <h3>The United States also taxes a non-resident’s estate</h3>
        <p>
          If someone who is neither a citizen nor a resident of the United
          States dies with assets situated in that country worth more than{' '}
          {facts.threshold}, their estate must file a US estate tax return.
          <Cite source={SOURCES.IRS_SUCESIONES} /> Shares of US companies count
          as assets situated in the United States, and shares of an ETF
          domiciled there generally do too.
          <Cite source={SOURCES.USC_2104} />
          <Cite source={SOURCES.TAXES_FOR_EXPATS} /> The rates run from{' '}
          {facts.lowestRate} to {facts.highestRate}, minus a credit of{' '}
          {facts.credit}, which equals the tax on the first {facts.threshold}.
          <Cite source={SOURCES.USC_2001} />
          <Cite source={SOURCES.IRS_706_NA} /> With {facts.estateHolding} in a
          US ETF, the estimated tax with no deductions or treaty is{' '}
          {facts.estateTax}.
          <Cite source={SOURCES.TAXES_FOR_EXPATS} /> Shares of an Irish fund
          generally do not count as assets situated in the United States.
          <Cite source={SOURCES.TAXES_FOR_EXPATS} />
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='The same index in two domiciles'
        caption={
          <>
            Rules as of {facts.asOf} for a person living in Costa Rica who is
            neither a citizen nor a resident of the United States. The fees are
            those of the S&amp;P 500 funds in the reference table.
            <Cite source={SOURCES.IRS_NO_RESIDENTES} />
            <Cite source={SOURCES.SSGA_UCITS} />
            <Cite source={SOURCES.IRS_SUCESIONES} />
            <Cite source={SOURCES.TAXES_FOR_EXPATS} />
            <Cite source={SOURCES.ISHARES_IVV} />
            <Cite source={SOURCES.SSGA_SPY} />
            <Cite source={SOURCES.JUSTETF_CSPX} />
            <Cite source={SOURCES.JUSTETF_SPYL} />
          </>
        }
      >
        <CompareTable
          caption='Comparison of an ETF domiciled in the United States and one domiciled in Ireland'
          rowHeader='Feature'
          columns={DOMICILE_COLUMNS}
          rows={DOMICILE_ROWS}
        />
      </FigureFrame>
      <Prose>
        <p>
          In numbers: suppose {facts.exampleBalance} in an S&amp;P 500 fund and
          a dividend of {facts.exampleYield} a year. That is an assumption,
          close to the {facts.indexYield} State Street published for the index
          as of {facts.indexYieldDate}.
          <Cite source={SOURCES.SSGA_SPY} /> Adding up withholding and fee, the
          US fund costs {facts.savingLow} more a year than CSPX and{' '}
          {facts.savingHigh} more than SPYL.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title={`What you lose each year with ${facts.exampleBalance} in the S&P 500`}
        caption={
          <>
            An illustration with an assumed dividend of {facts.exampleYield} a
            year, the same for all three funds, and Costa Rican law as in force
            on {facts.asOf}, which does not tax these dividends. VOO’s
            withholding happens when the fund pays you; the Irish funds’, inside
            the fund. The CSPX and SPYL fees come from justETF; VOO’s comes from
            an aggregator and was not checked with Vanguard, although IVV, on
            the same index, charges the same according to BlackRock.
            <Cite source={SOURCES.JUSTETF_CSPX} />
            <Cite source={SOURCES.JUSTETF_SPYL} />
            <Cite source={SOURCES.STOCKANALYSIS_VOO} />
            <Cite source={SOURCES.ISHARES_IVV} />
          </>
        }
      >
        <CompareTable
          caption='Withholding, fee and yearly cost of three S&P 500 funds for a resident of Costa Rica'
          rowHeader='Per year'
          columns={columns}
          rows={rows}
        />
      </FigureFrame>
      <Prose>
        <p>
          The simulator repeats the sum with the balance, dividend and years you
          choose, and flags whether the balance passes the estate tax threshold.
        </p>
      </Prose>
      <DomicileComparator />
      <Prose>
        <h3>The Irish fund is bought on European exchanges</h3>
        <p>
          US ETFs tend to have more on-screen liquidity and narrower spreads. In
          UCITS funds, trading is spread across several European exchanges, and
          the visible liquidity can look thinner.
          <Cite source={SOURCES.SSGA_UCITS} /> The same Irish fund trades on
          several exchanges and in several currencies, and paying in a currency
          other than yours adds an exchange cost.
        </p>
        <p>
          You also need a broker that reaches those exchanges. As of{' '}
          {facts.asOf}, Costa Rica appears on the list of countries where
          Interactive Brokers opens accounts.
          <Cite source={SOURCES.IBKR_PAISES} /> That broker does not let its
          retail clients in the European Economic Area and the United Kingdom
          buy products without a key information document (KID), such as US
          ETFs. A person living in Costa Rica is not in that group.
          <Cite source={SOURCES.IBKR_PRIIPS} /> Hapi publishes a deposit method
          for Costa Rica, and Schwab International lists the country in its
          account-opening form, which does not guarantee that it will approve
          the account.
          <Cite source={SOURCES.HAPI_TARIFAS} />
          <Cite source={SOURCES.SCHWAB_INTERNACIONAL} /> None of those pages
          confirms that an account opened from Costa Rica can buy an Irish fund
          on a European exchange. Before you transfer the money, confirm with
          the broker that your account can buy the fund you are interested in.
        </p>
      </Prose>
      <Callout
        tone='tico'
        title='Costa Rica does not tax these dividends today'
      >
        <p>
          As of {facts.asOf}, Ley 10381, in force since October 2, 2023, defines
          Costa Rican-source income as only the income generated inside the
          country, and taxes passive income from abroad only when a certain type
          of entity in a multinational group receives it.
          <Cite source={SOURCES.LEY_10381} /> According to KPMG, that tax does
          not reach individuals today.
          <Cite source={SOURCES.KPMG_25796} />
        </p>
        <p>
          Bill 25.796, filed by the Executive Branch on September 22, 2026,
          would tax at {facts.billRate} the dividends, interest and capital
          gains from abroad of all residents, individuals included.
          <Cite source={SOURCES.NACION_25796} />
          <Cite source={SOURCES.KPMG_25796} /> As of {facts.asOf} it is still in
          the Comisión de Asuntos Hacendarios (the Legislative Assembly’s tax
          and budget committee), with no committee report.
          <Cite source={SOURCES.DELFINO_25796} /> It is a bill, not a law, and
          the summaries cited do not say how it would treat a foreign fund that
          accumulates. Before choosing a domicile for tax reasons, confirm your
          case with a tax professional.
        </p>
      </Callout>
    </LessonSection>
  )
}
