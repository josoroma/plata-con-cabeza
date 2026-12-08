import { EmergencyFundLab } from '@/app/(es)/fundamentos/components/emergency-fund-lab'
import { SOURCES, TERMS } from '@/app/(es)/fundamentos/constants'
import { orderFacts } from '@/app/(es)/fundamentos/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const OrderSection = () => {
  const facts = orderFacts()

  return (
    <LessonSection id='orden' title='Invertir es el cuarto paso'>
      <Prose>
        <p>
          Una inversión necesita tiempo, y solo lo tiene si nada obliga a
          venderla antes. Por eso invertir va de último en una lista de cuatro
          pasos:
        </p>
        <ol>
          <li>
            Gastar menos de lo que entra. Sin un sobrante cada mes no hay qué
            invertir, y cualquier imprevisto termina en deuda.
          </li>
          <li>
            Pagar las deudas caras, como el saldo de una tarjeta que no se
            cancela completo cada mes.
          </li>
          <li>
            Tener un fondo de emergencia que se pueda sacar rápido y sin
            pérdida.
          </li>
          <li>Invertir lo que sobra, a plazos que calcen con cada meta.</li>
        </ol>
        <p>
          La deuda va antes por aritmética. En {facts.ratesPeriod}, los
          préstamos en colones se pactaron en promedio a {facts.lending} anual y
          los depósitos, a {facts.deposit}.
          <Cite source={SOURCES.BCCR_IMCE} /> Cada colón que se abona a un
          préstamo deja de generar sus intereses, con un resultado seguro. Para
          dejar más plata que ese abono, una inversión tendría que rendir más
          que la tasa del préstamo año tras año, y ese rendimiento no está
          asegurado.
        </p>
        <p>
          El <Term term={TERMS.FONDO_DE_EMERGENCIA}>fondo de emergencia</Term>{' '}
          es plata apartada para lo que no se planea: una incapacidad, un
          despido, el carro que se varó. Sin él, el imprevisto se paga con
          tarjeta o vendiendo una inversión cuando está abajo. Cuántos meses de
          gastos cubrir depende de qué tan estable es su ingreso y de cuántas
          personas dependen de él. Pruebe con sus números.
        </p>
      </Prose>
      <EmergencyFundLab />
      <Prose>
        <p>
          En ese fondo pesa más la <Term term={TERMS.LIQUIDEZ}>liquidez</Term>,
          poder sacar la plata rápido y sin perder, que el rendimiento. Por eso
          suele estar en una cuenta de ahorro, en un{' '}
          <Term term={TERMS.CDP}>CDP</Term> corto o en un fondo de inversión de
          mercado de dinero. Cada opción tiene su letra menuda. Algunas
          entidades no permiten cancelar un CDP antes del vencimiento y otras
          cobran una comisión por hacerlo.
          <Cite source={SOURCES.NACION_CDP_2026} /> Un fondo de mercado de
          dinero devuelve la plata en un máximo de {facts.moneyMarketDays} días,
          <Cite source={SOURCES.SUGEVAL_EN_QUE_INVERTIR} /> pero queda fuera de
          la <Term term={TERMS.FGD}>garantía de depósitos</Term>, que no cubre
          los fondos de inversión.
          <Cite source={SOURCES.OBSERVADOR_FGD_2021} />
        </p>
        <p>
          Si usted es asalariado, ya invierte aunque no lo haya decidido. Cada
          mes, {facts.rop} de su salario va a su{' '}
          <Term term={TERMS.ROP}>ROP</Term>, la pensión complementaria
          obligatoria: {facts.ropWorker} lo pone usted y {facts.ropEmployer}, su
          patrono.
          <Cite source={SOURCES.ROP_LA_NACION} /> El patrono aporta además{' '}
          {facts.fcl} de su salario al <Term term={TERMS.FCL}>FCL</Term>, que se
          puede retirar después de {facts.fclYears} años continuos con el mismo
          patrono o al terminar la relación laboral.
          <Cite source={SOURCES.FCL_BAC} />
        </p>
      </Prose>
    </LessonSection>
  )
}
