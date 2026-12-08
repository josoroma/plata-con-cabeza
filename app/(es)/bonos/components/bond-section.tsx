import { SOURCES, TERMS } from '@/app/(es)/bonos/constants'
import { bondFacts, cashflowChart } from '@/app/(es)/bonos/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const BondSection = () => {
  const facts = bondFacts()
  const chart = cashflowChart()

  return (
    <LessonSection id='bono' title='Un bono es un préstamo con calendario'>
      <Prose>
        <p>
          Quien compra un <Term term={TERMS.BONO}>bono</Term> le presta plata a
          un gobierno, a un banco o a una empresa: el{' '}
          <Term term={TERMS.EMISOR}>emisor</Term>. A cambio recibe intereses en
          fechas fijas y, el día del{' '}
          <Term term={TERMS.VENCIMIENTO}>vencimiento</Term>, la devolución del{' '}
          <Term term={TERMS.VALOR_FACIAL}>valor facial</Term>. Los intereses se
          pactan como un porcentaje anual de ese valor y se llaman{' '}
          <Term term={TERMS.CUPON}>cupón</Term>.
        </p>
        <p>
          Por eso los bonos son <Term term={TERMS.RENTA_FIJA}>renta fija</Term>:
          el calendario de pagos queda escrito desde el primer día. Lo fijo es
          lo que el emisor promete pagar. El precio al que usted puede vender el
          bono antes del vencimiento cambia todos los días.
        </p>
      </Prose>
      <FigureFrame
        title={`Un bono de ${facts.face} al ${facts.coupon} por ${facts.years} años`}
        caption={`Bono inventado que paga ${facts.payment} de cupón cada seis meses; el eje muestra los años desde la compra. Entrega ${facts.total} en total: ${facts.interest} de intereses y, el último día, los ${facts.face} del principal.`}
      >
        <BarsChart
          label={chart.label}
          data={chart.data}
          series={chart.series}
          xKey='payment'
          yFormat='dollars'
          stacked
        />
        <SeriesLegend series={chart.series} />
      </FigureFrame>
      <Prose>
        <p>
          En Costa Rica, el pariente más cercano del bono es el{' '}
          <Term term={TERMS.CDP}>CDP</Term>. También tiene un emisor (el banco,
          la cooperativa, la financiera o la mutual), un monto, una tasa pactada
          y una fecha de vencimiento. En setiembre de 2026, un CDP a 12 meses
          pagaba en promedio {facts.cdpColones} en colones y {facts.cdpDollars}{' '}
          en dólares, antes de impuestos.
          <Cite source={SOURCES.BCCR_IMCE} />
        </p>
        <p>
          La diferencia está en la salida. Un bono se puede vender a otro
          inversionista antes del vencimiento, al precio de ese día. Un CDP por
          lo general hay que esperarlo: algunas entidades no permiten cancelarlo
          antes y otras cobran una penalidad.
          <Cite source={SOURCES.CDP_LA_NACION} />
        </p>
        <p>
          Si usted cotiza para el ROP, ya tiene un pie en este mercado: al
          cierre de 2025, {facts.pensionPublic} de los activos del sistema de
          pensiones estaba invertido en el sector público.
          <Cite source={SOURCES.DELFINO_SUPERINTENDENCIAS} />
        </p>
      </Prose>
    </LessonSection>
  )
}
