import { CiteList } from '@/app/(es)/bots-de-trading/components/cite-list'
import { PartExplorer } from '@/app/(es)/bots-de-trading/components/part-explorer'
import {
  HOSTING_COLUMNS,
  HOSTING_ROWS,
  HOSTING_SOURCES,
  SOURCES,
  TERMS,
} from '@/app/(es)/bots-de-trading/constants'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const PartsSection = () => (
  <LessonSection
    id='piezas'
    title='Un bot son seis piezas y cada una falla a su manera'
  >
    <Prose>
      <p>
        Un <Term term={TERMS.BOT}>bot de trading</Term> es un programa que lee
        precios, aplica reglas escritas de antemano y envía órdenes sin que una
        persona apruebe cada una. Habla con el bróker por una{' '}
        <Term term={TERMS.API}>API</Term>, la entrada que el bróker abre para
        programas, y entra a la cuenta con una{' '}
        <Term term={TERMS.LLAVE_API}>llave de API</Term> que define qué puede
        hacer ahí.
      </p>
      <p>
        Por dentro es una cadena de seis piezas. La regla de inversión vive en
        una sola, la señal; las otras cinco mueven datos y órdenes, ponen
        límites y vigilan. Cuando Knight Capital perdió 460 millones de dólares
        el 1 de agosto de 2012, las fallas estuvieron en la instalación del
        código, en los avisos, en el control de las órdenes ya ejecutadas y en
        el plan para detenerlo.
        <Cite source={SOURCES.SEC_KNIGHT_2013} />
      </p>
    </Prose>
    <PartExplorer />
    <Prose>
      <p>
        La Unión Europea exige cada pieza por separado a las empresas de
        inversión que operan con algoritmos: pruebas antes de instalar, un
        entorno de prueba aparte, límites fijados de antemano, controles antes
        de cada orden, monitoreo en tiempo real y una función para cancelar de
        inmediato todas las órdenes pendientes.
        <Cite source={SOURCES.RTS_6} /> Esa norma no rige en Costa Rica, pero
        sirve como lista de revisión para un bot propio.
      </p>
      <h3>Dónde corre el bot cambia el costo y el riesgo</h3>
      <p>
        Un bot tiene que estar encendido mientras opera. En su computadora casi
        no cuesta, pero depende de la luz y del internet de la casa: el 7 de
        mayo de 2024, el ICE anunció que activaba su procedimiento de
        racionamiento eléctrico por la baja en los caudales de las
        hidroeléctricas y el incumplimiento de plantas térmicas alquiladas.
        <Cite source={SOURCES.SEMANARIO_ICE_2024} /> Un servidor en la nube
        quita ese riesgo y agrega otro: sus llaves quedan guardadas en una
        máquina ajena, conectada a internet todo el tiempo.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparación'
      title='Cuánto cuesta tener un bot encendido'
      caption={
        <>
          Precios de lista al 7 de diciembre de 2026, en dólares por mes,
          sumados para el ejemplo. No son cotizaciones ni recomendaciones.{' '}
          <CiteList label='Fuentes' sources={HOSTING_SOURCES} />
        </>
      }
    >
      <CompareTable
        caption='Cuatro maneras de tener un bot encendido, con lo que incluye cada una, su costo mensual y lo que queda por cuenta propia.'
        rowHeader='Opción'
        columns={HOSTING_COLUMNS}
        rows={HOSTING_ROWS}
      />
    </FigureFrame>
    <Prose>
      <h3>Una reconexión puede duplicar una orden</h3>
      <p>
        La parte menos vistosa de un bot es saber qué órdenes tiene en el
        mercado. Si la conexión se cae justo después de enviar una orden, el bot
        no sabe si entró, y si la envía otra vez puede comprar el doble.
      </p>
      <p>
        Interactive Brokers pide que cada orden lleve un número propio, siempre
        mayor que el anterior, y al conectarse le dice al programa cuál es el
        siguiente número válido.
        <Cite source={SOURCES.IBKR_API_ID} /> En Coinbase, el identificador que
        pone el cliente es obligatorio: si se repite, la plataforma no crea otra
        orden y devuelve la que ya existe.
        <Cite source={SOURCES.COINBASE_CREAR_ORDEN} /> Alpaca acepta un
        identificador del cliente y recomienda seguir el estado de las órdenes
        por su canal de actualizaciones.
        <Cite source={SOURCES.ALPACA_ORDENES} />
      </p>
      <p>
        La <Term term={TERMS.CONCILIACION}>conciliación</Term> queda a cargo del
        bot: después de cada reconexión, pide al bróker las órdenes abiertas y
        las ejecuciones, corrige su propio registro y solo entonces envía algo
        nuevo. En Knight Capital, una parte del sistema sabía que las 212
        órdenes de los clientes ya se habían ejecutado, pero el dato nunca llegó
        al programa que mandaba las órdenes al mercado, y ese programa siguió
        enviando.
        <Cite source={SOURCES.SEC_KNIGHT_2013} />
      </p>
    </Prose>
  </LessonSection>
)
