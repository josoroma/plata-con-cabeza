import { CurveExplorer } from '@/app/en/bonos/components/curve-explorer'
import { SOURCES, TERMS } from '@/app/en/bonos/constants'
import { curveFacts } from '@/app/en/bonos/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CurveSection = () => {
  const facts = curveFacts()

  return (
    <LessonSection
      id='curva'
      title='The central bank sets the short rate; the market sets the rest'
    >
      <Prose>
        <p>
          The <Term term={TERMS.CURVA_DE_RENDIMIENTOS}>yield curve</Term> lines
          up the rates of one issuer from the shortest maturity to the longest.
          Normally it slopes up to the right: someone who lends for 10 years
          ties up the money for longer and asks for more than someone who lends
          for 3 months.
        </p>
        <p>
          The central bank controls only the short end. The Federal Reserve sets
          a range for the rate at which US banks lend to each other overnight.
          That range was {facts.troughLow} to {facts.troughHigh} from December
          2025, and since {facts.fedSince} it has been {facts.fedLow} to{' '}
          {facts.fedHigh}.
          <Cite source={SOURCES.FED_OPEN_MARKET} /> At its October 28 meeting,
          the Federal Reserve left it unchanged.
          <Cite source={SOURCES.FOMC_OCT_2026} /> The market sets the other
          maturities by buying and selling bonds, according to what it expects
          of that short rate and of inflation in the years ahead. As of{' '}
          {facts.latestDate}, the 3-month Treasury bill yielded {facts.bill} and
          the 10-year bond {facts.tenYear}.
          <Cite source={SOURCES.FRED_TREASURY} />
        </p>
      </Prose>
      <CurveExplorer />
      <Prose>
        <p>
          When short maturities yield more than long ones, the curve is
          inverted. It happened at the end of 2022 and of 2023, after the
          Federal Reserve raised its rate from almost zero to a range of{' '}
          {facts.peakLow} to {facts.peakHigh} in July 2023.
          <Cite source={SOURCES.FED_OPEN_MARKET} /> In those months, a 3-month
          bill paid more than a 10-year bond.
        </p>
        <p>
          In Costa Rica, the Banco Central de Costa Rica (BCCR) sets the{' '}
          <Term term={TERMS.TPM}>monetary policy rate</Term> (Tasa de Política
          Monetaria, or TPM). It raised it from {facts.tpmStart2021} in December
          2021 to {facts.tpmPeak} in October 2022,
          <Cite source={SOURCES.NACION_TPM_2024} /> and on November 26, 2026 it
          cut it from {facts.tpmBefore} to {facts.tpm}, with an inflation target
          of {facts.target}.
          <Cite source={SOURCES.BCCR_TPM} /> Year-on-year inflation in October
          2026 was {facts.crInflation}.
          <Cite source={SOURCES.INFLACION_OCT_2026} />
        </p>
        <p>
          CDP rates follow the TPM with a lag. The{' '}
          <Term term={TERMS.TBP}>Tasa Básica Pasiva</Term> (TBP), the average of
          what entities pay on colón deposits, stood at {facts.tbp} at the end
          of September 2026,
          <Cite source={SOURCES.BCCR_IMCE} /> and it usually takes about six
          months to reflect a change in the TPM.
          <Cite source={SOURCES.DELFINO_TPM_NOV_2026} />
        </p>
      </Prose>
    </LessonSection>
  )
}
