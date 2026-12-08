import { CiteList } from '@/app/(es)/bots-de-trading/components/cite-list'
import { PartExplorer } from '@/app/en/bots-de-trading/components/part-explorer'
import {
  HOSTING_COLUMNS,
  HOSTING_ROWS,
  HOSTING_SOURCES,
  SOURCES,
  TERMS,
} from '@/app/en/bots-de-trading/constants'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const PartsSection = () => (
  <LessonSection
    id='piezas'
    title='A bot is six parts, and each one fails in its own way'
  >
    <Prose>
      <p>
        A <Term term={TERMS.BOT}>trading bot</Term> is a program that reads
        prices, applies rules written in advance and sends orders without a
        person approving each one. It talks to the broker through an{' '}
        <Term term={TERMS.API}>API</Term>, the entry point the broker opens to
        programs, and gets into the account with an{' '}
        <Term term={TERMS.LLAVE_API}>API key</Term> that defines what it can do
        there.
      </p>
      <p>
        Inside, it is a chain of six parts. The investment rule lives in only
        one of them, the signal; the other five move data and orders, set limits
        and keep watch. When Knight Capital lost $460 million on August 1, 2012,
        the failures were in the installation of the code, in the alerts, in the
        tracking of orders already filled and in the plan for stopping it.
        <Cite source={SOURCES.SEC_KNIGHT_2013} />
      </p>
    </Prose>
    <PartExplorer />
    <Prose>
      <p>
        The European Union requires each part separately from investment firms
        that trade with algorithms: testing before deployment, a separate test
        environment, limits set in advance, controls before each order,
        real-time monitoring and a function to cancel all pending orders at
        once.
        <Cite source={SOURCES.RTS_6} /> That rule does not apply in Costa Rica,
        but it works as a checklist for a bot of your own.
      </p>
      <h3>Where the bot runs changes the cost and the risk</h3>
      <p>
        A bot has to be switched on while it trades. On your own computer it
        costs almost nothing, but it depends on the power and the internet at
        home: on May 7, 2024, the ICE (Costa Rica’s state electricity company)
        announced that it was activating its electricity rationing procedure
        because of low water flows at its hydroelectric plants and rented
        thermal plants that failed to deliver.
        <Cite source={SOURCES.SEMANARIO_ICE_2024} /> A cloud server removes that
        risk and adds another: your keys are stored on someone else’s machine,
        connected to the internet all the time.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparison'
      title='What it costs to keep a bot running'
      caption={
        <>
          List prices as of December 7, 2026, in dollars per month, added up for
          the example. They are not quotes or recommendations.{' '}
          <CiteList label='Sources' sources={HOSTING_SOURCES} />
        </>
      }
    >
      <CompareTable
        caption='Four ways to keep a bot running, with what each one includes, its monthly cost and what is left up to you.'
        rowHeader='Option'
        columns={HOSTING_COLUMNS}
        rows={HOSTING_ROWS}
      />
    </FigureFrame>
    <Prose>
      <h3>A reconnection can duplicate an order</h3>
      <p>
        The least glamorous part of a bot is knowing which orders it has in the
        market. If the connection drops right after the bot sends an order, it
        does not know whether the order went through, and if it sends it again
        it can buy twice as much.
      </p>
      <p>
        Interactive Brokers asks that each order carry its own number, always
        higher than the previous one, and when the program connects it tells it
        the next valid number.
        <Cite source={SOURCES.IBKR_API_ID} /> At Coinbase, the identifier the
        client sets is mandatory: if it is repeated, the platform does not
        create another order and returns the one that already exists.
        <Cite source={SOURCES.COINBASE_CREAR_ORDEN} /> Alpaca accepts a client
        identifier and recommends following the status of orders through its
        updates stream.
        <Cite source={SOURCES.ALPACA_ORDENES} />
      </p>
      <p>
        <Term term={TERMS.CONCILIACION}>Reconciliation</Term> is the bot’s job:
        after each reconnection, it asks the broker for the open orders and the
        fills, corrects its own record and only then sends anything new. At
        Knight Capital, one part of the system knew that the 212 client orders
        had already been filled, but that information never reached the program
        that sent orders to the market, and that program kept sending.
        <Cite source={SOURCES.SEC_KNIGHT_2013} />
      </p>
    </Prose>
  </LessonSection>
)
