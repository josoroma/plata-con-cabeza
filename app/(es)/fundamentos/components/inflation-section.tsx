import { InflationChart } from '@/app/(es)/fundamentos/components/inflation-chart'
import { PurchasingPowerLab } from '@/app/(es)/fundamentos/components/purchasing-power-lab'
import { SOURCES, TERMS } from '@/app/(es)/fundamentos/constants'
import { inflationFacts } from '@/app/(es)/fundamentos/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const InflationSection = () => {
  const facts = inflationFacts()

  return (
    <LessonSection
      id='inflacion'
      title='Con inflación, la plata quieta compra menos'
    >
      <Prose>
        <p>
          Un ahorro vale por lo que permite comprar. Cuando los precios suben en
          general hay <Term term={TERMS.INFLACION}>inflación</Term>, y la misma
          suma de colones alcanza para menos: pierde{' '}
          <Term term={TERMS.PODER_DE_COMPRA}>poder de compra</Term>. El saldo de
          la cuenta sigue igual; lo que cambia es lo que ese saldo paga en el
          súper, en el alquiler o en el marchamo.
        </p>
        <p>
          El Banco Central busca una inflación de {facts.target} al año, con un
          margen de un punto porcentual hacia arriba o hacia abajo: entre{' '}
          {facts.targetLow} y {facts.targetHigh}.
          <Cite source={SOURCES.NACION_TPM_2026} /> En los últimos años el país
          se salió de ese rango por los dos lados. En diciembre de 2022 los
          precios habían subido {facts.dic2022} en doce meses, así que una suma
          guardada sin intereses durante ese año terminó comprando{' '}
          {facts.lost2022} menos.
          <Cite source={SOURCES.INFLACION_2022} /> En 2023 y en 2025 los precios
          bajaron ({facts.dic2023} y {facts.dic2025}), en 2024 subieron{' '}
          {facts.dic2024} y en octubre de 2026 la variación en doce meses fue{' '}
          {facts.oct2026}.
          <Cite source={SOURCES.INFLACION_2023} />
          <Cite source={SOURCES.INFLACION_2024} />
          <Cite source={SOURCES.INFLACION_2025} />
          <Cite source={SOURCES.EYN_INFLACION} />
        </p>
      </Prose>
      <InflationChart />
      <Prose>
        <p>
          Aun una inflación baja se acumula. Con {facts.target} al año, la meta
          del Banco Central, {facts.exampleAmount} guardados{' '}
          {facts.exampleYears} sin intereses compran al final lo que hoy se
          compra con {facts.exampleBuys}: {facts.exampleLoss} menos, cerca de la
          cuarta parte. Pruebe con la inflación de 2022 o con una cuenta que
          pague intereses.
        </p>
      </Prose>
      <PurchasingPowerLab />
      <Prose>
        <p>
          Lo que protege el poder de compra es el{' '}
          <Term term={TERMS.RENDIMIENTO_REAL}>rendimiento real</Term>, lo que
          queda del interés después de descontar la inflación. En{' '}
          {facts.ratesPeriod}, los depósitos a un año en colones se pactaron en
          promedio a {facts.deposit12m} anual, antes de impuestos.
          <Cite source={SOURCES.BCCR_IMCE} /> Con la inflación de octubre, eso
          daba un rendimiento real cercano a {facts.realNow}. Si la inflación
          volviera a la meta de {facts.target}, el mismo depósito rendiría en
          términos reales {facts.realAtTarget}.
        </p>
        <p>
          Quien ahorró en dólares y gasta en colones también perdió poder de
          compra en estos años, por otra vía. El {facts.peakDate} el dólar llegó
          a {facts.peak}, su precio más alto; el {facts.lowDate} marcó{' '}
          {facts.low}.
          <Cite source={SOURCES.TC_EL_FINANCIERO_2022} />
          <Cite source={SOURCES.TC_LA_NACION_2026} /> Un dólar comprado en ese
          máximo alcanzaba al final para {facts.dollarLoss} menos de gastos en
          colones.
        </p>
      </Prose>
    </LessonSection>
  )
}
