import type { LiveSnapshot } from '@/app/api/bitcoin/schema'
import {
  BLOCKS_PER_YEAR,
  DCA_UNIT,
  MAX_SUPPLY,
  MINE_LIMIT,
  PREVIOUS_HASH,
  SAVED_SNAPSHOT,
} from '@/app/(es)/bitcoin-y-cripto/constants'
import type {
  CostFieldId,
  DcaStart,
  FieldValues,
  HistoryMode,
  HistoryView,
  ImpactFieldId,
  LiveView,
  MineResult,
} from '@/app/(es)/bitcoin-y-cripto/types'
import {
  blocksToHalving,
  dcaGain,
  eraOf,
  expectedAttempts,
  heightAtYear,
  historyData,
  sha256,
  subsidyAt,
  supplyAt,
  supplyPoint,
} from '@/app/(es)/bitcoin-y-cripto/utils'
import {
  DCA_STARTS,
  HISTORY_VIEWS,
  MINING_PAYLOADS,
} from '@/app/en/bitcoin-y-cripto/constants'
import type { ChartDatum } from '@/lib/charts/types'
import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import {
  formatBitcoin,
  formatColones,
  formatDate,
  formatDateTime,
  formatDollars,
  formatNumber,
  formatPercent,
  formatSignedPercent,
} from '@/lib/format-en/utils'

// The English text of the lesson. SHA-256, the issuance schedule and the
// rest of the maths come from the Spanish route's utils.

/* ── Mining demo ───────────────────────────────────────────────────────── */

export const payloadText = (payload: string) =>
  MINING_PAYLOADS.find((item) => item.value === payload)?.text ??
  MINING_PAYLOADS[0].text

/** The text that gets hashed: previous block, the English contents and nonce. */
export const blockText = (payload: string, nonce: number) =>
  `${PREVIOUS_HASH}|${payloadText(payload)}|${nonce}`

export const hashBlock = (payload: string, nonce: number) =>
  sha256(blockText(payload, nonce))

/** Tries nonces one after another until a hash meets the target or the limit runs out. */
export const mine = (
  payload: string,
  difficulty: number,
  from: number,
  limit = MINE_LIMIT,
): MineResult => {
  const target = '0'.repeat(difficulty)
  for (let step = 0; step < limit; step += 1) {
    const nonce = from + step
    if (hashBlock(payload, nonce).startsWith(target)) {
      return { nonce, attempts: step + 1, isFound: true }
    }
  }
  return { nonce: from + limit - 1, attempts: limit, isFound: false }
}

export const miningStats = (
  nonce: number,
  attempts: number,
  difficulty: number,
  isValid: boolean,
): StatItem[] => [
  { id: 'nonce', label: 'Nonce', value: formatNumber(nonce) },
  {
    id: 'attempts',
    label: 'Attempts',
    value: formatNumber(attempts),
    hint: 'Since the last change',
  },
  {
    id: 'expected',
    label: 'Expected attempts',
    value: formatNumber(expectedAttempts(difficulty)),
    hint: 'On average, at this difficulty',
  },
  {
    id: 'state',
    label: 'Block',
    value: isValid ? 'Valid' : 'Not valid',
    tone: isValid ? 'good' : 'bad',
  },
]

export const miningReading = (isValid: boolean, difficulty: number) =>
  isValid
    ? `This hash starts with ${difficulty} ${difficulty === 1 ? 'zero' : 'zeros'}, so the block meets the target. Change the contents and you will see the hash stop working: all the work would have to be done again. That is why rewriting old blocks is so expensive.`
    : `The hash does not start with ${difficulty} ${difficulty === 1 ? 'zero' : 'zeros'}. There is no shortcut to getting it right: the only option is to try another nonce. Each extra zero multiplies the attempts needed by 16.`

/* ── Supply schedule ───────────────────────────────────────────────────── */

export const supplyStats = (year: number): StatItem[] => {
  const height = heightAtYear(year)
  const supply = supplyAt(height)
  const era = eraOf(height)
  return [
    {
      id: 'subsidy',
      label: 'New coins per block',
      value: formatNumber(subsidyAt(height), 4),
      hint: `After ${formatNumber(era)} ${era === 1 ? 'halving' : 'halvings'}`,
    },
    {
      id: 'supply',
      label: 'Coins issued',
      value: `${formatNumber(supply / 1e6, 2)}M`,
      hint: 'Millions of BTC, at the start of the year',
    },
    {
      id: 'share',
      label: 'Of the maximum',
      value: formatPercent(supply / MAX_SUPPLY, 1),
      hint: 'Out of 21 million',
    },
    {
      id: 'rate',
      label: 'Issuance that year',
      value: formatPercent(supplyPoint(year).rate / 100, 2),
      hint: 'Relative to coins already issued',
      tone: 'accent',
    },
  ]
}

