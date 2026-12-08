import Link from 'next/link'

import { KeyLab } from '@/app/(es)/bots-de-trading/components/key-lab'
import { SOURCES, TERMS } from '@/app/(es)/bots-de-trading/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const KeysSection = () => (
  <LessonSection
    id='llaves'
    title='Una llave de API abre la cuenta entera si usted lo permite'
  >
    <Prose>
      <p>
        La llave de API es la credencial del bot, y las plataformas revisadas
        dejan escoger qué permite: consultar, operar, retirar o transferir.
        Kraken separa esos permisos uno por uno, deja restringir la llave a
        ciertas direcciones de internet y ponerle fecha de vencimiento, y
        aconseja darle a cada llave solo los permisos que necesita. Según
        Kraken, una llave para operar con un servicio de terceros casi nunca
        necesita el permiso de retiro, y las llaves se guardan en un
        administrador de contraseñas, nunca sin cifrar.
        <Cite source={SOURCES.KRAKEN_LLAVES} />
      </p>
      <p>
        Binance exige una{' '}
        <Term term={TERMS.LISTA_IP}>lista de IP permitidas</Term> para activar
        el permiso de retiro, y desde el 30 de enero de 2023 las llaves que
        genera sin restricción de IP solo sirven para leer.
        <Cite source={SOURCES.BINANCE_LLAVES} /> TradingView pide no poner
        usuarios ni contraseñas en el texto de sus webhooks.
        <Cite source={SOURCES.TRADINGVIEW_WEBHOOKS} />
      </p>
      <p>Para un bot propio, eso deja una lista corta:</p>
      <ul>
        <li>
          una llave por bot, con permiso para consultar y operar, sin retiro ni
          transferencias;
        </li>
        <li>
          restringida a la IP del servidor del bot y con fecha de vencimiento;
        </li>
        <li>guardada cifrada, fuera del código y de cualquier mensaje;</li>
        <li>
          dos factores en la cuenta, y una llave nueva ante la menor duda.
        </li>
      </ul>
    </Prose>
    <KeyLab />
    <Prose>
      <h3>3Commas: las llaves en manos de un tercero</h3>
      <p>
        Un servicio de bots en la nube guarda en sus servidores las llaves de
        sus clientes, así que cada llave queda tan protegida como ese servicio.
        En diciembre de 2022, una persona anónima dijo tener unas 100 000 llaves
        de usuarios de 3Commas y publicó más de 10 000. Hubo usuarios que
        reportaron operaciones que no habían hecho en Binance, KuCoin y
        Coinbase, y el director de 3Commas confirmó que los archivos eran
        auténticos.
        <Cite source={SOURCES.COINDESK_3COMMAS} /> Un usuario de Binance contó
        que usaron una llave suya ligada a 3Commas para comprar monedas poco
        negociadas y subirles el precio, y que Binance no le devolvió la plata.
        <Cite source={SOURCES.COINTELEGRAPH_3COMMAS} /> El caso se conoce por la
        prensa: entre las fuentes de esta lección no hay un informe de un
        regulador, así que las cifras son aproximadas.
      </p>
      <p>
        Sin permiso de retiro, una llave filtrada todavía sirve para operar en
        contra de su dueño; con la restricción de IP, además, no funciona desde
        otra computadora. Las llaves de una billetera, que explica la lección{' '}
        <Link href='/bitcoin-y-cripto#llaves'>Bitcoin y cripto</Link>, son otra
        cosa: quien las tiene controla los fondos.
      </p>
    </Prose>
  </LessonSection>
)
