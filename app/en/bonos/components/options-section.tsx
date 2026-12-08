import { AfterTaxLab } from '@/app/en/bonos/components/after-tax-lab'
import {
  FOREIGN_MENU_COLUMNS,
  FOREIGN_MENU_ROWS,
  LOCAL_MENU_COLUMNS,
  LOCAL_MENU_ROWS,
  SOURCES,
  TERMS,
} from '@/app/en/bonos/constants'
import { menuFacts } from '@/app/en/bonos/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const OptionsSection = () => {
  const facts = menuFacts()

  return (
    <LessonSection
      id='opciones'
      title='The advertised rate is not what you keep'
    >
      <Prose>
        <p>
          In Costa Rica, Ley 9635 (the 2018 law to strengthen public finances)
          taxes the interest on a CDP, on Tesoro Directo (Hacienda’s direct sale
          of government securities to the public) or on a local bond at{' '}
          {facts.withholding}, and whoever pays the interest withholds the tax
          before handing it over to you.
          <Cite source={SOURCES.LEY_9635} /> In September 2026, a 12-month
          dollar CDP paid on average {facts.cdpDollars} before tax,
          <Cite source={SOURCES.BCCR_IMCE} /> and after the withholding about{' '}
          {facts.cdpDollarsNet} was left. The same law sets lower rates for some
          savings. In the text published in 2018, the returns on members’
          savings in savings and credit cooperatives and in asociaciones
          solidaristas (employee savings associations) are exempt up to half of
          one salario base (a reference amount set by law) a year, and the
          excess pays 8%.
          <Cite source={SOURCES.LEY_9635} /> Check with the entity whether your
          savings fall into that category.
        </p>
        <p>
          In the country, an individual can hold fixed income in a CDP, in
          Tesoro Directo, in a{' '}
          <Term term={TERMS.MERCADO_DE_DINERO}>money market fund</Term> or in
          bonds bought through a puesto de bolsa (a licensed brokerage firm).
          Apart from the tax, those four options differ in who owes you, in
          which currency they pay you, how much they ask for as a minimum and
          how quickly you can get the money back without losing value, that is,
          their <Term term={TERMS.LIQUIDEZ}>liquidity</Term>.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='Fixed income in Costa Rica'
        caption={
          <>
            Each figure carries its date. CDP: Banco Central averages,
            <Cite source={SOURCES.BCCR_IMCE} /> minimum amounts from August 2026
            <Cite source={SOURCES.CDP_EL_FINANCIERO} />
            <Cite source={SOURCES.CDP_DOLARES_EL_FINANCIERO} /> and early
            cancellation.
            <Cite source={SOURCES.CDP_LA_NACION} />
            <Cite source={SOURCES.BAC_CDP} /> Tesoro Directo: Banco Central
            average rates and conditions from Hacienda and the Banco Central.
            <Cite source={SOURCES.HACIENDA_TESORO_DIRECTO} />
            <Cite source={SOURCES.BCCR_CENTRAL_DIRECTO} /> Money market fund: a
            Popular SAFI fund as an example,
            <Cite source={SOURCES.POPULAR_SAFI_DIARIO} />
            <Cite source={SOURCES.POPULAR_SAFI_TRIMESTRAL} /> the redemption
            period set by SUGEVAL (the securities regulator)
            <Cite source={SOURCES.SUGEVAL_FONDOS} /> and the minimums of the
            apps.
            <Cite source={SOURCES.FINANCIERO_APPS} /> Bonds: Hacienda auction,
            <Cite source={SOURCES.DELFINO_SUBASTA_2026} /> trading on the
            exchange according to the Banco Central
            <Cite source={SOURCES.BCCR_IMCE} /> and the minimum according to the
            Bolsa Nacional de Valores.
            <Cite source={SOURCES.BNV_PREGUNTAS} /> Taxes: Ley 9635, in its 2018
            text.
            <Cite source={SOURCES.LEY_9635} /> Deposit guarantee.
            <Cite source={SOURCES.BCCR_FGD} />
            <Cite source={SOURCES.FGD_EL_FINANCIERO_2024} />
            <Cite source={SOURCES.FGD_OBSERVADOR_2021} />
          </>
        }
      >
        <CompareTable
          caption='CDP, Tesoro Directo, money market funds and bonds bought through a puesto de bolsa, compared by yield, tax, getting out before the term, minimum, currency and issuer'
          rowHeader='Criterion'
          columns={LOCAL_MENU_COLUMNS}
          rows={LOCAL_MENU_ROWS}
        />
      </FigureFrame>
      <Prose>
        <p>
          Abroad, with an account at a broker, you can buy US Treasury bonds
          directly or a bond <Term term={TERMS.ETF}>ETF</Term>, which pools many
          bonds in a single share.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='Fixed income in dollars, abroad'
        caption={
          <>
            Yields as of December 3, 2026.
            <Cite source={SOURCES.FRED_TREASURY} />
            <Cite source={SOURCES.ISHARES_SGOV} />
            <Cite source={SOURCES.ISHARES_AGG} /> Tax rules in force as of{' '}
            {facts.asOf}, in the United States
            <Cite source={SOURCES.IRS_INTERES_EXENTO} />
            <Cite source={SOURCES.IRS_PUB_515} />
            <Cite source={SOURCES.IRS_NO_RESIDENTES} />
            <Cite source={SOURCES.IRS_SUCESIONES} />
            <Cite source={SOURCES.TAXES_FOR_EXPATS} /> and in Costa Rica.
            <Cite source={SOURCES.LEY_10381} />
            <Cite source={SOURCES.EXPEDIENTE_25796} /> Some local platforms
            offer Treasury bonds.
            <Cite source={SOURCES.FINANCIERO_APPS} />
          </>
        }
      >
        <CompareTable
          caption='US Treasury bonds held directly, a Treasury bill ETF and an aggregate bond ETF, compared by yield, taxes, estate tax, getting out before the term, access and issuer'
          rowHeader='Criterion'
          columns={FOREIGN_MENU_COLUMNS}
          rows={FOREIGN_MENU_ROWS}
        />
      </FigureFrame>
      <Callout tone='tico' title='The tax depends on where the interest arises'>
        <p>
          As of {facts.asOf}, an individual resident in Costa Rica pays no tax
          here on foreign-source interest: since Ley 10381, Costa Rican source
          is defined by the place where the income is generated.
          <Cite source={SOURCES.LEY_10381} /> Bill 25.796 would tax that income
          at 15%; as of that date it was still in the Comisión de Asuntos
          Hacendarios (the legislature’s finance committee), with no committee
          report.
          <Cite source={SOURCES.EXPEDIENTE_25796} />
          <Cite source={SOURCES.KPMG_25796} />
          <Cite source={SOURCES.NACION_25796} />
        </p>
        <p>
          In the United States, the interest on Treasury bonds that a
          nonresident collects is free of withholding if the broker has their
          W-8BEN form.
          <Cite source={SOURCES.IRS_INTERES_EXENTO} />
          <Cite source={SOURCES.IRS_PUB_515} /> A bond ETF domiciled there is
          different: the broker withholds 30% of what the fund distributes,
          except for the part the fund designates as interest-related dividends.
          <Cite source={SOURCES.IRS_NO_RESIDENTES} />
          <Cite source={SOURCES.IRS_PUB_515} /> Costa Rica has no tax treaty
          with the United States that lowers that 30%.
          <Cite source={SOURCES.IRS_TRATADOS} /> In addition, the shares of that
          ETF count for US estate tax; Treasury bonds held directly do not.
          <Cite source={SOURCES.IRS_SUCESIONES} />
          <Cite source={SOURCES.TAXES_FOR_EXPATS} /> Confirm your case with a
          tax professional.
        </p>
      </Callout>
      <Prose>
        <p>
          To compare an option from here with one from abroad, you have to
          subtract taxes and costs on both sides. A 3-month Treasury bill
          yielded {facts.bill} as of {facts.billDate},
          <Cite source={SOURCES.FRED_TREASURY} /> and a dollar CDP at the same
          term {facts.cdpShort} on average in September 2026.
          <Cite source={SOURCES.BCCR_IMCE} /> To reach the bill, the money has
          to leave the country and come back.
        </p>
      </Prose>
      <AfterTaxLab />
    </LessonSection>
  )
}
