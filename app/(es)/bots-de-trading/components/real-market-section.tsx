import Link from 'next/link'

import { GapLab } from '@/app/(es)/bots-de-trading/components/gap-lab'
import { SOURCES, TERMS } from '@/app/(es)/bots-de-trading/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RealMarketSection = () => (
  <LessonSection id='mercado-real' title='El mercado real no espera al bot'>
    <Prose>
      <p>
        Un bot que funciona bien en un día normal puede vender en el peor
        momento de un día raro. Tres episodios muestran cómo pasa.
      </p>
      <h3>6 de mayo de 2010: un algoritmo que no miraba el precio</h3>
      <p>
        Ese día, los principales índices de Estados Unidos, que ya bajaban más
        de 4%, cayeron otro 5% a 6% en minutos y se recuperaron casi igual de
        rápido: una <Term term={TERMS.CAIDA_RELAMPAGO}>caída relámpago</Term>.
        Más de 20 000 operaciones en más de 300 valores se ejecutaron a precios
        60% o más lejos de los de las 2:40 de la tarde, algunas a un centavo o
        menos, y después se anularon.
        <Cite source={SOURCES.SEC_CFTC_2010} />
      </p>
      <p>
        El informe conjunto de la SEC y la CFTC ubicó el detonante en una venta
        de 75 000 contratos de futuros E-mini, unos 4 100 millones de dólares,
        de un grupo de fondos mutuos. Su algoritmo de ejecución vendía el 9% del
        volumen del minuto anterior sin tener en cuenta el precio ni el tiempo,
        y terminó en unos 20 minutos una venta del mismo tamaño que antes había
        tomado más de cinco horas. Las órdenes a mercado y las órdenes stop se
        ejecutaron contra cotizaciones de relleno, puestas a precios absurdos, y
        el informe concluyó que, bajo presión, mucho volumen no es
        necesariamente una señal confiable de liquidez. Una pausa de cinco
        segundos en el mercado de futuros dejó bajar la presión, y los precios
        se estabilizaron al reanudarse.
        <Cite source={SOURCES.SEC_CFTC_2010} />
      </p>
      <h3>
        24 de agosto de 2015: casi uno de cada cinco productos cotizados cayó
        20% o más
      </h3>
      <p>
        Ese lunes, el ETF SPY abrió 5,2% por debajo del cierre anterior y llegó
        a −7,8% a las 9:35. Hubo 1 278{' '}
        <Term term={TERMS.PAUSA}>pausas de negociación</Term>, 1 058 de ellas en
        productos cotizados como los ETF, y el 19,2% de todos los productos
        cotizados cayó 20% o más, contra el 4,7% de las acciones de empresas.
        <Cite source={SOURCES.SEC_AGOSTO_2015} />
      </p>
      <p>
        Una <Term term={TERMS.ORDEN_STOP}>orden stop</Term> se convierte en{' '}
        <Term term={TERMS.ORDEN_A_MERCADO}>orden a mercado</Term> cuando el
        precio toca su nivel, y se ejecuta al precio que haya, aunque esté muy
        abajo. El 16 de noviembre de 2015, la NYSE avisó que, sujeto a un
        trámite ante la SEC, dejaría de aceptar órdenes stop nuevas desde el 26
        de febrero de 2016; el aviso no da la razón.
        <Cite source={SOURCES.NYSE_STOPS_2015} /> Una{' '}
        <Term term={TERMS.ORDEN_STOP_LIMITE}>orden stop-límite</Term> se
        convierte en <Term term={TERMS.ORDEN_LIMITE}>orden límite</Term>: no
        vende por debajo del límite y, por eso, puede no vender. La lección{' '}
        <Link href='/estrategias#ordenes'>Estrategias de trading</Link> explica
        cada tipo de orden.
      </p>
    </Prose>
    <GapLab />
    <Prose>
      <h3>10 y 11 de octubre de 2025: liquidaciones en cadena</h3>
      <p>
        En cripto, el mismo mecanismo se junta con el{' '}
        <Term term={TERMS.APALANCAMIENTO}>apalancamiento</Term>. Entre el 10 y
        el 11 de octubre de 2025, después de una amenaza de aranceles de 100% de
        Estados Unidos a China, se liquidaron más de 19 000 millones de dólares
        en posiciones apalancadas en cerca de un día, según un análisis de FTI
        Consulting. La profundidad del libro de órdenes de bitcoin en los
        mejores precios cayó más de 90% en plataformas importantes, y la{' '}
        <Term term={TERMS.STABLECOIN}>stablecoin</Term> USDe se negoció en
        Binance cerca de 35% por debajo de un dólar mientras seguía cerca de un
        dólar en otras plataformas. Los sistemas de margen usaban el precio de
        cada plataforma, así que hubo cuentas que sufrieron una{' '}
        <Term term={TERMS.LIQUIDACION_FORZOSA}>liquidación forzosa</Term> por
        ese precio local, y las pantallas congeladas de algunas plataformas no
        dejaron a sus clientes manejar el riesgo.
        <Cite source={SOURCES.FTI_2025} />
      </p>
      <p>
        Binance pagó unos 283 millones de dólares, sobre todo a usuarios que
        tenían como garantía los activos que se desviaron de su precio, y
        órdenes límite viejas, algunas de 2019, se ejecutaron durante la caída,
        según The Block.
        <Cite source={SOURCES.THE_BLOCK_2025} /> Estas cifras vienen de una
        consultora y de la prensa, y entre las fuentes no hay un informe de un
        regulador, así que son aproximadas.
      </p>
      <p>
        Con un stop, la venta sale aunque sea a mal precio; con un stop-límite,
        el precio queda protegido aunque la venta no salga. Ninguno de los dos
        protege una posición apalancada en una plataforma que deja de responder.
      </p>
    </Prose>
  </LessonSection>
)
