import { DetailExplorer } from '@/app/(es)/bitcoin-y-cripto/components/detail-explorer'
import { VerdictDrill } from '@/app/(es)/bitcoin-y-cripto/components/verdict-drill'
import {
  ADDRESS_ROUNDS,
  CUSTODY_DETAILS,
  CUSTODY_OPTIONS,
  SOURCES,
  TERMS,
} from '@/app/(es)/bitcoin-y-cripto/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const KeysSection = () => (
  <LessonSection id='llaves' title='Quién tiene las llaves'>
    <Prose>
      <p>
        En Bitcoin no hay cuentas con nombre. Las monedas están asociadas a
        direcciones, y gastarlas exige firmar con la{' '}
        <Term term={TERMS.LLAVE_PRIVADA}>llave privada</Term> que corresponde a
        esa dirección.
        <Cite source={SOURCES.DEV_GUIDE_TX} /> Quien conoce la llave controla
        las monedas, sin ningún otro requisito.
      </p>
      <p>
        Las billeteras generan sus llaves a partir de una{' '}
        <Term term={TERMS.FRASE_SEMILLA}>frase semilla</Term> de 12 a 24
        palabras tomadas de una lista de 2 048.
        <Cite source={SOURCES.BIP39} /> Esa frase es el respaldo completo. Con
        ella se restaura la billetera en otro aparato, y con ella cualquier
        persona puede vaciarla.
      </p>
      <p>
        De ahí sale la primera decisión de quien compra: quién guarda las
        llaves. Cada opción cambia un riesgo por otro. Los precios y comisiones
        del comparador son los publicados al 6 de diciembre de 2026.
        <Cite source={SOURCES.LEDGER_SHOP} />
        <Cite source={SOURCES.IBIT} />
      </p>
    </Prose>
    <DetailExplorer
      kind='Comparación'
      title='Cuatro formas de tener bitcoin'
      label='Forma de custodia'
      options={CUSTODY_OPTIONS}
      initial='exchange'
      details={CUSTODY_DETAILS}
    />
    <Prose>
      <p>
        Como los envíos no tienen reversa, existe un fraude que consiste en
        hacerle copiar una dirección casi igual a la suya. En una sola campaña
        de 2024, 2 774 personas enviaron USD 69,7 millones a direcciones falsas.
        <Cite source={SOURCES.ADDRESS_POISONING} /> La defensa es comparar la
        dirección completa. Las de este ejercicio son inventadas.
      </p>
    </Prose>
    <VerdictDrill
      kind='Práctica'
      title='¿Es la misma dirección?'
      rounds={ADDRESS_ROUNDS}
      yesLabel='Es la misma'
      noLabel='Es distinta'
    />
  </LessonSection>
)
