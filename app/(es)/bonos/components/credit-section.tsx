import { RatingLadder } from '@/app/(es)/bonos/components/rating-ladder'
import { SOURCES, TERMS } from '@/app/(es)/bonos/constants'
import { creditFacts } from '@/app/(es)/bonos/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CreditSection = () => {
  const facts = creditFacts()

  return (
    <LessonSection
      id='credito'
      title='La calificación estima si le van a pagar'
    >
      <Prose>
        <p>
          El <Term term={TERMS.RIESGO_DE_CREDITO}>riesgo de crédito</Term> es la
          posibilidad de que el emisor no pague, pague tarde o pague menos de lo
          pactado. Tres agencias, S&amp;P, Moody’s y Fitch, lo resumen en una
          escala de letras que va de AAA, la nota más alta, a D, el impago. De
          BBB- hacia arriba (Baa3 en la escala de Moody’s) está el{' '}
          <Term term={TERMS.GRADO_DE_INVERSION}>grado de inversión</Term>; por
          debajo, el grado especulativo, que en inglés también se llama high
          yield.
          <Cite source={SOURCES.WIKIPEDIA_RATINGS} />
        </p>
        <p>
          Más riesgo se cobra con más tasa. Al 3 de diciembre de 2026, los bonos
          de empresas de Estados Unidos con grado de inversión pagaban en
          promedio {facts.igSpread} más que bonos del Tesoro de plazo parecido,
          y los de grado especulativo, {facts.hySpread} más.
          <Cite source={SOURCES.FRED_REAL_AND_CREDIT} /> Ese extra es el{' '}
          <Term term={TERMS.DIFERENCIAL}>diferencial de crédito</Term>, y se
          abre cuando los inversionistas se asustan: en el choque de los
          aranceles, el 8 de abril de 2025, el de grado especulativo llegó a{' '}
          {facts.hyApril2025}.
          <Cite source={SOURCES.FRED_REAL_AND_CREDIT} />
        </p>
      </Prose>
      <RatingLadder />
      <Prose>
        <p>
          Costa Rica está en grado especulativo con las tres agencias. Fitch
          subió su calificación a {facts.fitch} el {facts.fitchSince}, un
          escalón por debajo del grado de inversión.
          <Cite source={SOURCES.OBSERVADOR_FITCH} /> S&amp;P la tiene en{' '}
          {facts.sp} desde el {facts.spSince}
          <Cite source={SOURCES.OBSERVADOR_SP} /> y la confirmó en julio de
          2026;
          <Cite source={SOURCES.DELFINO_SP_2026} /> Moody’s, en {facts.moodys}{' '}
          desde el {facts.moodysSince}.
          <Cite source={SOURCES.OBSERVADOR_MOODYS} /> Esas dos están a dos
          escalones. El país tuvo grado de inversión con Moody’s de setiembre de
          2010 a setiembre de 2014, y en 2020 Fitch lo tenía en B.
          <Cite source={SOURCES.FINANCIERO_GRADO_INVERSION} /> En diciembre de
          2018, en medio de una crisis fiscal, S&amp;P lo había bajado a B+.
          <Cite source={SOURCES.TC_DELFINO_2018} />
        </p>
        <p>
          Para un ahorrante tico, eso tiene una consecuencia práctica: los bonos
          del Gobierno, que aquí se sienten como lo más seguro, son de grado
          especulativo a escala internacional. Un fondo de bonos de mercados
          emergentes en dólares como EMB tenía, al 3 de diciembre de 2026,{' '}
          {facts.embBB} de su cartera en bonos BB, la categoría de Costa Rica,
          un rendimiento al vencimiento de {facts.embYield} y una duración de{' '}
          {facts.embDuration}. Un fondo de bonos del Tesoro de duración
          parecida, IEF ({facts.iefDuration}), rendía {facts.iefYield}.
          <Cite source={SOURCES.ISHARES_EMB} />
          <Cite source={SOURCES.ISHARES_IEF} />
        </p>
        <p>
          En un CDP, el riesgo de crédito es el de la entidad. El{' '}
          <Term term={TERMS.FGD}>Fondo de Garantía de Depósitos</Term> cubre
          hasta {facts.fgdCap} de principal, sin los intereses, por persona en
          cada banco, financiera o cooperativa de ahorro y crédito que aporta a
          él; las mutuales quedan fuera.
          <Cite source={SOURCES.BCCR_FGD} /> Los bancos del Estado tienen además
          la garantía del Estado.
          <Cite source={SOURCES.FGD_EL_FINANCIERO_2024} /> Las tasas también
          cambian según la entidad: al cierre de julio de 2026, la tasa neta
          promedio de los CDP en colones era {facts.coopRate} en las
          cooperativas y {facts.bankRate} en los bancos.
          <Cite source={SOURCES.CDP_EL_FINANCIERO} />
        </p>
        <p>
          En 2024 cayeron dos entidades supervisadas. En Coopeservidores,{' '}
          {facts.coopeCovered} de los clientes tenía menos de {facts.fgdCap} y
          recuperó todo; quienes tenían más recuperaron {facts.coopeRecovered}{' '}
          de lo que pasaba del tope.
          <Cite source={SOURCES.COOPESERVIDORES_2025} /> La intervención fue el
          13 de mayo de 2024 y los pagos a quienes tenían hasta {facts.fgdCap}{' '}
          empezaron el 28 de agosto; el capital social de los asociados no tenía
          cobertura.
          <Cite source={SOURCES.COOPESERVIDORES_2024} /> En Desyfin, quienes
          pasaban del tope recibieron {facts.desyfinPaid} del exceso en el
          primer pago.
          <Cite source={SOURCES.DESYFIN} />
        </p>
      </Prose>
    </LessonSection>
  )
}
