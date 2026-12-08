import { ArbitrageDemo } from '@/app/en/etfs/components/arbitrage-demo'
import { SOURCES, TERMS } from '@/app/en/etfs/constants'
import { closedFundFacts } from '@/app/en/etfs/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const PriceSection = () => {
  const facts = closedFundFacts()

  return (
    <LessonSection id='precio' title='Why the price follows the basket'>
      <Prose>
        <p>
          An ETF has two numbers. Buyers and sellers set the price on the
          exchange, trade by trade. The fund calculates the net asset value from
          the prices of what it holds. When the price sits above the value of
          the basket, the ETF trades at a{' '}
          <Term term={TERMS.PRIMA_Y_DESCUENTO}>premium</Term>; when it sits
          below, at a discount.
        </p>
        <p>
          The gap does not grow much, thanks to{' '}
          <Term term={TERMS.PARTICIPANTE_AUTORIZADO}>
            authorised participants
          </Term>
          : large financial institutions with a contract to create and redeem
          the fund’s shares in large blocks. They hand the fund the basket of
          securities, cash or both, and receive new shares, or they go the other
          way.
          <Cite source={SOURCES.WIKIPEDIA_ETF} />
        </p>
        <p>
          If the ETF trades at a premium, it pays the authorised participant to
          buy the stocks in the basket, swap them with the fund for new shares
          and sell those on the exchange. That extra supply pushes the price
          down. At a discount it does the opposite: it buys shares on the
          exchange, redeems them for the stocks and sells the stocks. Trading
          costs, time and risk limit that arbitrage, so the price does not
          always match the value of the basket.
          <Cite source={SOURCES.WIKIPEDIA_ETF} />
        </p>
        <p>
          In the lab, pick a starting premium or discount and a cost of
          arbitrage, then advance round by round.
        </p>
      </Prose>
      <ArbitrageDemo />
      <Callout tone='cuidado' title='A market order accepts any price'>
        <p>
          A <Term term={TERMS.ORDEN_MERCADO}>market order</Term> buys at the
          best price on screen at that moment. If the fund trades thinly or the
          market moves fast, that price can end up far from the value of the
          basket, and you pay the difference. A{' '}
          <Term term={TERMS.ORDEN_LIMITE}>limit order</Term> sets the most you
          are willing to pay; in exchange, it may not be filled.
        </p>
      </Callout>
      <Callout
        tone='tico'
        title='Without redemptions, the price comes loose from the value'
      >
        <p>
          Shares of a local closed-end fund are not created or redeemed on
          request: they only change hands on the exchange.
          <Cite source={SOURCES.SUGEVAL_EN_QUE_INVERTIR} /> Without that
          arbitrage, the price can drift far from the book value. After a
          transaction on {facts.date}, each share of the non-diversified real
          estate fund of BCR SAFI (Banco de Costa Rica’s fund manager) went from{' '}
          {facts.before} to {facts.after} on the books, while the price on the
          exchange stayed at {facts.price}, {facts.discount} lower.
          <Cite source={SOURCES.NACION_BCR_FONDO} /> It is an extreme case, from
          a single fund.
        </p>
      </Callout>
    </LessonSection>
  )
}