export const supplyReading = (year: number) => {
  const point = supplyPoint(year)
  const share = formatPercent((point.supply * 1e6) / MAX_SUPPLY, 1)
  return point.rate > 1
    ? `At the start of ${year}, ${share} of all possible bitcoins already existed, and that year’s issuance still added ${formatPercent(point.rate / 100, 1)}. The first owners received coins much faster than those who came later.`
    : `At the start of ${year}, ${share} of the maximum exists and annual issuance is around ${formatPercent(point.rate / 100, 2)}. With so few new coins, what moves the price is how many people want to buy or sell the ones that already exist.`
}

/* ── Live panel ────────────────────────────────────────────────────────── */

/** "2 to 5 sat/vB", or "1 sat/vB" when both estimates agree. */
export const feeRange = (slow: number, fast: number) =>
  slow === fast
    ? `${formatNumber(fast)} sat/vB`
    : `${formatNumber(slow)} to ${formatNumber(fast)} sat/vB`

export const liveView = (snapshot: LiveSnapshot | null): LiveView => {
  const price = snapshot?.priceUsd ?? SAVED_SNAPSHOT.priceUsd
  const rate = snapshot?.colonesPerDollar ?? SAVED_SNAPSHOT.colonesPerDollar
  const height = snapshot?.height ?? SAVED_SNAPSHOT.height
  const feeFast = snapshot?.feeFast ?? SAVED_SNAPSHOT.feeFast
  const feeSlow = snapshot?.feeSlow ?? SAVED_SNAPSHOT.feeSlow
  const supply = supplyAt(height)

  return {
    status: snapshot?.priceUsd
      ? `Data retrieved on ${formatDateTime(snapshot.takenAt)}, Costa Rica time.`
      : `Data saved on ${formatDate(SAVED_SNAPSHOT.asOf)}. It updates on its own when there is a connection.`,
    stats: [
      {
        id: 'usd',
        label: 'One bitcoin in dollars',
        value: formatDollars(price),
        tone: 'accent',
      },
      {
        id: 'crc',
        label: 'One bitcoin in colones',
        value: formatColones(price * rate),
        hint: `At ₡${formatNumber(rate, 2)} per dollar`,
      },
      {
        id: 'sats',
        label: '₡1,000 buys',
        value: `${formatNumber((1000 / (price * rate)) * 1e8)} sats`,
        hint: 'Satoshis: hundred-millionths of a bitcoin',
      },
      {
        id: 'fee',
        label: 'Network fee',
        value: feeRange(feeSlow, feeFast),
        hint:
          feeSlow === feeFast
            ? 'The same for the next block as for an hour from now'
            : 'From one hour to the next block',
      },
    ],
    network: [
      { id: 'height', label: 'Blocks mined', value: formatNumber(height) },
      {
        id: 'supply',
        label: 'Bitcoins issued',
        value: formatNumber(supply),
        hint: `${formatPercent(supply / MAX_SUPPLY, 2)} of 21 million`,
      },
      {
        id: 'subsidy',
        label: 'New per block',
        value: formatBitcoin(subsidyAt(height)),
      },
      {
        id: 'halving',
        label: 'Blocks to the next halving',
        value: formatNumber(blocksToHalving(height)),
        hint: `About ${formatNumber(blocksToHalving(height) / BLOCKS_PER_YEAR, 1)} years at ten minutes per block`,
      },
    ],
  }
}

/* ── Price history ─────────────────────────────────────────────────────── */

export const historyView = (mode: HistoryMode): HistoryView => ({
  ...HISTORY_VIEWS[mode],
  data: historyData(mode),
})

/* ── Periodic purchases ────────────────────────────────────────────────── */

export const dcaOptions = (): ChoiceOption[] =>
  DCA_STARTS.map((start) => ({ value: start.id, label: start.label }))

export const findDcaStart = (id: string): DcaStart =>
  DCA_STARTS.find((start) => start.id === id) ?? DCA_STARTS[0]

export const dcaChart = (): ChartDatum[] =>
  DCA_STARTS.map((start) => {
    const gain = dcaGain(start)
    return {
      start: start.label,
      gain,
      fill: gain >= 0 ? 'var(--bull)' : 'var(--bear)',
    }
  })

export const dcaStats = (start: DcaStart, monthly: number): StatItem[] => {
  const scale = monthly / DCA_UNIT
  const gain = dcaGain(start)
  return [
    {
      id: 'invested',
      label: 'Put in',
      value: formatDollars(start.invested * scale),
      hint: `${formatNumber(start.purchases)} monthly purchases`,
    },
    {
      id: 'value',
      label: 'Value on December 6, 2026',
      value: formatDollars(start.value * scale),
    },
    {
      id: 'gain',
      label: 'Result',
      value: formatSignedPercent(gain),
      tone: gain >= 0 ? 'good' : 'bad',
    },
    {
      id: 'lump',
      label: 'All at once',
      value: formatSignedPercent(start.lumpGain / 100),
      hint: 'The same total, on the first day',
      tone: start.lumpGain >= 0 ? 'good' : 'bad',
    },
  ]
}

