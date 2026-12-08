import { DurationShock } from '@/app/(es)/bonos/components/duration-shock'
import { SOURCES, TERMS } from '@/app/(es)/bonos/constants'
import { durationFacts, fundChart } from '@/app/(es)/bonos/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const DurationSection = () => {
  const facts = durationFacts()
  const chart = fundChart()

  return (
    <LessonSection
      id='duracion'
      title='La duración mide cuánto se mueve el precio'
    >
      <Prose>
        <p>
          La <Term term={TERMS.DURACION}>duración</Term> resume en un número
          cuánto reacciona el precio de un bono a la tasa. Se mide en años: es
          el plazo promedio en que el bono devuelve la plata, con cada pago
          ponderado por su valor de hoy. Para estimar el precio se usa una
          variante, la duración modificada: si la tasa sube un punto porcentual,
          el precio baja cerca de 1% por cada año de duración modificada.
          <Cite source={SOURCES.WIKIPEDIA_DURATION} /> Con una duración de 7
          años, un punto de alza le quita alrededor de 7% al precio.
        </p>
        <p>
          Dos cosas alargan la duración: más años al vencimiento y un cupón más
          bajo, porque con un cupón bajo casi toda la plata llega al final.
          Comprado a la par, un bono a 10 años con cupón de 5% tiene una
          duración modificada de {facts.modHigh}; con cupón de 1,5%, de{' '}
          {facts.modLow}.
        </p>
        <p>
          El bono del Tesoro de Estados Unidos a 10 años rendía{' '}
          {facts.tenYearStart} el 31 de diciembre de 2021 y {facts.tenYearEnd}{' '}
          un año después, y el de 2 años pasó de {facts.twoYearStart} a{' '}
          {facts.twoYearEnd}.
          <Cite source={SOURCES.FRED_TREASURY} /> En ese año, la Reserva Federal
          subió su tasa siete veces.
          <Cite source={SOURCES.FED_OPEN_MARKET} /> El bono a 10 años perdió{' '}
          {facts.tenYearLoss}, contando sus intereses.
          <Cite source={SOURCES.DAMODARAN} /> El índice agregado de bonos de
          Estados Unidos perdió {facts.aggregateLoss}, el peor año de una serie
          que empieza en 1990; el siguiente peor había sido 1994, con una baja
          de {facts.aggregate1994}.
          <Cite source={SOURCES.NOVEL_INVESTOR} />
        </p>
        <p>
          Un bono a 10 años comprado a la par a finales de 2021, con cupón de{' '}
          {facts.coupon2022}, un año después era un bono a {facts.yearsLeft2022}{' '}
          años en un mercado que pedía cerca de {facts.tenYearEnd}. Su precio:{' '}
          {facts.price2022} por cada 100, {facts.priceLoss2022} menos.
        </p>
      </Prose>
      <DurationShock />
      <Prose>
        <p>
          Si usted conserva un bono hasta el vencimiento y el emisor paga,
          recibe los 100 del valor facial: la caída de precio en el camino no
          cambia lo que cobra al final, aunque la inflación sí puede restarle
          valor. Un fondo de bonos no vence nunca. Vende los bonos que se
          acortan y compra otros para mantener su duración, así que su precio no
          tiene una fecha en la que deba volver a donde estaba. Un fondo
          agregado de bonos de Estados Unidos (BND) cayó {facts.fundFall} entre
          agosto de 2020 y octubre de 2022, con los intereses reinvertidos, y al
          30 de noviembre de 2026 no había vuelto a ese máximo.
          <Cite source={SOURCES.LAZY_BND} /> A cambio, el fondo compra los bonos
          nuevos a las tasas nuevas, y cuando estas suben, también suben los
          intereses que cobra.
        </p>
        <p>
          En 2026 pasó algo parecido, en pequeño. Del 31 de diciembre de 2025 al
          3 de diciembre de 2026, el rendimiento del bono del Tesoro a 10 años
          subió de {facts.tenYearEnd2025} a {facts.tenYearLatest},{' '}
          {facts.rise2026} más.
          <Cite source={SOURCES.FRED_TREASURY} /> Los fondos con más duración
          terminaron más abajo.
        </p>
      </Prose>
      <FigureFrame
        title='Cinco fondos de bonos en 2026, de menor a mayor duración'
        caption={
          <>
            Rendimiento en dólares del 1 de enero al 3 de diciembre de 2026,
            según el valor de los activos de cada fondo. Duración efectiva:{' '}
            {facts.durations}. AGG reúne bonos de Estados Unidos con grado de
            inversión; los otros cuatro, bonos del Tesoro.
            <Cite source={SOURCES.ISHARES_SGOV} />
            <Cite source={SOURCES.ISHARES_SHY} />
            <Cite source={SOURCES.ISHARES_AGG} />
            <Cite source={SOURCES.ISHARES_IEF} />
            <Cite source={SOURCES.ISHARES_TLT} />
          </>
        }
      >
        <BarsChart
          label={chart.label}
          data={chart.data}
          series={chart.series}
          xKey='fund'
          yFormat='percent'
        />
      </FigureFrame>
      <Callout tone='cuidado' title='Seguro de pago no es seguro de precio'>
        <p>
          Un fondo de bonos del Tesoro de Estados Unidos casi no tiene riesgo de
          impago, pero sí riesgo de precio. {facts.longFund} tenía una duración
          de {facts.longDuration} al 3 de diciembre de 2026:
          <Cite source={SOURCES.ISHARES_TLT} /> si las tasas suben un punto, su
          precio cae cerca de {facts.longRule}. Quien guarda ahí la plata que va
          a necesitar en un año puede tener que vender justo después de un alza.
          Si la plata tiene fecha, compare esa fecha con la duración de lo que
          compra.
        </p>
      </Callout>
    </LessonSection>
  )
}
