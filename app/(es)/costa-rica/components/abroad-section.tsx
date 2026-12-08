import { BrokerEvidence } from '@/app/(es)/costa-rica/components/broker-evidence'
import { WireLab } from '@/app/(es)/costa-rica/components/wire-lab'
import { SOURCES, TERMS } from '@/app/(es)/costa-rica/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AbroadSection = () => (
  <LessonSection
    id='exterior'
    title='Quién le abre una cuenta afuera y cuánto cuesta'
  >
    <Prose>
      <p>
        Antes de comparar comisiones hay que saber si la plataforma le abre una
        cuenta a un residente de Costa Rica. La evidencia más firme la da la
        propia plataforma: su lista de países, un método de depósito pensado
        para el país o una exclusión expresa. Al 6 de diciembre de 2026,
        Interactive Brokers incluía a Costa Rica en su lista de países y Hapi
        ofrecía depósitos por SafetyPay con el Banco Nacional.
        <Cite source={SOURCES.IBKR_PAISES} />
        <Cite source={SOURCES.HAPI_COMISIONES} /> Schwab mostraba a Costa Rica
        en el selector de su solicitud, pero ese selector incluye también a
        Cuba, Irán y Corea del Norte, así que no prueba que la cuenta se
        apruebe.
        <Cite source={SOURCES.SCHWAB_APERTURA} /> Vanguard pide ciudadanía o
        residencia permanente en Estados Unidos, y Robinhood, un número de
        Seguro Social y una dirección en ese país. Firstrade no incluye a Costa
        Rica en su lista, y XTB, desde marzo de 2026, no abre cuentas nuevas a
        residentes del país.
        <Cite source={SOURCES.VANGUARD_APERTURA} />
        <Cite source={SOURCES.ROBINHOOD_REQUISITOS} />
        <Cite source={SOURCES.FIRSTRADE_PAISES} />
        <Cite source={SOURCES.XTB_PAISES} />
      </p>
    </Prose>
    <BrokerEvidence />
    <Prose>
      <p>
        Para llevar la plata hay que hacer una{' '}
        <Term term={TERMS.TRANSFERENCIA_INTERNACIONAL}>
          transferencia internacional
        </Term>
        , y en el camino puede cobrar más de un banco. En el Banco Nacional,
        según el tarifario que recopiló Wise el 11 de octubre de 2024, enviar
        costaba 0,35% del monto más $7, con un mínimo de $22 y un máximo de $85,
        y recibir costaba $17. La transferencia tardaba de tres a cinco días
        hábiles, y los bancos intermediarios cobraban aparte.
        <Cite source={SOURCES.WISE_BNCR} /> Según su centro de ayuda,
        actualizado el 19 de noviembre de 2026, BAC cobra 0,20% por recibir, con
        un mínimo de $20 y un máximo de $40, y pide demostrar el origen de los
        fondos cuando una persona recibe más de $25 000. Para enviar, primero
        hay que activar el servicio; la app permite hasta $10 000 y muestra la
        comisión antes de confirmar, pero el centro de ayuda no publica el
        monto.
        <Cite source={SOURCES.BAC_RECIBIR} />
        <Cite source={SOURCES.BAC_ENVIAR} />
      </p>
      <p>
        Con un mínimo de $22, el costo pesa más cuanto más pequeño es el envío:
        $500 pagan $22, un 4,4%, y $6 000 pagan $28, menos de 0,5%.
        <Cite source={SOURCES.WISE_BNCR} /> Pruebe con el monto que enviaría en
        un año y con cuántas transferencias lo haría.
      </p>
    </Prose>
    <WireLab />
    <Prose>
      <p>
        Del lado del bróker también hay mínimos. Al 6 de diciembre de 2026, en
        Interactive Brokers, una orden de $100 en acciones de Estados Unidos
        pagaba $1, el mínimo por orden de su plan IBKR Pro de precio fijo, que
        es 1% de lo invertido.
        <Cite source={SOURCES.IBKR_COMISIONES} /> En Hapi, depositar por
        SafetyPay costaba 1,55%, con un mínimo de $2,99, bastante más que el
        cargo de $0,10 por orden de acciones enteras.
        <Cite source={SOURCES.HAPI_COMISIONES} /> Retirar también costaba: $25
        por transferencia en Schwab, $20 en Hapi y, en Interactive Brokers, $10
        a partir del tercer retiro del mes.
        <Cite source={SOURCES.SCHWAB_CUENTA} />
        <Cite source={SOURCES.HAPI_COMISIONES} />
        <Cite source={SOURCES.IBKR_OTROS_CARGOS} />
      </p>
    </Prose>
  </LessonSection>
)