export const dcaReading = (start: DcaStart) => {
  const gain = dcaGain(start)
  const versus =
    start.lumpGain / 100 > gain
      ? 'Putting everything in on the first day would have ended better, because the price rose afterwards.'
      : 'Spreading the purchases out ended better than putting everything in on the first day, because the price fell afterwards.'
  return gain >= 0
    ? `Someone who started in ${start.when} and kept buying has more today than they put in. ${versus} That result went through falls of more than 70% along the way.`
    : `Someone who started in ${start.when} has less today than they put in, even though they bought every month. ${versus} Buying a little at a time lowers the average price, but it does not prevent losses when the market falls.`
}

/* ── Size of the position ──────────────────────────────────────────────── */

export const impactStats = ({
  weight,
  fall,
  portfolio,
}: FieldValues<ImpactFieldId>): StatItem[] => {
  const position = portfolio * weight
  const loss = position * fall
  return [
    { id: 'position', label: 'In bitcoin', value: formatDollars(position) },
    {
      id: 'loss',
      label: 'Loss in dollars',
      value: formatDollars(loss),
      tone: 'bad',
    },
    {
      id: 'share',
      label: 'Loss on the total',
      value: formatSignedPercent(-weight * fall),
      tone: 'bad',
    },
    {
      id: 'after',
      label: 'Weight after the fall',
      value: formatPercent(
        portfolio - loss > 0 ? (position - loss) / (portfolio - loss) : 0,
      ),
    },
  ]
}

export const impactReading = ({ weight, fall }: FieldValues<ImpactFieldId>) => {
  const hit = weight * fall
  if (hit < 0.05) {
    return `With ${formatPercent(weight, 0)} in bitcoin, a ${formatPercent(fall, 0)} fall takes ${formatPercent(hit)} off the total. It hurts, but the rest of the portfolio stays almost intact.`
  }
  if (hit < 0.2) {
    return `With ${formatPercent(weight, 0)} in bitcoin, a ${formatPercent(fall, 0)} fall takes ${formatPercent(hit)} off the total. That is a loss comparable to a bad year on the stock market, caused by a single position.`
  }
  return `With ${formatPercent(weight, 0)} in bitcoin, a ${formatPercent(fall, 0)} fall takes ${formatPercent(hit)} off the total. At that size, the whole portfolio behaves like bitcoin.`
}

/* ── Cost of buying ────────────────────────────────────────────────────── */

export const costStats = ({
  amount,
  fee,
  spread,
  withdrawal,
}: FieldValues<CostFieldId>): StatItem[] => {
  const rate = SAVED_SNAPSHOT.colonesPerDollar
  const spreadCost = amount * spread
  const feeCost = (amount - spreadCost) * fee
  const withdrawalCost = withdrawal * rate
  const total = spreadCost + feeCost + withdrawalCost
  const net = Math.max(amount - total, 0)
  return [
    {
      id: 'total',
      label: 'Total cost',
      value: formatColones(total),
      tone: 'bad',
    },
    {
      id: 'share',
      label: 'Of what you put in',
      value: formatPercent(amount > 0 ? total / amount : 0),
    },
    {
      id: 'net',
      label: 'Left invested',
      value: formatColones(net),
    },
    {
      id: 'breakeven',
      label: 'Rise needed to break even',
      value: formatSignedPercent(net > 0 ? amount / net - 1 : 0),
      hint: 'Before paying to sell',
      tone: 'accent',
    },
  ]
}

export const costReading = ({
  amount,
  spread,
  withdrawal,
}: FieldValues<CostFieldId>) => {
  const withdrawalShare =
    amount > 0 ? (withdrawal * SAVED_SNAPSHOT.colonesPerDollar) / amount : 0
  if (withdrawalShare > 0.03) {
    return 'On small amounts, the fixed withdrawal fee weighs more than everything else. That is why many people build up several purchases before moving the coins to their own wallet.'
  }
  if (spread > 0.02) {
    return 'The biggest cost is in the price you are sold at, not in the fee the platform advertises. In the person-to-person market it pays to compare the price in the ad with the day’s exchange rate.'
  }
  return 'With a price close to the reference rate, what is left is the platform’s fee. Selling later has similar costs, so the round trip costs roughly double.'
}

/* ── Drills ────────────────────────────────────────────────────────────── */

export const drillProgress = (index: number, total: number) =>
  `Case ${(index % total) + 1} of ${total}`

export const drillScore = (hits: number, answered: number) =>
  `${hits} of ${answered}`
