import Link from 'next/link'

import { CiteList } from '@/app/(es)/bots-de-trading/components/cite-list'
import {
  PLATFORM_COLUMNS,
  PLATFORM_ROWS,
  PLATFORM_SOURCES,
  SOURCES,
  TERMS,
} from '@/app/(es)/bots-de-trading/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AccessSection = () => (
  <LessonSection
    id='acceso'
    title='Desde Costa Rica, la puerta es la API de un bróker o de una plataforma de cripto'
  >
    <Prose>
      <p>
        Para un bot, «disponible en Costa Rica» son tres preguntas: si la
        plataforma abre cuentas a residentes del país, si su API está abierta
        para ese tipo de cuenta y si tiene un entorno de práctica.
      </p>
      <p>
        Dentro del país, la respuesta a la segunda pregunta fue no. Al 7 de
        diciembre de 2026, una búsqueda no encontró ningún{' '}
        <Term term={TERMS.PUESTO_DE_BOLSA}>puesto de bolsa</Term> que ofreciera
        a sus clientes una API o una forma automática de enviar órdenes, ni una
        API de la Bolsa Nacional de Valores para el público. Las aplicaciones de
        inversión locales de 2026 reparten un portafolio dentro de la propia
        app, sin una entrada para programas.
        <Cite source={SOURCES.FINANCIERO_APPS} /> Tampoco habría mucho que
        negociar: en setiembre de 2026, las acciones sumaron unos ₡20 millones
        en todo el mes en esa bolsa.
        <Cite source={SOURCES.BCCR_IMCE_2026_10} />
      </p>
      <p>
        Afuera, entre los brókers de acciones de Estados Unidos revisados, solo
        Interactive Brokers confirmaba en su página que acepta residentes de
        Costa Rica: al 6 de diciembre de 2026, el país aparecía en su lista para
        abrir cuentas.
        <Cite source={SOURCES.IBKR_PAISES} /> Su API pone condiciones que el bot
        tiene que cumplir:
      </p>
      <ul>
        <li>
          una cuenta IBKR Pro abierta y con fondos, y la plataforma TWS o IB
          Gateway abierta en la máquina del bot;
          <Cite source={SOURCES.IBKR_API_REQUISITOS} />
        </li>
        <li>
          una cuenta de papel que se abre después de aprobar y fondear la cuenta
          real, y cuyas ejecuciones, advierte la empresa, pueden diferir de las
          reales;
          <Cite source={SOURCES.IBKR_API_LIMITACIONES} />
        </li>
        <li>
          <Term term={TERMS.DOS_FACTORES}>autenticación de dos factores</Term>{' '}
          para todos sus usuarios, con solo algunos métodos aceptados por la
          API;
          <Cite source={SOURCES.IBKR_API_2FA} />
        </li>
        <li>
          un ritmo máximo de solicitudes: 50 por segundo con las 100 líneas de
          datos que trae la cuenta por defecto. Por encima de ese ritmo, la
          plataforma atrasa las solicitudes o, si se activó la opción de
          rechazarlas, corta la sesión después de tres violaciones;
          <Cite source={SOURCES.IBKR_API_RITMO} />
        </li>
        <li>
          una sola sesión por usuario a la vez en todas sus plataformas, y 10
          solicitudes por segundo en su Web API.
          <Cite source={SOURCES.IBKR_WEB_API} />
        </li>
      </ul>
      <p>
        Alpaca abre cuentas solo de papel a cualquier persona con un correo, en
        cualquier país, con $100 000 ficticios.
        <Cite source={SOURCES.ALPACA_PAPEL} /> Para la cuenta real, su artículo
        de países, de febrero de 2026, no nombraba ninguno y pedía escribir a
        soporte, así que no se pudo confirmar que acepte residentes de Costa
        Rica.
        <Cite source={SOURCES.ALPACA_PAISES} /> Al 7 de diciembre de 2026, con
        Tradier, la API de Schwab, TradeStation y Saxo tampoco se pudo confirmar
        en sus páginas.
        <Cite source={SOURCES.TRADIER_2021} />
        <Cite source={SOURCES.SCHWAB_API} />
        <Cite source={SOURCES.TRADESTATION_PAISES} />
        <Cite source={SOURCES.SAXO_OPENAPI} />
      </p>
      <p>
        En cripto, la respuesta suele salir por exclusión: la plataforma publica
        una lista de países donde no opera, y Costa Rica no está en ella. Al 7
        de diciembre de 2026 era así en Kraken, según su lista de 14
        jurisdicciones prohibidas, actualizada el 1 de diciembre de 2026.
        <Cite source={SOURCES.KRAKEN_PAISES} /> También en Bybit, con su lista
        del 16 de octubre de 2026, y en OKX, con la del 14 de noviembre de 2026.
        <Cite source={SOURCES.BYBIT_PAISES} />
        <Cite source={SOURCES.OKX_PAISES} /> Una lista así puede crecer sin
        aviso.
      </p>
      <p>
        Binance funcionaba en la práctica: el 6 de diciembre de 2026 tenía un
        mercado entre personas (P2P) de USDT en colones.
        <Cite source={SOURCES.BINANCE_P2P} /> Al día siguiente, su página de
        países prohibidos no mostraba ninguna lista.
        <Cite source={SOURCES.BINANCE_PAISES} /> Ese mismo día, Coinbase quedó
        sin confirmar: su tabla de documentos de identidad incluía a Costa Rica,
        pero la misma página aclaraba que esa tabla no dice dónde ofrece sus
        servicios.
        <Cite source={SOURCES.COINBASE_IDENTIDAD} /> La lección{' '}
        <Link href='/bitcoin-y-cripto#costa-rica'>Bitcoin y cripto</Link>{' '}
        explica qué exige la ley costarricense a estas plataformas.
      </p>
      <p>
        Otras dos plataformas no son brókers. TradingView envía un{' '}
        <Term term={TERMS.WEBHOOK}>webhook</Term> cuando se cumple una alerta:
        un aviso a un servidor suyo, que es el que manda la orden al bróker.
        Exige dos factores en la cuenta, usa solo los puertos 80 y 443, y
        cancela el envío si su servidor tarda más de tres segundos en contestar.
        <Cite source={SOURCES.TRADINGVIEW_WEBHOOKS} /> En QuantConnect, usted
        escribe, prueba y opera sus estrategias en los servidores de la empresa,
        que se conectan con brókers como Interactive Brokers, Alpaca y Kraken;
        que un bróker esté en su lista no dice que acepte residentes de Costa
        Rica.
        <Cite source={SOURCES.QUANTCONNECT} />
      </p>
      <p>
        MetaTrader 5 corre robots llamados{' '}
        <Term term={TERMS.EXPERT_ADVISOR}>Expert Advisors</Term>, que se
        programan, se compran o se alquilan. MetaQuotes, la empresa que lo hace,
        aclara que vende software y no presta servicios de inversión: la cuenta
        la pone un bróker.
        <Cite source={SOURCES.METAQUOTES} /> El bróker decide qué se negocia,
        que puede ser <Term term={TERMS.CFD}>CFD</Term>, y con cuánto{' '}
        <Term term={TERMS.APALANCAMIENTO}>apalancamiento</Term>. Los avisos de
        riesgo que publicaban XTB, IG, CMC Markets y Saxo en sus sitios para el
        Reino Unido el 6 de diciembre de 2026 decían que perdía plata con sus
        CFD el 78%, el 70%, el 69% y el 61% de las cuentas minoristas, en ese
        orden.
        <Cite source={SOURCES.XTB_WARNING} />
        <Cite source={SOURCES.IG_CHARGES} />
        <Cite source={SOURCES.CMC_WARNING} />
        <Cite source={SOURCES.SAXO_WARNING} /> Al 6 de diciembre de 2026,
        además, XTB International no aceptaba clientes nuevos de Costa Rica: el
        país no estaba en su lista, vigente desde marzo de 2026.
        <Cite source={SOURCES.XTB_PAISES} /> La lección de{' '}
        <Link href='/gestion-de-riesgo#apalancamiento'>gestión de riesgo</Link>{' '}
        muestra cómo el apalancamiento acerca la liquidación.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparación'
      title='Diez puertas para un bot, al 7 de diciembre de 2026'
      caption={
        <>
          Estado al 7 de diciembre de 2026 según la página de cada plataforma;
          cuando un dato es de otra fecha, la celda la dice. «Por exclusión»
          quiere decir que Costa Rica no aparece en la lista de países
          prohibidos de la plataforma. Ninguna fila es una recomendación.
          Fuentes por fila:{' '}
          {PLATFORM_SOURCES.map((group) => (
            <CiteList
              key={group.id}
              label={group.label}
              sources={group.sources}
            />
          ))}
        </>
      }
    >
      <div className='overflow-x-auto'>
        <div className='min-w-[60rem]'>
          <CompareTable
            caption='Catorce plataformas, en diez filas, comparadas por lo que negocian, su API, su entorno de práctica, si aceptan residentes de Costa Rica y sus costos.'
            rowHeader='Plataforma'
            columns={PLATFORM_COLUMNS}
            rows={PLATFORM_ROWS}
          />
        </div>
      </div>
    </FigureFrame>
    <Callout tone='tico' title='Su bot vive en la hora de Nueva York'>
      <p>
        Costa Rica está en UTC−6 todo el año.
        <Cite source={SOURCES.TIMEANDDATE_SAN_JOSE} /> Nueva York cambia la
        hora: con su horario de verano, del 8 de marzo al 1 de noviembre de
        2026, la sesión principal de la NYSE, de 9:30 a 16:00 allá, corrió de
        7:30 a 14:00 en Costa Rica, y desde entonces corre de 8:30 a 15:00.
        <Cite source={SOURCES.TIMEANDDATE_NUEVA_YORK} />
        <Cite source={SOURCES.NYSE_HORARIO} /> Como ni Costa Rica ni UTC cambian
        la hora, un bot que fija la sesión con cualquiera de las dos se desfasa
        una hora dos veces al año; con la hora de Nueva York, no.
      </p>
      <p>
        Con Interactive Brokers, además, alguien tiene que estar pendiente: TWS
        e IB Gateway se cierran cada día a la hora que se configure, y el ciclo
        de autenticación semanal empieza cada lunes y a veces obliga a entrar a
        mano.
        <Cite source={SOURCES.IBKR_API_REAUTENTICACION} /> Su Web API se
        reinicia cada noche cerca de la 1:00 de Nueva York, que en invierno es
        la medianoche en Costa Rica.
        <Cite source={SOURCES.IBKR_WEB_API} /> Y un bot de cripto opera las 24
        horas: si corre en su casa, un corte de luz o de internet en la
        madrugada lo desconecta y deja sus órdenes abiertas sin vigilancia.
      </p>
    </Callout>
  </LessonSection>
)
