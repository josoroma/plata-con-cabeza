import { CurveExplorer } from '@/app/(es)/bonos/components/curve-explorer'
import { SOURCES, TERMS } from '@/app/(es)/bonos/constants'
import { curveFacts } from '@/app/(es)/bonos/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CurveSection = () => {
  const facts = curveFacts()

  return (
    <LessonSection
      id='curva'
      title='El banco central fija la tasa corta; el mercado, las demás'
    >
      <Prose>
        <p>
          La{' '}
          <Term term={TERMS.CURVA_DE_RENDIMIENTOS}>curva de rendimientos</Term>{' '}
          ordena las tasas de un mismo emisor del plazo más corto al más largo.
          Lo normal es que suba hacia la derecha: quien presta a 10 años deja la
          plata comprometida más tiempo y pide más que quien presta a 3 meses.
        </p>
        <p>
          El banco central controla solo el extremo corto. La Reserva Federal
          fija un rango para la tasa a la que los bancos de Estados Unidos se
          prestan de un día para otro. Ese rango estuvo entre {facts.troughLow}{' '}
          y {facts.troughHigh} desde diciembre de 2025, y desde el{' '}
          {facts.fedSince} está entre {facts.fedLow} y {facts.fedHigh}.
          <Cite source={SOURCES.FED_OPEN_MARKET} /> En su reunión del 28 de
          octubre, la Reserva Federal lo mantuvo.
          <Cite source={SOURCES.FOMC_OCT_2026} /> Los demás plazos los fija el
          mercado al comprar y vender bonos, según lo que espera de esa tasa
          corta y de la inflación en los años siguientes. Al {facts.latestDate},
          la letra del Tesoro a 3 meses rendía {facts.bill} y el bono a 10 años,{' '}
          {facts.tenYear}.
          <Cite source={SOURCES.FRED_TREASURY} />
        </p>
      </Prose>
      <CurveExplorer />
      <Prose>
        <p>
          Cuando los plazos cortos rinden más que los largos, la curva está
          invertida. Pasó al cierre de 2022 y de 2023, después de que la Reserva
          Federal subiera su tasa desde casi cero hasta un rango de{' '}
          {facts.peakLow} a {facts.peakHigh} en julio de 2023.
          <Cite source={SOURCES.FED_OPEN_MARKET} /> En esos meses, una letra a 3
          meses pagaba más que un bono a 10 años.
        </p>
        <p>
          En Costa Rica, el Banco Central fija la{' '}
          <Term term={TERMS.TPM}>Tasa de Política Monetaria</Term>. La subió de{' '}
          {facts.tpmStart2021} en diciembre de 2021 a {facts.tpmPeak} en octubre
          de 2022,
          <Cite source={SOURCES.NACION_TPM_2024} /> y el 26 de noviembre de 2026
          la bajó de {facts.tpmBefore} a {facts.tpm}, con una meta de inflación
          de {facts.target}.
          <Cite source={SOURCES.BCCR_TPM} /> La inflación interanual de octubre
          de 2026 fue {facts.crInflation}.
          <Cite source={SOURCES.INFLACION_OCT_2026} />
        </p>
        <p>
          Las tasas de los CDP siguen a la TPM con atraso. La{' '}
          <Term term={TERMS.TBP}>Tasa Básica Pasiva</Term>, el promedio de lo
          que pagan las entidades por los depósitos en colones, estaba en{' '}
          {facts.tbp} a finales de setiembre de 2026,
          <Cite source={SOURCES.BCCR_IMCE} /> y suele tardar unos seis meses en
          reflejar un cambio de la TPM.
          <Cite source={SOURCES.DELFINO_TPM_NOV_2026} />
        </p>
      </Prose>
    </LessonSection>
  )
}
