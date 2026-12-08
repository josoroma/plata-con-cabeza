import { BalanceTable } from '@/app/(es)/portafolio/components/balance-table'
import { CurrencyLens } from '@/app/(es)/portafolio/components/currency-lens'
import { SOURCES, TERMS } from '@/app/(es)/portafolio/constants'
import { balanceFacts } from '@/app/(es)/portafolio/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const BalanceSection = () => {
  const facts = balanceFacts()

  return (
    <LessonSection
      id='balance'
      title='Usted ya tiene un portafolio y vive en colones'
    >
      <Prose>
        <p>
          Quien trabaja con salario en Costa Rica ya invierte, aunque nunca haya
          comprado una acción. Al <Term term={TERMS.ROP}>ROP</Term> va{' '}
          {facts.ropContribution} del salario cada mes: {facts.ropWorker} lo
          pone el trabajador y {facts.ropEmployer}, el patrono.
          <Cite source={SOURCES.ROP_LA_NACION} /> Las operadoras cobran{' '}
          {facts.ropFee} al año sobre el saldo.
          <Cite source={SOURCES.ROP_COMISION} /> En los diez años al{' '}
          {facts.ropAsOf}, el ROP del sistema rindió en promedio{' '}
          {facts.ropTenYears} anual, en colones y en términos nominales.
          <Cite source={SOURCES.ROP_RENDIMIENTOS} />
        </p>
        <p>
          Ese fondo ya es una mezcla. En enero de 2026, el ROP de Popular
          Pensiones tenía {facts.popularLocal} en títulos del sector público
          costarricense y {facts.popularAbroad} en instrumentos internacionales.
          <Cite source={SOURCES.ROP_RENDIMIENTOS} /> A eso se suman la pensión
          de la Caja, la casa, el salario y las deudas, cada uno con su moneda y
          su riesgo.
        </p>
      </Prose>
      <BalanceTable />
      <Prose>
        <p>
          La moneda de la meta también cuenta. Si la plata se va a gastar en
          colones, el resultado que importa es el que queda al volver a colones,
          y el tipo de cambio se mueve en las dos direcciones. En 2018, el dólar
          subió de {facts.rate2018From} a {facts.rate2018To}, cerca de{' '}
          {facts.rate2018Rise}.
          <Cite source={SOURCES.TC_DELFINO_2018} /> El {facts.ratePeakDate}{' '}
          llegó a {facts.ratePeak} en MONEX y cerró 2022 en {facts.rateEnd2022}.
          <Cite source={SOURCES.TC_EL_FINANCIERO_2022} /> Para el{' '}
          {facts.rateStart2026Date} había bajado a {facts.rateStart2026}, y el{' '}
          {facts.rateRecentDate} quedó en {facts.rateRecent}:{' '}
          {facts.rateFallFromPeak} menos que en el máximo de 2022.
          <Cite source={SOURCES.TC_OBSERVADOR_2026} />
        </p>
        <p>
          De {facts.lensFrom} a {facts.lensTo}, el S&amp;P 500 con dividendos
          ganó {facts.sharesRecent} en dólares.
          <Cite source={SOURCES.SP500_TR} /> Para quien compró los dólares al
          cierre de 2022 y los cambió de vuelta el {facts.rateStart2026Date}, la
          ganancia en colones fue de {facts.sharesRecentInColones}.
        </p>
      </Prose>
      <CurrencyLens />
      <Prose>
        <p>
          Con las deudas pasa lo mismo al revés. Si el salario es en colones y
          la deuda en dólares, la cuota en colones sube cuando el dólar se
          encarece y baja cuando se abarata, como en 2026. Durante ese año, en
          promedio {facts.creditInDollars} del crédito al sector privado estaba
          en moneda extranjera.
          <Cite source={SOURCES.BCCR_IMCE} />
        </p>
      </Prose>
      <Callout tone='tico' title='La pensión voluntaria tiene reglas propias'>
        Al {facts.reviewed}, el artículo 71 de la Ley 7983 libera del impuesto
        sobre la renta y de las cargas sociales los aportes de una persona
        asalariada a una pensión voluntaria, hasta {facts.voluntaryExempt} de su
        ingreso bruto mensual. El retiro sin devolver ese beneficio es posible
        desde los {facts.voluntaryAge} años y con al menos{' '}
        {facts.voluntaryMonths} meses en el plan; retirar antes obliga a
        devolverle al Estado los beneficios fiscales.
        <Cite source={SOURCES.BAC_PENSION_VOLUNTARIA} /> En enero de 2026, los
        fondos voluntarios en colones cobraban {facts.voluntaryFee} al año sobre
        el saldo, frente a {facts.ropFee} del ROP.
        <Cite source={SOURCES.ROP_RENDIMIENTOS} /> Confirme su caso con un
        profesional antes de decidir.
      </Callout>
    </LessonSection>
  )
}
