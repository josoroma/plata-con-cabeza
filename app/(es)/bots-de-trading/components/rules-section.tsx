import Link from 'next/link'

import { FlagDrill } from '@/app/(es)/bots-de-trading/components/flag-drill'
import { SOURCES, TERMS } from '@/app/(es)/bots-de-trading/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RulesSection = () => (
  <LessonSection
    id='reglas-y-estafas'
    title='Las reglas que alcanzan a un bot y las estafas que usan la palabra'
  >
    <Prose>
      <p>
        Un bot conectado a un bróker de Estados Unidos opera bajo las reglas de
        ese bróker. FINRA reemplazó la regla de pattern day trader, con su
        patrimonio mínimo de 25 000 dólares, por un requisito de margen intradía
        que rige desde el 4 de junio de 2026. Los brókers tienen hasta el 20 de
        octubre de 2027 para aplicarlo, así que, al 6 de diciembre de 2026,
        alguno todavía podía usar la regla vieja.
        <Cite source={SOURCES.FINRA_26_10} />
      </p>
      <p>
        La regla 15c3-5 de la SEC obliga al bróker a tener controles que
        rechacen órdenes por encima de límites de crédito o de capital, órdenes
        con precios o tamaños erróneos y órdenes que parezcan duplicadas.
        <Cite source={SOURCES.CFR_15C3_5} /> En 2013, por el episodio de 2012,
        Knight Capital acordó pagar 12 millones de dólares para cerrar los
        cargos de la SEC por violar esa regla, sin aceptar ni negar los hechos.
        <Cite source={SOURCES.SEC_KNIGHT_ACUERDO} /> Esos controles protegen al
        bróker y al mercado; en el simulador de esta lección, el del bróker
        frenó al bot solo cuando se acabó el efectivo. Los límites de su bot los
        pone usted.
      </p>
      <p>
        Los impuestos no cambian porque opere un bot. Al 7 de diciembre de 2026,
        Estados Unidos retiene 30% de la mayoría de los ingresos de fuente
        estadounidense de una persona extranjera, como los dividendos, salvo que
        un tratado baje la tasa.
        <Cite source={SOURCES.IRS_RETENCION} /> Al 6 de diciembre de 2026, Costa
        Rica no estaba en la lista del IRS de países con un tratado de impuestos
        sobre la renta con Estados Unidos.
        <Cite source={SOURCES.IRS_TRATADOS} /> El bróker usa el{' '}
        <Term term={TERMS.W_8BEN}>formulario W-8BEN</Term> para saber cuánto
        retener. La lección{' '}
        <Link href='/costa-rica#impuestos'>Invertir desde Costa Rica</Link>{' '}
        explica el resto; confirme su caso con un profesional en impuestos.
      </p>
      <p>
        Una búsqueda del 7 de diciembre de 2026 no encontró en Costa Rica una
        norma escrita para bots. La página de alertas de la SUGEVAL, leída el 6
        de diciembre, no tenía ninguna sobre bots, señales o inteligencia
        artificial; lista entidades que no están inscritas en el Registro
        Nacional de Valores e Intermediarios.
        <Cite source={SOURCES.SUGEVAL_ALERTAS} /> En 2018, la superintendencia
        advirtió que las ofertas de inversión en divisas (forex) quedan fuera de
        su supervisión y que algunas resultaron fraudulentas.
        <Cite source={SOURCES.SUGEVAL_FOREX_2018} /> En junio de 2026, según la
        prensa, la SUGEVAL explicó que aplica el principio de «misma actividad,
        mismo riesgo, misma regulación»: las reglas no cambian porque la
        actividad la haga un programa.
        <Cite source={SOURCES.OBSERVADOR_SUGEVAL_IA} />
      </p>
      <p>
        Sobre cripto, el Banco Central dijo en 2017 que las criptomonedas no son
        moneda de curso legal y que quien las usa lo hace por su cuenta y
        riesgo, sin prohibirlas, según la prensa de ese año.
        <Cite source={SOURCES.CRIPTONOTICIAS_BCCR_2017} /> La Ley 10961 rige
        desde el 19 de setiembre de 2026.
        <Cite source={SOURCES.LEY_10961_CONSORTIUM} /> Obliga a los proveedores
        de servicios de activos virtuales (<Term term={TERMS.PSAV}>PSAV</Term>)
        a inscribirse ante la SUGEF.
        <Cite source={SOURCES.LEY_10961_LEXLATIN} /> Esa inscripción es un
        control contra el lavado de dinero: no es una licencia, no revisa la
        solvencia de nadie y no protege contra pérdidas.
        <Cite source={SOURCES.LEY_10961_CONSORTIUM} />
      </p>
      <h3>Las estafas que se venden como bots</h3>
      <p>
        En enero de 2024, la CFTC, el regulador de derivados de Estados Unidos,
        anunció un aviso al público titulado «AI Won’t Turn Trading Bots into
        Money Machines»: la inteligencia artificial no convierte los bots en
        máquinas de hacer plata. Señala como alerta los rendimientos altos o
        garantizados, porque ninguna inteligencia artificial puede predecir el
        futuro ni los cambios bruscos del mercado, y recomienda investigar a
        quienes ofrecen el servicio, revisar la antigüedad de su sitio web,
        pedir una segunda opinión y sumar comisiones, diferenciales y
        suscripciones antes de decidir.
        <Cite source={SOURCES.CFTC_8854} />
      </p>
      <p>
        La versión vigente del aviso pone de ejemplo a Mirror Trading
        International.
        <Cite source={SOURCES.CFTC_AVISO} /> Entre mayo de 2018 y marzo de 2021,
        esa empresa sudafricana y su director, Cornelius Johannes Steynberg,
        recibieron al menos 29 421 bitcoins, que valían más de 1 733 millones de
        dólares, de unas 23 000 personas en Estados Unidos y de muchas más en el
        resto del mundo, con la historia de un bot propio que operaba divisas.
        La CFTC lo llamó el mayor fraude con bitcoin de todos sus casos.
        <Cite source={SOURCES.CFTC_MTI_2022} /> Prometía al menos 10% al mes
        desde 100 dólares en bitcoin y sin necesidad de experiencia, pagaba
        bonos por referidos y mostraba saldos inventados en cuentas demo de
        MetaTrader. En realidad casi no operaba: era un{' '}
        <Term term={TERMS.PONZI}>esquema Ponzi</Term>.
        <Cite source={SOURCES.CFTC_AVISO} /> En abril de 2023, un tribunal
        federal de Texas ordenó a Steynberg pagar más de 1 733 millones de
        dólares en restitución y una multa civil del mismo monto, la más alta en
        un caso de la CFTC, que advirtió que órdenes así pueden no devolver nada
        a las víctimas.
        <Cite source={SOURCES.CFTC_MTI_2023} />
      </p>
      <p>
        El mismo día del aviso, la SEC, la asociación de reguladores estatales
        NASAA y FINRA publicaron una alerta conjunta sobre inteligencia
        artificial y fraude. Menciona plataformas sin registro que promocionan
        sistemas de IA que supuestamente no pueden perder, videos y voces falsos
        hechos con IA, la presión para decidir rápido y los pedidos no
        solicitados de mover plata.
        <Cite source={SOURCES.FINRA_IA_FRAUDE} /> En marzo de 2024, la SEC multó
        a dos asesores de inversión, Delphia y Global Predictions, por afirmar
        cosas falsas sobre su uso de inteligencia artificial, lo que en inglés
        llaman AI-washing: las multas fueron de 225 000 y 175 000 dólares.
        <Cite source={SOURCES.SEC_IA_2024} />
      </p>
    </Prose>
    <FlagDrill />
    <Callout tone='cuidado' title='Dónde se pierde la plata con un bot'>
      <p>
        Las estafas que se venden como bots suelen repetir un patrón: un
        rendimiento fijo, un bot que nadie puede revisar, saldos en una pantalla
        que controla el vendedor, bonos por traer a otros y un pedido de mandar
        la plata o una llave con permiso de retiro. Con un bot que usted
        controla, la plata se queda en una cuenta a su nombre, usted puede
        revisar lo que hace y la llave solo consulta y opera.
      </p>
      <p>
        Ese bot trae otros riesgos: un error sin límites que repite órdenes, un
        stop que vende muy por debajo de su nivel o un apalancamiento que
        liquida la cuenta antes de que usted alcance a reaccionar.
      </p>
    </Callout>
  </LessonSection>
)
