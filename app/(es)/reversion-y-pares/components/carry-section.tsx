import Link from 'next/link'

import { CarryLab } from '@/app/(es)/reversion-y-pares/components/carry-lab'
import { SOURCES, TERMS } from '@/app/(es)/reversion-y-pares/constants'
import { costaRicaFacts } from '@/app/(es)/reversion-y-pares/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CarrySection = () => {
  const facts = costaRicaFacts()

  return (
    <LessonSection
      id='carry'
      title='El carry cobra la diferencia de tasas y carga el riesgo de cambio'
    >
      <Prose>
        <p>
          El <Term term={TERMS.CARRY}>carry</Term> es lo que rinde un activo si
          su precio no cambia: el interés de una moneda, el dividendo de una
          acción, lo que se gana al renovar un contrato de futuros. Una
          estrategia de carry (carry trade) compra lo que más carry paga y se
          financia con lo que menos paga. Koijen, Moskowitz, Pedersen y Vrugt
          mostraron que el carry predijo rendimientos en acciones y bonos de
          varios países, monedas, materias primas, bonos del Tesoro de Estados
          Unidos, crédito y opciones sobre índices.
          <Cite source={SOURCES.KOIJEN_2013} />
        </p>
        <p>
          Para comparar estrategias con riesgos distintos, los autores usaron la
          razón de Sharpe, que divide el rendimiento por encima de la tasa sin
          riesgo entre su volatilidad. Dentro de cada clase de activo, el carry
          tuvo en promedio una razón anual de 0,74, contra 0,21 de la exposición
          pasiva a esos mismos activos. Combinado entre todas las clases, llegó
          a 1,10, contra 0,47 de una cartera pasiva diversificada, en los datos
          del estudio, que llegan hasta setiembre de 2012. Los autores advierten
          que operar el carry cuesta más que mantener la posición pasiva.
          <Cite source={SOURCES.KOIJEN_2013} />
        </p>
        <p>
          Las tres peores caídas del carry global fueron de agosto de 1972 a
          setiembre de 1975, de marzo de 1980 a junio de 1982 y de agosto de
          2008 a febrero de 2009, todas durante recesiones mundiales. En esas
          caídas, el carry perdió a la vez en todas las clases de activo y le
          fue peor que a la exposición pasiva.
          <Cite source={SOURCES.KOIJEN_2013} />
        </p>
        <p>
          En monedas, la pérdida llega de golpe. Brunnermeier, Nagel y Pedersen
          encontraron que, frente a las monedas de tasa baja, las de tasa alta
          sufren más caídas bruscas que subidas bruscas, porque las posiciones
          de carry se deshacen de repente cuando bajan el apetito por riesgo y
          la facilidad para conseguir financiamiento.
          <Cite source={SOURCES.BRUNNERMEIER_2008} />
        </p>
        <p>
          A inicios de agosto de 2024 pasó algo así. Un dato débil de la
          economía de Estados Unidos movió los mercados, y el desarme de
          posiciones apalancadas en acciones y monedas amplificó la reacción. El
          carry de monedas sufrió por el recorte de deudas y por los márgenes
          más altos que pidieron los intermediarios. El Banco de Pagos
          Internacionales estimó, de forma aproximada, que las posiciones de
          carry financiadas en yenes sumaban unos 40 billones de yenes, cerca de
          $250 000 millones, y advirtió que la cifra probablemente se quedaba
          corta.
          <Cite source={SOURCES.BIS_2024} /> El 5 de agosto, el índice Nikkei
          225 de la bolsa de Tokio cayó cerca de 12%, su peor día desde octubre
          de 1987, y al día siguiente tuvo su mayor subida desde 2008.
          <Cite source={SOURCES.REUTERS_NIKKEI_2024} /> Según el mismo análisis
          del Banco de Pagos Internacionales, los mercados se estabilizaron
          rápido.
          <Cite source={SOURCES.BIS_2024} />
        </p>
        <p>
          En la bolsa de Estados Unidos hubo un ETF de carry de monedas, el
          Invesco DB G10 Currency Harvest Fund (DBV), que compraba las monedas
          de tasa más alta del G10, un grupo de diez monedas de países
          desarrollados, y vendía las de tasa más baja. Según un resumen de un
          suplemento de su prospecto ante la SEC, el fondo se liquidó en marzo
          de 2023.
          <Cite source={SOURCES.SEC_DBV_2023} />
        </p>
      </Prose>
      <Callout tone='tico' title='El carry de quien ahorra en Costa Rica'>
        <p>
          Al 6 de diciembre de 2026, la{' '}
          <Term term={TERMS.TPM}>Tasa de Política Monetaria</Term> del Banco
          Central de Costa Rica era {facts.tpm} desde el {facts.tpmSince},
          <Cite source={SOURCES.BCCR_TPM_2026_11} /> por debajo del rango de{' '}
          {facts.fedLow} a {facts.fedHigh} que la Reserva Federal de Estados
          Unidos tenía desde el {facts.fedSince}.
          <Cite source={SOURCES.FED_OPEN_MARKET} /> En los depósitos, la
          diferencia iba al revés: en setiembre de 2026, los de 360 a 539 días
          pagaban en promedio {facts.colonesDeposit} en colones y{' '}
          {facts.dollarsDeposit} en dólares, antes de impuestos.
          <Cite source={SOURCES.BCCR_IMCE_2026_10} /> A quien ahorra le toca el
          carry de esas tasas de depósito, no el de las tasas de los bancos
          centrales.
        </p>
        <p>
          Al 6 de diciembre de 2026, la{' '}
          <Term term={TERMS.RETENCION_EN_LA_FUENTE}>
            retención en la fuente
          </Term>{' '}
          sobre los intereses de un certificado de depósito a plazo era, por
          regla general, de {facts.withholding}.
          <Cite source={SOURCES.LEY_9635} />
          <Cite source={SOURCES.BAC_CDP} /> Con esas tasas y esa retención, un
          año de depósito en colones deja más colones que uno en dólares, salvo
          que el dólar suba más de {facts.breakEven} en el año. Confirme su caso
          con un profesional tributario.
        </p>
        <p>
          El{' '}
          <Term term={TERMS.PREMIO_POR_AHORRAR_EN_COLONES}>
            premio por ahorrar en colones
          </Term>
          , que presenta la lección{' '}
          <Link href='/costa-rica'>Invertir desde Costa Rica</Link>, hace una
          cuenta parecida con la variación del tipo de cambio que espera el
          mercado. En setiembre de 2026 era de {facts.premiumLatest} puntos
          porcentuales para esos plazos, prácticamente cero.
          <Cite source={SOURCES.BCCR_IMCE_2026_10} /> La tasa extra del colón
          apenas compensaba la depreciación que el mercado esperaba.
        </p>
      </Callout>
      <Prose>
        <p>
          El laboratorio compara un año de ahorro en cada moneda, medido en
          colones al vencimiento. Las tasas parten de los promedios de setiembre
          de 2026, y la variación del dólar en el año es un supuesto que usted
          escoge.
        </p>
      </Prose>
      <CarryLab />
      <Prose>
        <p>
          Un solo año de tipo de cambio puede mover mucho más que esa diferencia
          de tasas. En el <Term term={TERMS.MONEX}>Monex</Term>, el dólar llegó
          a {facts.peak} el {facts.peakDate}, {facts.rise2022} más que al cierre
          de 2021.
          <Cite source={SOURCES.EF_TIPO_DE_CAMBIO_2022} /> El {facts.lowDate}{' '}
          bajó a {facts.low}, el nivel más bajo desde que empezó la serie, en
          diciembre de 2007.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} /> Solo en 2026,
          hasta el {facts.range2026To}, se movió entre {facts.low2026} y{' '}
          {facts.high2026}, una diferencia de cerca de {facts.swing2026}.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_11} /> En 2018, el
          dólar subió casi 7% frente al colón.
          <Cite source={SOURCES.DELFINO_TIPO_DE_CAMBIO_2018} />
        </p>
        <p>
          La variación esperada también falla. En marzo de 2025, el premio por
          ahorrar en colones estaba en {facts.premiumEarly} puntos: según el
          mercado, el colón se iba a depreciar más de lo que compensaba la
          diferencia de tasas.
          <Cite source={SOURCES.BCCR_IMCE_2026_10} /> Pasó lo contrario. En
          diciembre de 2026, el dólar costaba menos que en cualquier momento de
          2023 a 2025, cuyo mínimo fue {facts.low2023To2025}.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_11} />
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} />
        </p>
        <p>
          El carry también aparece en las deudas. En setiembre de 2026, los
          préstamos en colones se pactaron en promedio a {facts.colonesLoan} y
          los de dólares a {facts.dollarsLoan}.
          <Cite source={SOURCES.BCCR_IMCE_2026_10} /> Quien gana su salario en
          colones y se endeuda en dólares porque la tasa es más baja hace un
          carry trade: se financia en la moneda de tasa baja y vive en la de
          tasa alta. Entre el máximo de junio de 2022 y diciembre de 2026, el
          dólar se abarató mucho y esa apuesta salió bien. Una depreciación
          brusca del colón, como la de 2018 o la del primer semestre de 2022, la
          vuelve en contra, porque cada cuota en dólares cuesta más colones
          mientras el salario sigue igual. La lección de{' '}
          <Link href='/portafolio'>armar un portafolio</Link> muestra cómo se
          mueve esa cuota con el tipo de cambio.
        </p>
      </Prose>
    </LessonSection>
  )
}
