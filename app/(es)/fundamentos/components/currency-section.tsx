import { CurrencyLab } from '@/app/(es)/fundamentos/components/currency-lab'
import { SOURCES, TERMS } from '@/app/(es)/fundamentos/constants'
import { currencyFacts } from '@/app/(es)/fundamentos/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CurrencySection = () => {
  const facts = currencyFacts()

  return (
    <LessonSection
      id='moneda'
      title='El dólar también es un riesgo si usted gasta en colones'
    >
      <Prose>
        <p>
          El <Term term={TERMS.TIPO_DE_CAMBIO}>tipo de cambio</Term> se forma en{' '}
          <Term term={TERMS.MONEX}>Monex</Term>, el mercado del Banco Central
          donde las entidades financieras compran y venden dólares. Costa Rica
          tiene un régimen de flotación administrada: el precio sale de la
          oferta y la demanda, y el Banco Central puede intervenir para frenar
          movimientos bruscos sin comprometerse con un nivel.
          <Cite source={SOURCES.TC_REGIMEN} />
        </p>
        <p>
          En pocos años el dólar se movió mucho, en las dos direcciones. En 2018
          pasó de {facts.start2018} a {facts.end2018} en Monex, casi 7% más.
          <Cite source={SOURCES.TC_DELFINO_2018} /> Cerró 2021 en{' '}
          {facts.end2021}, el {facts.peakDate} llegó a {facts.peak}, su máximo,
          y al cierre de 2022 estaba en {facts.end2022}, {facts.fall2022} menos
          que un año antes.
          <Cite source={SOURCES.TC_EL_FINANCIERO_2022} /> Terminó 2023 en{' '}
          {facts.end2023}
          <Cite source={SOURCES.TC_EL_FINANCIERO_2023} /> y empezó 2026 en{' '}
          {facts.start2026}.
          <Cite source={SOURCES.TC_OBSERVADOR_2026} /> El {facts.lowDate} marcó{' '}
          {facts.low}, el nivel más bajo desde que empezó la serie, el{' '}
          {facts.seriesStart}.
          <Cite source={SOURCES.TC_LA_NACION_2026} />
        </p>
        <p>
          Para quien gana y gasta en colones, ese movimiento pesa tanto como
          cualquier rendimiento. Quien cambió {facts.exampleAmount} a dólares en
          el máximo de junio de 2022 recibió {facts.exampleDollars}. Al precio
          del {facts.lowDate}, esos dólares valían {facts.exampleBack}:{' '}
          {facts.exampleLoss} menos, sin contar intereses ni el diferencial de
          la ventanilla.
        </p>
        <p>
          Ese diferencial es otro costo. El sábado {facts.counterDate}, los
          bancos compraban el dólar a {facts.counterBuy} o menos, y el BCR y el
          Banco Nacional lo vendían a {facts.counterSell}.
          <Cite source={SOURCES.TC_LA_NACION_2026} /> Quien compra dólares y los
          vuelve a vender de inmediato pierde {facts.spread} por dólar,{' '}
          {facts.spreadShare} del precio.
        </p>
        <p>
          En {facts.ratesPeriod}, además, los depósitos a un año se pactaron en
          promedio a {facts.deposit12mColones} en colones y a{' '}
          {facts.deposit12mDollars} en dólares. Aun así, una parte grande del
          ahorro sigue en dólares: ese mes, los depósitos en colones eran{' '}
          {facts.wealthColones} de la riqueza financiera del sector privado, y
          los depósitos en moneda extranjera, {facts.wealthForeign}.
          <Cite source={SOURCES.BCCR_IMCE} />
        </p>
      </Prose>
      <CurrencyLab />
      <Callout tone='tico' title='Salario en colones, ahorro en dólares'>
        <p>
          Si sus gastos son en colones, un ahorro en dólares sube y baja con el
          tipo de cambio. Ganó en colones cuando el dólar subió, como en 2018 o
          en la primera mitad de 2022, y perdió cuando el colón se fortaleció,
          de mediados de 2022 a 2026. Cuando el gasto es en dólares, como una
          deuda, un viaje o estudios en el exterior, ahorrar en dólares quita
          ese riesgo en vez de agregarlo.
        </p>
      </Callout>
    </LessonSection>
  )
}
