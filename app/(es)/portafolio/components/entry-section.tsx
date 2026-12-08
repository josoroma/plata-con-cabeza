import { EntryLab } from '@/app/(es)/portafolio/components/entry-lab'
import { SOURCES, TERMS } from '@/app/(es)/portafolio/constants'
import { contributionFacts } from '@/app/(es)/portafolio/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const EntrySection = () => {
  const facts = contributionFacts()

  return (
    <LessonSection
      id='aportes'
      title='Entrar de una vez ganó dos de cada tres veces'
    >
      <Prose>
        <p>
          Los <Term term={TERMS.APORTES_PERIODICOS}>aportes periódicos</Term>{' '}
          aparecen en dos situaciones distintas. Quien aporta una parte del
          salario cada mes invierte cada monto apenas lo tiene; ahí no hay un
          momento que escoger. La decisión aparece cuando la plata ya está
          completa, como un aguinaldo, una herencia o la venta de un carro:
          invertirla de una vez o repartirla en varias entradas.
        </p>
        <p>
          Vanguard comparó esas dos opciones con el MSCI World de{' '}
          {facts.studyFrom} a {facts.studyTo}, en {facts.windows} períodos de un
          año: invertir de una vez le ganó a repartir la entrada en tres meses
          en {facts.lumpWins} de los casos. Si la plata en espera ganaba la tasa
          de las letras del Tesoro, la proporción bajaba a{' '}
          {facts.lumpWinsOverBills}. Repartir en más meses perdió más seguido:
          en acciones de Estados Unidos desde {facts.sixMonthsFrom}, el monto
          único le ganó a una entrada en seis meses en {facts.lumpWinsSixMonths}{' '}
          de los casos. En el 5% de los peores resultados, entrar por partes
          salió mejor.
          <Cite source={SOURCES.VANGUARD_2026} />
        </p>
        <p>
          En la mayoría de esos períodos las acciones subieron, y la plata que
          esperaba rindió menos. Frente a quedarse en efectivo, en cambio,
          repartir la entrada salió adelante: en el estudio anterior de
          Vanguard, con datos de 1976 a 2022, entrar en tres partes le ganó a no
          invertir en {facts.splitBeatsCash} de los casos.
          <Cite source={SOURCES.VANGUARD_2023} />
        </p>
        <p>
          Con datos por año calendario, la comparación se hace con partes
          anuales: con el S&amp;P 500 y {facts.parts} partes, el monto único
          ganó en {facts.exampleWins} de {facts.exampleStarts} años de inicio;
          con los emergentes, en {facts.emergingWins} de {facts.emergingStarts}.
        </p>
      </Prose>
      <EntryLab />
      <Callout tone='idea' title='Por partes, pero con calendario'>
        Entrar por partes cambia rendimiento esperado por un peor caso más
        suave. Ese cambio se cumple si las fechas y los montos quedan escritos
        desde el inicio. Cuando cada entrada depende de cómo se ve el mercado
        ese mes, la decisión se vuelve un intento de adivinar el momento, y la
        plata puede quedarse esperando.
      </Callout>
    </LessonSection>
  )
}
