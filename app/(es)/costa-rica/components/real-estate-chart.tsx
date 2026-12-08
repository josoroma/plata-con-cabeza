import {
  REAL_ESTATE_DATA,
  REAL_ESTATE_SERIES,
  SOURCES,
} from '@/app/(es)/costa-rica/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const RealEstateChart = () => (
  <FigureFrame
    title='Lo que vale una participación en libros y lo que pagan por ella'
    caption={
      <>
        Fondo inmobiliario no diversificado de BCR SAFI, en dólares por
        participación. El valor en libros pasó de $1 008 a $1 221 cuando BCR
        SAFI le recompró al fondo el Parque Empresarial del Pacífico, el 27 de
        octubre de 2026; en bolsa, la participación seguía a $600. Es el caso de
        un solo fondo.
        <Cite source={SOURCES.NACION_BCR_SAFI_2026} />
      </>
    }
  >
    <BarsChart
      label='Gráfico de barras: valor en libros de una participación antes y después de la recompra, 1 008 y 1 221 dólares, y precio de mercado, 600 dólares'
      data={REAL_ESTATE_DATA}
      series={REAL_ESTATE_SERIES}
      xKey='punto'
      yFormat='dollars'
      size='sm'
    />
  </FigureFrame>
)
