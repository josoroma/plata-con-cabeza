import { InflationLab } from '@/app/(es)/bonos/components/inflation-lab'
import { SOURCES, TERMS } from '@/app/(es)/bonos/constants'
import { inflationFacts, stockFallChart } from '@/app/(es)/bonos/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const InflationSection = () => {
  const facts = inflationFacts()
  const chart = stockFallChart()

  return (
    <LessonSection
      id='inflacion'
      title='El bono común no protege de la inflación'
    >
      <Prose>
        <p>
          Junto a las acciones, los bonos de buena calidad suelen hacer de
          amortiguador. De {facts.firstYear} a {facts.lastYear}, el S&amp;P 500
          cerró {facts.fallCount} años en negativo, y en {facts.upCount} de
          ellos el índice de bonos de Estados Unidos terminó en positivo, aunque
          en {facts.flattestYear} apenas ganó {facts.flattestReturn}.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.NOVEL_INVESTOR} /> La excepción fue{' '}
          {facts.exceptionYear}: la inflación de Estados Unidos llegó a{' '}
          {facts.exceptionCpi} de diciembre a diciembre,
          <Cite source={SOURCES.FRED_CPI} /> las tasas subieron y las acciones y
          los bonos cayeron juntos. Cuánto poner en cada uno es el tema de la
          lección 6.
        </p>
      </Prose>
      <FigureFrame
        title='Los años en que cayó el S&P 500'
        caption={
          <>
            Rendimiento total de cada año calendario, en dólares, con dividendos
            e intereses: S&amp;P 500
            <Cite source={SOURCES.SP500_TR} /> e índice Bloomberg US Aggregate,
            de bonos con grado de inversión.
            <Cite source={SOURCES.NOVEL_INVESTOR} />
          </>
        }
      >
        <BarsChart
          label={chart.label}
          data={chart.data}
          series={chart.series}
          xKey='year'
          yFormat='percent'
        />
        <SeriesLegend series={chart.series} />
      </FigureFrame>
      <Prose>
        <p>
          Un bono común promete una cantidad fija de dólares o de colones. Si la
          inflación sube, esa cantidad compra menos, y los bonos nuevos tienen
          que pagar más para compensar, lo que baja el precio de los que ya
          existen. Lo que de verdad gana un ahorro es su{' '}
          <Term term={TERMS.RENDIMIENTO_REAL}>rendimiento real</Term>, el que
          queda después de la inflación.
        </p>
        <p>
          Los{' '}
          <Term term={TERMS.BONO_INDEXADO}>bonos indexados a la inflación</Term>{' '}
          ajustan su principal con un índice de precios, así que pagan una tasa
          real más la inflación que ocurra. Al {facts.date}, el TIPS a 10 años
          rendía {facts.tips} sobre la inflación y el bono corriente del mismo
          plazo, {facts.nominal}.
          <Cite source={SOURCES.FRED_REAL_AND_CREDIT} />
          <Cite source={SOURCES.FRED_TREASURY} /> La diferencia,{' '}
          {facts.breakeven}, es la{' '}
          <Term term={TERMS.INFLACION_DE_EQUILIBRIO}>
            inflación de equilibrio
          </Term>
          : si la inflación promedio de los próximos 10 años la supera, el TIPS
          termina rindiendo más. A finales de 2021, el mismo TIPS rendía{' '}
          {facts.tipsEnd2021} real, y a finales de 2022, {facts.tipsEnd2022}.
          <Cite source={SOURCES.FRED_REAL_AND_CREDIT} />
        </p>
      </Prose>
      <InflationLab />
      <Prose>
        <p>
          En Costa Rica, Hacienda emite TUDES, bonos en Unidades de Desarrollo
          que siguen la inflación local. En agosto de 2026, los TUDES a más de
          1&nbsp;800 días rendían en promedio {facts.tudes} sobre la inflación,
          antes de impuestos,
          <Cite source={SOURCES.BCCR_IMCE} /> y la inflación interanual de
          octubre fue {facts.crInflation}.
          <Cite source={SOURCES.INFLACION_OCT_2026} /> En Estados Unidos, un
          fondo como TIP reúne TIPS de varios plazos. Al 3 de diciembre de 2026
          tenía un rendimiento real de {facts.tipReal} y una duración de{' '}
          {facts.tipDuration}, y en lo que iba del año había perdido{' '}
          {facts.tipLoss}: el ajuste por inflación no lo protege de las alzas de
          tasas.
          <Cite source={SOURCES.ISHARES_TIP} />
        </p>
      </Prose>
    </LessonSection>
  )
}
