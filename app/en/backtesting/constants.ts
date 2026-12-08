import type {
  CurrencyMode,
  DataCase,
  Flaw,
  Frequency,
  MetricsFieldId,
  OverfitFieldId,
  PersistenceDatum,
  ResampleMode,
  StwRow,
  TrackFieldId,
  TurnoverFieldId,
  WindowKindStyle,
} from '@/app/(es)/backtesting/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import { SHARED_TERMS_EN } from '@/lib/glossary/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import { SHARED_SOURCES_EN } from '@/lib/sources/constants'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'backtesting'

export const SECTIONS: LessonSectionLink[] = [
  {
    id: 'metricas',
    title: 'The flashiest number in a test is the one that repeats least',
  },
  { id: 'intentos', title: 'Enough attempts will manufacture a winner' },
  { id: 'datos', title: 'The data can lie before the first order' },
  {
    id: 'costos',
    title: 'Every round trip pays a toll, and turnover multiplies it',
  },
  { id: 'validacion', title: 'Set the test data aside before you look' },
  { id: 'historial', title: 'Believing a Sharpe ratio takes years' },
  { id: 'repaso', title: 'Review' },
]

/* ── metrics ── */

/** Wiecki, Campbell, Lent and Stauth (2016): R² between the backtest and out-of-sample values of each metric. */
export const PERSISTENCE: PersistenceDatum[] = [
  { id: 'volatilidad', label: 'Volatility', share: 0.67 },
  { id: 'caida', label: 'Max drawdown', share: 0.34 },
  { id: 'sharpe', label: 'Sharpe', share: 0.02 },
  { id: 'sortino', label: 'Sortino', share: 0.02 },
  { id: 'rendimiento', label: 'Return', share: 0.015 },
]

export const PERSISTENCE_SERIES: ChartSeries[] = [
  { key: 'share', label: 'Share of the variation explained', color: 'signal' },
]

export const METRIC_COLUMNS: CompareColumn[] = [
  { id: 'calculo', label: 'How it is calculated' },
  { id: 'esconde', label: 'What it can hide' },
]

export const METRIC_ROWS: CompareRow[] = [
  {
    id: 'cagr',
    label: 'Compound annual growth rate',
    cells: {
      calculo:
        'Final value divided by initial value, raised to 1 over the years of the test, minus 1.',
      esconde: 'In a short test, the start and end dates decide it.',
    },
  },
  {
    id: 'volatilidad',
    label: 'Annual volatility',
    cells: {
      calculo: 'Standard deviation of returns, scaled to a year.',
      esconde: 'It counts rises the same as falls.',
    },
  },
  {
    id: 'sharpe',
    label: 'Sharpe ratio',
    cells: {
      calculo:
        'Average return above a reference rate, divided by its standard deviation. MetaTrader 5 uses a rate of zero.',
      esconde:
        'Scaling it to a year assumes that one period’s return does not depend on the previous one. It does not see rare but large losses that have not happened yet.',
    },
  },
  {
    id: 'sortino',
    label: 'Sortino ratio',
    cells: {
      calculo:
        'Like the Sharpe ratio, but the denominator counts only returns below a minimum acceptable level.',
      esconde:
        'With few falls in the sample, the denominator is small and the number inflates.',
    },
  },
  {
    id: 'caida',
    label: 'Maximum drawdown',
    cells: {
      calculo: 'Largest fall from a peak to the low that followed it.',
      esconde:
        'It can only grow with the length of the test: the one from two years is not the worst that can come.',
    },
  },
  {
    id: 'factor',
    label: 'Profit factor',
    cells: {
      calculo: 'Sum of the gains divided by sum of the losses.',
      esconde: 'Above 1 before costs can end up below 1 after them.',
    },
  },
  {
    id: 'esperanza',
    label: 'Expectancy per trade',
    cells: {
      calculo: 'Average result of each trade, after costs.',
      esconde: 'With few trades, its margin of error is large.',
    },
  },
  {
    id: 'aciertos',
    label: 'Win rate',
    cells: {
      calculo: 'Winning trades divided by total trades.',
      esconde:
        'It can be 90% with negative expectancy if the losses are large.',
    },
  },
  {
    id: 'operaciones',
    label: 'Number of trades',
    cells: {
      calculo: 'How many trades the test had.',
      esconde:
        'It is the sample size. Without it, no other number can be judged.',
    },
  },
]

/* ── metrics lab ── */

export const METRICS_FIELDS: SliderDefinition<MetricsFieldId>[] = [
  {
    id: 'edge',
    label: 'Real edge per trade (assumption)',
    min: 0,
    max: 0.01,
    step: 0.0005,
    initial: 0.002,
    format: 'percent-fine',
  },
  {
    id: 'volatility',
    label: 'Typical variation of each trade (assumption)',
    min: 0.005,
    max: 0.05,
    step: 0.0025,
    initial: 0.02,
    format: 'percent',
  },
  {
    id: 'trades',
    label: 'Trades in the test',
    min: 20,
    max: 500,
    step: 10,
    initial: 100,
    format: 'number',
  },
]

export const METRICS_SERIES: ChartSeries[] = [
  { key: 'cuenta', label: 'Account in this sample', color: 'signal' },
  {
    key: 'esperada',
    label: 'If every trade returned exactly the real edge',
    color: 'muted',
    dashed: true,
  },
]

/* ── trials ── */

export const STW_COLUMNS: CompareColumn[] = [
  { id: 'tramo', label: 'Segment' },
  { id: 'rendimiento', label: 'Annual return of the best rule' },
  { id: 'nominal', label: 'Uncorrected p-value' },
  { id: 'corregido', label: 'p-value corrected for the search' },
]

/** Sullivan, Timmermann and White (1999), Table III: the best rule by mean return. */
export const STW_ROWS: StwRow[] = [
  {
    id: 'dentro-pocas',
    label: '1897–1986, 26 rules',
    stretch: 'In sample',
    bestReturn: 0.1011,
    nominal: 0,
    adjusted: 0,
  },
  {
    id: 'dentro-todas',
    label: '1897–1986, 7,846 rules',
    stretch: 'In sample',
    bestReturn: 0.1865,
    nominal: 0,
    adjusted: 0,
  },
  {
    id: 'fuera-pocas',
    label: '1987–1996, 26 rules',
    stretch: 'Out of sample',
    bestReturn: 0.0863,
    nominal: 0.055,
    adjusted: 0.154,
  },
  {
    id: 'fuera-todas',
    label: '1987–1996, 7,846 rules',
    stretch: 'Out of sample',
    bestReturn: 0.1441,
    nominal: 0.004,
    adjusted: 0.341,
  },
  {
    id: 'futuros-pocas',
    label: 'Futures, 1984–1996, 26 rules',
    stretch: 'S&P 500 futures',
    bestReturn: 0.0425,
    nominal: 0.204,
    adjusted: 0.421,
  },
  {
    id: 'futuros-todas',
    label: 'Futures, 1984–1996, 7,846 rules',
    stretch: 'S&P 500 futures',
    bestReturn: 0.0943,
    nominal: 0.042,
    adjusted: 0.908,
  },
]

/* ── overfitting lab ── */

export const OVERFIT_FIELDS: SliderDefinition<OverfitFieldId>[] = [
  {
    id: 'trials',
    label: 'Variants tested, none with an edge',
    min: 1,
    max: 1000,
    step: 1,
    initial: 100,
    format: 'number',
  },
  {
    id: 'years',
    label: 'Years of data to pick the best one',
    min: 1,
    max: 15,
    step: 1,
    initial: 5,
    format: 'years',
  },
  {
    id: 'reported',
    label: 'Annual Sharpe shown in an ad',
    min: 0,
    max: 3,
    step: 0.05,
    initial: 1.5,
    format: 'decimal',
  },
]

export const OVERFIT_SERIES: ChartSeries[] = [
  { key: 'dentro', label: 'Years in which it was chosen', color: 'signal' },
  { key: 'fuera', label: 'Two years later', color: 'alt' },
]

/* ── data drill ── */

export const FLAWS: Flaw[] = [
  { id: 'ajustes', name: 'Split and dividend adjustments' },
  { id: 'deslistadas', name: 'Missing the ones that disappeared' },
  { id: 'fechas', name: 'Data that did not exist yet' },
  { id: 'horarios', name: 'Misaligned clocks' },
  { id: 'repintado', name: 'An indicator that repaints' },
  { id: 'ejecucion', name: 'Overly optimistic execution' },
]

/** Same ids and order as the Spanish cases, so both editions deal the same rounds. */
export const DATA_CASES: DataCase[] = [
  {
    id: 'stop-ajustado',
    text: 'My rule sells if the stock touches $40. To test it I used the adjusted close column for the whole history.',
    flaw: 'ajustes',
    explanation:
      'The adjusted close corrects old prices backwards for every dividend and every split, so that $40 is not the price the market saw that day. Returns are measured with the adjusted series; a stop, a limit or a dollar filter is tested with the prices that existed.',
  },
  {
    id: 'split-sin-ajustar',
    text: 'The test uses unadjusted closes. Its best trade was a short sale that gained almost half the price overnight, just when the company split each share in two.',
    flaw: 'ajustes',
    explanation:
      'A 2-for-1 split cuts the price in half without anyone losing money. Unadjusted, the series shows a fall that never happened and the test books an impossible gain.',
  },
  {
    id: 'indice-de-hoy',
    text: 'I used yfinance to download the prices of the companies that make up the Russell 2000 today, and tested from 2005 a rule that buys the ones that fell most in the month.',
    flaw: 'deslistadas',
    explanation:
      'Today’s list does not include the companies that went bankrupt or stopped trading since 2005, which are exactly the ones that hurt a rule that buys falls the most. And even with the list from back then, a download based on Yahoo would probably not bring the prices of the ones that no longer trade.',
  },
  {
    id: 'fondos-vivos',
    text: 'I compared the stock funds that exist today against their index, with their results over the last twenty years. Almost all of them beat it.',
    flaw: 'deslistadas',
    explanation:
      'Funds that closed or merged, mostly because of poor results, no longer appear on the list. The longer the sample, the more funds are missing and the more the average of the ones left is inflated.',
  },
  {
    id: 'utilidades-de-hoy',
    text: 'Each quarter, the rule buys the companies with the best earnings according to the accounting database I downloaded this year.',
    flaw: 'fechas',
    explanation:
      'Accounting databases correct and rearrange figures after they are published. What they say today is not what was known on the date of each purchase; for that you need data stored as they were on each date.',
  },
  {
    id: 'empleo-revisado',
    text: 'I buy bonds on the day the US jobs report comes out, if it is weak. I took the jobs series as it appears today.',
    flaw: 'fechas',
    explanation:
      'The jobs figure is revised after it is published. The one that moved the market that day may differ from the one in the series today. ALFRED, from the Federal Reserve Bank of St. Louis, keeps every version with its date.',
  },
  {
    id: 'colones-de-hoy',
    text: 'I converted the dollar results from 2015 to 2025 into colones at today’s exchange rate, to see how much I would have made in colones.',
    flaw: 'fechas',
    explanation:
      'Each purchase and each sale would have been made at the exchange rate of its date. With today’s rate for every year, the result in colones uses a price nobody knew back then.',
  },
  {
    id: 'bitcoin-misma-fecha',
    text: 'When the S&P 500 closes higher, the rule buys bitcoin at the open of the daily candle that carries that same date.',
    flaw: 'horarios',
    explanation:
      'Bitcoin daily candles are usually dated in UTC, as Binance does unless it is asked for another time zone: the one labelled Monday opens on Sunday at 6:00 p.m. in Costa Rica. The test buys at that open with a New York close that arrives almost a day later.',
  },
  {
    id: 'hora-fija',
    text: 'My five-minute bars come in New York time. To match them with my alerts, which I log in Costa Rica time, I subtracted two hours from all of them, all year round.',
    flaw: 'horarios',
    explanation:
      'Costa Rica does not change its clocks, but New York does. While New York is on daylight saving time, from March to November, subtracting two hours is correct. The rest of the year the difference is one hour, so in those months each bar was stamped an hour earlier than when it happened, and the test used prices that did not exist yet when the alert went off.',
  },
  {
    id: 'flechas-perfectas',
    text: 'The indicator I bought puts a buy arrow right at every bottom on the chart. In the test it is right almost every time.',
    flaw: 'repintado',
    explanation:
      'To mark the exact bottom, the indicator waits several candles and draws the arrow backwards. Live, the arrow shows up late or not at all. The historical chart looks better than it looked at the time.',
  },
  {
    id: 'vela-abierta',
    text: 'The alert fires when the RSI of the one-hour candle crosses 30, even if the candle has not closed yet.',
    flaw: 'repintado',
    explanation:
      'In the test every candle has already closed and the cross is seen only once. Live, the RSI of the open candle can cross back and forth several times before the close, and the alert fires on crosses the test never saw.',
  },
  {
    id: 'heikin-ashi',
    text: 'I tested the strategy in TradingView on a Heikin Ashi chart, because the candles look cleaner there.',
    flaw: 'ejecucion',
    explanation:
      'Heikin Ashi candles average prices, so the test buys and sells at prices that did not exist. TradingView’s manual warns that strategies on that type of chart usually give unrealistic results.',
  },
  {
    id: 'mismo-cierre',
    text: 'I turned on the option that fills each order at the close of the same candle that generated it.',
    flaw: 'ejecucion',
    explanation:
      'The test looks at the close and buys at that same price at the same instant, something that cannot be done live. TradingView’s manual says that option is usually unrealistic; if it is not turned on, orders fill at the open of the next candle.',
  },
]

/* ── costs ── */

export const TURNOVER_FIELDS: SliderDefinition<TurnoverFieldId>[] = [
  {
    id: 'edge',
    label: 'Gross edge per year, before costs (assumption)',
    min: 0,
    max: 0.2,
    step: 0.005,
    initial: 0.08,
    format: 'percent',
  },
  {
    id: 'trips',
    label: 'Round trips per year: buying and selling the whole account',
    min: 1,
    max: 120,
    step: 1,
    initial: 24,
    format: 'number',
  },
  {
    id: 'account',
    label: 'Size of each order',
    min: 100,
    max: 20000,
    step: 100,
    initial: 2000,
    format: 'dollars',
  },
  {
    id: 'commission',
    label: 'Commission per order',
    min: 0,
    max: 5,
    step: 0.05,
    initial: 1,
    format: 'dollars-cents',
  },
  {
    id: 'spread',
    label: 'Spread and slippage per order (assumption)',
    min: 0,
    max: 0.01,
    step: 0.0005,
    initial: 0.001,
    format: 'percent-fine',
  },
]

export const CURRENCY_OPTIONS: ChoiceOption<CurrencyMode>[] = [
  { value: 'dolares', label: 'You have dollars' },
  { value: 'colones', label: 'You change colones each year' },
]

export const TURNOVER_SERIES: ChartSeries[] = [
  {
    key: 'bruta',
    label: 'Gross edge',
    color: 'muted',
    dashed: true,
  },
  { key: 'neta', label: 'Result after costs', color: 'signal' },
]

export const COST_COLUMNS: CompareColumn[] = [
  { id: 'costo', label: 'Cost' },
  { id: 'como', label: 'How it is counted' },
  { id: 'fecha', label: 'Figure as of' },
]

/* ── validation ── */

export const WALK_KINDS: WindowKindStyle[] = [
  { id: 'entrenar', label: 'Tune the rule', className: 'bg-signal' },
  {
    id: 'descartar',
    label: 'Dropped (purge)',
    className: 'bg-muted-foreground/40',
  },
  { id: 'probar', label: 'Test once', className: 'bg-bull' },
  {
    id: 'reserva',
    label: 'Final holdout, opened at the end',
    className: 'bg-btc',
  },
]

export const PROTOCOL_STEPS = [
  'The hypothesis and its economic reason, in writing, before looking at the data.',
  'The data, the universe of assets, the cost model and the maximum number of variants, fixed in advance.',
  'A final holdout that is opened only once, at the end.',
  'Development with walk-forward or with purged cross-validation.',
  'The number of variants tested, written down, and the Sharpe ratio discounted for that search.',
  'Neighbouring parameters that work almost as well: a plateau and not a peak.',
  'The trades resampled, to see the range of possible drawdowns.',
  'A paper test of the same code, over a number of trades fixed beforehand, that judges the process and not the profit.',
  'If you move on to live trading, small amounts at first.',
]

export const RESAMPLE_OPTIONS: ChoiceOption<ResampleMode>[] = [
  { value: 'barajar', label: 'Shuffle the order' },
  { value: 'reponer', label: 'Draw with replacement' },
]

export const BOOTSTRAP_SERIES: ChartSeries[] = [
  { key: 'share', label: 'Resampled histories', color: 'muted' },
]

/* ── track record ── */

export const TRACK_FIELDS: SliderDefinition<TrackFieldId>[] = [
  {
    id: 'sharpe',
    label: 'Annual Sharpe you want to prove',
    min: 0.25,
    max: 3,
    step: 0.05,
    initial: 0.5,
    format: 'decimal',
  },
  {
    id: 'skew',
    label: 'Skewness of the returns (0 if they are normal)',
    min: -3,
    max: 1,
    step: 0.1,
    initial: 0,
    format: 'decimal',
  },
  {
    id: 'kurtosis',
    label: 'Kurtosis of the returns (3 if they are normal)',
    min: 3,
    max: 15,
    step: 0.5,
    initial: 3,
    format: 'decimal',
  },
  {
    id: 'years',
    label: 'Years of track record you already have',
    min: 1,
    max: 20,
    step: 1,
    initial: 3,
    format: 'years',
  },
]

/** Same values and periods as the Spanish options; `unit` and `adjective` in English. */
export const FREQUENCY_OPTIONS: Frequency[] = [
  {
    value: 'diaria',
    label: 'Daily data',
    periodsPerYear: 252,
    unit: 'days',
    adjective: 'daily',
  },
  {
    value: 'semanal',
    label: 'Weekly',
    periodsPerYear: 52,
    unit: 'weeks',
    adjective: 'weekly',
  },
  {
    value: 'mensual',
    label: 'Monthly',
    periodsPerYear: 12,
    unit: 'months',
    adjective: 'monthly',
  },
]

export const TRACK_SERIES: ChartSeries[] = [
  { key: 'years', label: 'Years of track record needed', color: 'muted' },
]

export const TOOL_COLUMNS: CompareColumn[] = [
  { id: 'que', label: 'What it is' },
  { id: 'precio', label: 'Licence or price' },
  { id: 'version', label: 'Latest version or change' },
  { id: 'revisar', label: 'What to check' },
]

/** Read on 2026-12-07 from each project's page, GitHub and PyPI. */
export const TOOL_ROWS: CompareRow[] = [
  {
    id: 'quantconnect',
    label: 'QuantConnect',
    cells: {
      que: 'Open-source LEAN engine and a cloud platform.',
      precio:
        'LEAN: Apache-2.0. Cloud: free plan for testing; paper and live trading from $84 a month.',
      version: 'LEAN last changed on December 4, 2026.',
      revisar: 'The free plan does not include paper or live trading.',
    },
  },
  {
    id: 'backtesting-py',
    label: 'backtesting.py',
    cells: {
      que: 'Python library.',
      precio: 'AGPL-3.0.',
      version: '0.6.6, from July 22, 2026.',
      revisar:
        'Commission and spread at zero by default. It fills orders at the open of the next candle.',
    },
  },
  {
    id: 'vectorbt',
    label: 'vectorbt',
    cells: {
      que: 'Python library. PRO is a separate membership.',
      precio:
        'Apache 2.0 with Commons Clause: free, but it cannot be resold. PRO: $25 a month, $225 a year or $500 for life.',
      version: '1.2.2, from November 28, 2026.',
      revisar: 'The PRO page does not detail which features are paid only.',
    },
  },
  {
    id: 'zipline',
    label: 'Zipline-reloaded',
    cells: {
      que: 'Event-driven Python engine. It was Quantopian’s engine.',
      precio: 'Apache-2.0.',
      version: '3.2.1, from October 25, 2026.',
      revisar:
        'It gets bug and compatibility fixes. The sample data ask for a free NASDAQ Data Link key, with an account.',
    },
  },
  {
    id: 'nautilus',
    label: 'NautilusTrader',
    cells: {
      que: 'Event-driven platform with a Rust core.',
      precio: 'LGPL-3.0.',
      version: 'Stable 1.231.0, from August 2, 2026.',
      revisar:
        'It runs the same code in testing and live, but warns that live trading differs.',
    },
  },
  {
    id: 'backtrader',
    label: 'Backtrader',
    cells: {
      que: 'Python library.',
      precio: 'GPL-3.0.',
      version: 'No version or change since April 19, 2023.',
      revisar: 'In practice, unmaintained.',
    },
  },
  {
    id: 'tradingview',
    label: 'TradingView',
    cells: {
      que: 'Charts with a strategy tester in Pine Script.',
      precio: 'Basic plan free; $12.95 to $199.95 a month with annual billing.',
      version: 'Web service.',
      revisar:
        'Deep Backtesting and Bar Magnifier, only in Premium and Ultimate. No commission unless you set one.',
    },
  },
  {
    id: 'metatrader',
    label: 'MetaTrader 5',
    cells: {
      que: 'Platform with a strategy tester.',
      precio: 'Not verified for this course.',
      version: 'Not checked.',
      revisar:
        'Five simulation modes. The pips mode leaves out commissions and swaps.',
    },
  },
]

export const DATA_COLUMNS: CompareColumn[] = [
  { id: 'precio', label: 'Price' },
  { id: 'deslistadas', label: 'Companies no longer listed' },
  { id: 'condiciones', label: 'Terms and limits' },
]

/** Read on 2026-12-07 from each provider's pages. */
export const DATA_ROWS: CompareRow[] = [
  {
    id: 'yfinance',
    label: 'yfinance',
    cells: {
      precio: 'Free. Version 1.8.0, from November 3, 2026.',
      deslistadas:
        'Apparently not: its code treats a symbol with no time zone as probably delisted.',
      condiciones:
        'It is not official and Yahoo does not endorse it. Its README says Yahoo’s API is for personal use only.',
    },
  },
  {
    id: 'alpha-vantage',
    label: 'Alpha Vantage',
    cells: {
      precio: 'Free with 25 requests a day; plans from $49.99 a month.',
      deslistadas: 'Not verified.',
      condiciones:
        'The daily series adjusted for splits and dividends is for paid plans only.',
    },
  },
  {
    id: 'tiingo',
    label: 'Tiingo',
    cells: {
      precio: 'Free with limits; Power plan at $30 a month.',
      deslistadas: 'Its documentation does not say.',
      condiciones:
        'Internal or personal use. It does not allow displaying or sharing the data.',
    },
  },
  {
    id: 'massive',
    label: 'Massive',
    cells: {
      precio:
        'Stocks Advanced, $199 a month. The page did not show the smaller plans.',
      deslistadas: 'Yes: it keeps them marked as inactive.',
      condiciones:
        'A symbol can pass to another company, so the dates need checking.',
    },
  },
  {
    id: 'norgate',
    label: 'Norgate Data',
    cells: {
      precio: 'Platinum, $630 a year; Diamond, $787.50 a year.',
      deslistadas: 'Yes in Platinum and Diamond; not in Silver or Gold.',
      condiciones:
        'Platinum and Diamond also include past members of the indices.',
    },
  },
  {
    id: 'french',
    label: 'Kenneth French’s data library',
    cells: {
      precio: 'Direct download. The page does not state a price.',
      deslistadas: 'Yes: the US data come from CRSP.',
      condiciones: 'They are theoretical portfolios, before costs.',
    },
  },
]

/* ── review ── */

export const KEY_POINTS = [
  'A test’s numbers do not repeat equally. In 888 Quantopian algorithms, the backtest’s volatility and maximum drawdown anticipated the later ones fairly well; the Sharpe ratio and the return, almost not at all.',
  'Every variant tested counts as an attempt. With 5 years of data, about 45 independent variants with no edge at all are enough to expect the best one to show an annual Sharpe ratio of 1. The deflated Sharpe ratio and Harvey and Liu’s haircuts discount that search.',
  'The data can ruin a test before the rule trades: lists without the companies that disappeared, adjusted prices used as real prices, revised figures, misaligned clocks and indicators that repaint.',
  'Costs are charged on every round trip, so more turnover demands more gross edge. From Costa Rica, changing colones to dollars and paying minimum commissions can cost more than the spread of a large fund.',
  'The test data are set aside before you start and opened once. Even so, a short track record proves little: with daily data, a true Sharpe ratio of 0.5 needs about 11 years to be told apart from luck with 95% confidence.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'quantopian',
    prompt:
      'In the study of 888 Quantopian algorithms, which backtest measure best anticipated the one each algorithm had afterwards, out of sample?',
    options: [
      { id: 'a', text: 'The Sharpe ratio.' },
      { id: 'b', text: 'The annual return.' },
      { id: 'c', text: 'The annual volatility.' },
      { id: 'd', text: 'The Sortino ratio.' },
    ],
    answer: 'c',
    explanation:
      'Backtest volatility explained about two thirds of the variation in later volatility, and the maximum drawdown about a third. The Sharpe ratio, the Sortino ratio and the return explained 2% or less. In that group, the backtest anticipated how bumpy the road would be better than how much each algorithm would make.',
  },
  {
    id: 'mejor-de-cien',
    prompt:
      'Someone tests 100 variants of a rule, independent of one another, on 5 years of data and keeps the best one. None has a real edge. What annual Sharpe ratio can you expect from the best one, by luck alone?',
    options: [
      { id: 'a', text: 'About 0, because none has an edge.' },
      { id: 'b', text: 'About 0.2.' },
      { id: 'c', text: 'About 5.' },
      { id: 'd', text: 'About 1.1.' },
    ],
    answer: 'd',
    explanation:
      'The expected maximum of 100 random results sits about 2.5 standard deviations above the average. With 5 years of data, the standard deviation of the measured annual Sharpe ratio is around 1 ÷ √5, about 0.45, so you can expect the best of the 100 to show about 1.1 without having any edge. Out of sample, the expected value is 0. If the variants resemble one another, they count as fewer attempts and the expected maximum falls.',
  },
  {
    id: 'precio-ajustado',
    prompt:
      'A rule sells if the stock touches $40. Which prices do you test that stop with?',
    options: [
      {
        id: 'a',
        text: 'With the prices that existed on each date; the returns, with the adjusted series.',
      },
      {
        id: 'b',
        text: 'With the closes adjusted for splits and dividends, because they are the correct ones.',
      },
      { id: 'c', text: 'With either one: they give the same result.' },
      { id: 'd', text: 'With today’s price, which is the most recent.' },
    ],
    answer: 'a',
    explanation:
      'The adjustment rewrites old prices every time there is a dividend or a split. It is useful for measuring returns, but the adjusted $40 is not the $40 the market saw that day. A condition in dollars, such as a stop, a limit or a price filter, is tested with the original prices.',
  },
  {
    id: 'rotacion',
    prompt:
      'Suppose a strategy has a gross edge of 8% a year and each full round trip (buying and selling the whole account) costs it 0.4%. At how many round trips a year does it end up at zero?',
    options: [
      { id: 'a', text: '8' },
      { id: 'b', text: '20' },
      { id: 'c', text: '32' },
      { id: 'd', text: 'None: with an 8% edge it always wins.' },
    ],
    answer: 'b',
    explanation:
      'Each round trip takes away 0.4%, so 8% ÷ 0.4% = 20 round trips eat up the whole edge. With more turnover, the net result is negative even though the rule has a gross edge. Among the anomalies Novy-Marx and Velikov studied, only two with monthly turnover above 50% kept producing significant profits after costs.',
  },
  {
    id: 'historial',
    prompt:
      'A strategy with a true Sharpe ratio of 0.5 trades every day and its returns are normal. How much track record does it take to rule out, with 95% confidence, that its true Sharpe ratio is 0?',
    options: [
      { id: 'a', text: 'About 6 months.' },
      { id: 'b', text: 'About 2 years.' },
      { id: 'c', text: 'One year, if every month ends positive.' },
      { id: 'd', text: 'Close to 11 years.' },
    ],
    answer: 'd',
    explanation:
      'With daily data and normal returns, the standard error of the measured annual Sharpe ratio is around 1 ÷ √years. To rule out 0 with 95% confidence, the Sharpe ratio has to sit 1.645 standard errors or more from 0, so one of 0.5 needs about (1.645 ÷ 0.5)² years, close to 10.8. Bailey and López de Prado’s minimum track record formula gives the same. A Sharpe ratio of 1 needs about 2.7 years. One winning year says very little about a modest edge.',
  },
]

/* ── sources ── */

export const SOURCES = {
  WIECKI_2016: {
    id: 'wiecki-campbell-lent-stauth-2016',
    short: 'Wiecki et al.',
    title:
      'All that glitters is not gold: Comparing backtest and out-of-sample performance on a large cohort of trading algorithms',
    publisher: 'Quantopian, working paper (SSRN 2745220)',
    url: 'https://c.mql5.com/forextsd/forum/208/All%20that%20Glitters%20Is%20Not%20Gold%20-%20Comparing%20Backtest%20and%20Out-of-Sample%20Performance%20on%20a%20Large%20Cohort%20o.pdf',
    published: '2016',
    accessed: '2026-12-07',
    note: 'Copy of the paper hosted on mql5.com; the SSRN page did not open. 888 US stock algorithms.',
  },
  SHARPE_1994: {
    id: 'sharpe-1994',
    short: 'Sharpe',
    title: 'The Sharpe Ratio',
    publisher:
      'The Journal of Portfolio Management, fall 1994; copy on the author’s site',
    url: 'https://web.stanford.edu/~wfsharpe/art/sr/sr.htm',
    published: '1994',
    accessed: '2026-12-07',
  },
  MT5_REPORT: {
    id: 'metatrader-5-informe-de-prueba',
    short: 'MetaTrader 5, report',
    title: 'Testing Report',
    publisher: 'MetaQuotes, MetaTrader 5 help',
    url: 'https://www.metatrader5.com/en/terminal/help/algotrading/testing_report',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026. Definitions of the measures in the report.',
  },
  MT5_TESTER: {
    id: 'metatrader-5-probador',
    short: 'MetaTrader 5, tester',
    title: 'Strategy Testing',
    publisher: 'MetaQuotes, MetaTrader 5 help',
    url: 'https://www.metatrader5.com/en/terminal/help/algotrading/testing',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026. Simulation modes, delays and forward testing.',
  },
  BAILEY_2014: {
    id: 'bailey-borwein-lopez-de-prado-zhu-2014',
    short: 'Bailey et al.',
    title:
      'Pseudo-Mathematics and Financial Charlatanism: The Effects of Backtest Overfitting on Out-of-Sample Performance',
    publisher: 'Notices of the American Mathematical Society, 61(5)',
    url: 'https://carmamaths.org/jon/backtest.pdf',
    published: '2014-05',
    accessed: '2026-12-07',
    note: 'Working version of April 1, 2014.',
  },
  BAILEY_DSR_2014: {
    id: 'bailey-lopez-de-prado-2014',
    short: 'Bailey and López de Prado',
    title:
      'The Deflated Sharpe Ratio: Correcting for Selection Bias, Backtest Overfitting and Non-Normality',
    publisher: 'The Journal of Portfolio Management',
    url: 'https://www.davidhbailey.com/dhbpapers/deflated-sharpe.pdf',
    published: '2014',
    accessed: '2026-12-07',
    note: 'Authors’ version of July 31, 2014 (SSRN 2460551).',
  },
  BAILEY_MINTRL_2012: {
    id: 'bailey-lopez-de-prado-2012',
    short: 'Bailey and López de Prado',
    title: 'The Sharpe Ratio Efficient Frontier',
    publisher: 'Journal of Risk',
    url: 'https://www.davidhbailey.com/dhbpapers/sharpe-frontier.pdf',
    published: '2012',
    accessed: '2026-12-07',
    note: 'Authors’ version of July 2012 (SSRN 1821643).',
  },
  BAILEY_PBO_2017: {
    id: 'bailey-borwein-lopez-de-prado-zhu-2017',
    short: 'Bailey et al.',
    title: 'The Probability of Backtest Overfitting',
    publisher: 'Journal of Computational Finance, 20(4)',
    url: 'https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf',
    published: '2017-04',
    accessed: '2026-12-07',
    note: 'Authors’ version revised in February 2015.',
  },
  HARVEY_LIU_2015: {
    id: 'harvey-liu-2015',
    short: 'Harvey and Liu',
    title: 'Backtesting',
    publisher: 'The Journal of Portfolio Management, fall 2015',
    url: 'https://people.duke.edu/~charvey/Research/Published_Papers/P120_Backtesting.PDF',
    published: '2015',
    accessed: '2026-12-07',
  },
  HARVEY_LIU_ZHU_2016: {
    id: 'harvey-liu-zhu-2016',
    short: 'Harvey, Liu and Zhu',
    title: '… and the Cross-Section of Expected Returns',
    publisher: 'The Review of Financial Studies, 29(1), 5–68',
    url: 'https://ideas.repec.org/a/oup/rfinst/v29y2016i1p5-68..html',
    published: '2016',
    accessed: '2026-12-07',
    note: 'Abstract of the article on IDEAS/RePEc.',
  },
  STW_1999: {
    id: 'sullivan-timmermann-white-1999',
    short: 'Sullivan, Timmermann and White',
    title:
      'Data-Snooping, Technical Trading Rule Performance, and the Bootstrap',
    publisher: 'The Journal of Finance, 54(5), 1647–1691',
    url: 'https://bashtage.github.io/kevinsheppard.com/files/teaching/mfe/advanced-econometrics/Sullivan_Timmermann_White.pdf',
    published: '1999-10',
    accessed: '2026-12-07',
    note: 'Copy of the published article, hosted by Kevin Sheppard for his courses. Dow Jones Industrial Average, 1897 to 1996.',
  },
  BAJGROWICZ_2012: SHARED_SOURCES_EN.BAJGROWICZ_SCAILLET_2012,
  EGB_1995: {
    id: 'elton-gruber-blake-1995',
    short: 'Elton, Gruber and Blake',
    title: 'Survivorship Bias and Mutual Fund Performance',
    publisher: 'NYU Stern, working paper FIN-94-027',
    url: 'https://archive.nyu.edu/handle/2451/27234',
    published: '1995-03',
    accessed: '2026-12-07',
    note: 'Figures from the working version. The version published in The Review of Financial Studies in 1996 may differ slightly.',
  },
  CCLM_2002: {
    id: 'carhart-carpenter-lynch-musto-2002',
    short: 'Carhart et al.',
    title: 'Mutual Fund Survivorship',
    publisher: 'The Review of Financial Studies, 15(5), 1439–1463',
    url: 'https://pages.stern.nyu.edu/~jcarpen0/pdfs/CarhartCarpenterLynchMusto.pdf',
    published: '2002',
    accessed: '2026-12-07',
    note: 'All diversified US stock funds, from 1962 to 1995.',
  },
  SHUMWAY_1997: {
    id: 'shumway-1997',
    short: 'Shumway',
    title: 'The Delisting Bias in CRSP Data',
    publisher: 'The Journal of Finance, 52(1), 327–340',
    url: 'https://ideas.repec.org/a/bla/jfinan/v52y1997i1p327-40.html',
    published: '1997',
    accessed: '2026-12-07',
    note: 'Abstract of the article on IDEAS/RePEc.',
  },
  YAHOO_ADJUSTED: {
    id: 'yahoo-cierre-ajustado',
    short: 'Yahoo',
    title: 'Adjusted close',
    publisher: 'Yahoo, help centre (SLN28256)',
    url: 'https://help.yahoo.com/kb/SLN28256.html',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026.',
  },
  YFINANCE_CODE: {
    id: 'yfinance-historial',
    short: 'yfinance, code',
    title: 'yfinance/scrapers/history.py',
    publisher: 'ranaroussi/yfinance on GitHub',
    url: 'https://github.com/ranaroussi/yfinance/blob/main/yfinance/scrapers/history.py',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Code from the main branch, read in December 2026. That the downloads do not see delisted companies is a reading of the code, not a statement by the project.',
  },
  YFINANCE: {
    id: 'yfinance',
    short: 'yfinance',
    title: 'ranaroussi/yfinance',
    publisher: 'GitHub',
    url: 'https://github.com/ranaroussi/yfinance',
    published: '2026-11-03',
    accessed: '2026-12-07',
    note: 'Date of version 1.8.0. Licence and terms of use in the README.',
  },
  MASSIVE_RENAME: {
    id: 'massive-cambio-de-nombre',
    short: 'Massive',
    title: 'Polygon.io is now Massive',
    publisher: 'Massive, blog',
    url: 'https://massive.com/blog/polygon-is-now-massive',
    published: '2025-10-30',
    accessed: '2026-12-07',
    note: 'The title is a description.',
  },
  MASSIVE_DELISTED: {
    id: 'massive-acciones-deslistadas',
    short: 'Massive, delisted tickers',
    title: 'What does Massive do with delisted tickers?',
    publisher: 'Massive, knowledge base',
    url: 'https://massive.com/knowledge-base/article/what-does-polygon-do-with-delisted-tickers',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026.',
  },
  MASSIVE_PRICING: {
    id: 'massive-precios',
    short: 'Massive, pricing',
    title: 'Pricing',
    publisher: 'Massive',
    url: 'https://massive.com/pricing',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026. It only showed the Stocks Advanced plan.',
  },
  NORGATE: {
    id: 'norgate-paquetes',
    short: 'Norgate Data',
    title: 'Stock Market Packages',
    publisher: 'Norgate Data',
    url: 'https://norgatedata.com/stockmarketpackages.php',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026. Prices in dollars for 12 months.',
  },
  ALFRED: {
    id: 'alfred-fed-st-louis',
    short: 'ALFRED',
    title: 'ALFRED, economic data as published on each date',
    publisher: 'Federal Reserve Bank of St. Louis',
    url: 'https://alfred.stlouisfed.org/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026. The title is a description.',
  },
  LYLE_2024: {
    id: 'lyle-siano-yohn-2024',
    short: 'Lyle, Siano and Yohn',
    title: 'Re-Standardized Financial Statement Data',
    publisher: 'Working paper, hosted by Yale School of Management',
    url: 'https://som.yale.edu/sites/default/files/2024-07/Re-Standardized%20Financial%20Statement%20Data.pdf',
    published: '2024-07',
    accessed: '2026-12-07',
  },
  TV_REPAINT: {
    id: 'tradingview-repintado',
    short: 'TradingView, repainting',
    title: 'Pine Script v6 User Manual: Repainting',
    publisher: 'TradingView',
    url: 'https://www.tradingview.com/pine-script-docs/concepts/repainting/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026.',
  },
  TV_STRATEGIES: {
    id: 'tradingview-estrategias',
    short: 'TradingView, strategies',
    title: 'Pine Script v6 User Manual: Strategies',
    publisher: 'TradingView',
    url: 'https://www.tradingview.com/pine-script-docs/concepts/strategies/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026. Assumptions of the broker emulator.',
  },
  TV_PRICING: SHARED_SOURCES_EN.TRADINGVIEW_PRECIOS,
  NYSE_HOURS: SHARED_SOURCES_EN.NYSE_HORARIO_2026,
  TIME_COSTA_RICA: {
    id: 'timeanddate-costa-rica',
    short: 'timeanddate.com',
    title: 'Time zone in Costa Rica',
    publisher: 'timeanddate.com',
    url: 'https://www.timeanddate.com/time/zone/costa-rica',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Reference site, not an official source. The title is a description.',
  },
  TIME_NEW_YORK: SHARED_SOURCES_EN.TIMEANDDATE_NUEVA_YORK_2026,
  BINANCE_KLINES: {
    id: 'binance-api-velas',
    short: 'Binance, API',
    title: 'Market Data endpoints',
    publisher: 'Binance, spot API documentation',
    url: 'https://developers.binance.com/docs/binance-spot-api-docs/rest-api/market-data-endpoints',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026. Candles identified by their opening time, in UTC by default.',
  },
  NMV_2014: {
    id: 'novy-marx-velikov-2014',
    short: 'Novy-Marx and Velikov',
    title: 'A Taxonomy of Anomalies and Their Trading Costs',
    publisher: 'NBER, working paper 20721',
    url: 'https://www.nber.org/papers/w20721',
    published: '2014-12',
    accessed: '2026-12-07',
    note: 'Working version. The article appeared in The Review of Financial Studies in 2016.',
  },
  BACKTESTING_PY: {
    id: 'backtesting-py',
    short: 'backtesting.py',
    title: 'backtesting.py, source code',
    publisher: 'kernc/backtesting.py on GitHub',
    url: 'https://github.com/kernc/backtesting.py/blob/master/backtesting/backtesting.py',
    published: '2026-07-22',
    accessed: '2026-12-07',
    note: 'Date of version 0.6.6. Default values for commission, spread and order execution.',
  },
  OBSERVADOR_FX: {
    id: 'el-observador-tipo-de-cambio-2026-12-03',
    short: 'El Observador',
    title: 'Bancos públicos ya venden el dólar por debajo de ₡450',
    publisher: 'El Observador',
    url: 'https://observador.cr/bancos-publicos-ya-venden-el-dolar-por-debajo-de-450/',
    published: '2026-12-03',
    accessed: '2026-12-07',
    note: 'Press report with the 4:30 p.m. exchange rates; the BCCR table did not open on December 7, 2026. The title was taken from the report’s web address.',
  },
  IBKR_COMMISSIONS: SHARED_SOURCES_EN.IBKR_COMISIONES_ACCIONES,
  ISHARES_IVV: SHARED_SOURCES_EN.ISHARES_IVV,
  ISHARES_ILF: {
    id: 'ishares-ilf',
    short: 'iShares ILF',
    title: 'iShares Latin America 40 ETF',
    publisher: 'BlackRock',
    url: 'https://www.ishares.com/us/products/239761/ishares-latin-america-40-etf',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: '30-day median spread.',
  },
  BINANCE_FEES: SHARED_SOURCES_EN.BINANCE_COMISIONES,
  KRAKEN_FEES: SHARED_SOURCES_EN.KRAKEN_COMISIONES,
  SKLEARN_SPLIT: {
    id: 'scikit-learn-timeseriessplit',
    short: 'scikit-learn',
    title: 'TimeSeriesSplit',
    publisher: 'scikit-learn, version 1.9.1 documentation',
    url: 'https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026.',
  },
  QC_WALK_FORWARD: {
    id: 'quantconnect-walk-forward',
    short: 'QuantConnect, walk-forward',
    title: 'Walk Forward Optimization',
    publisher: 'QuantConnect, documentation',
    url: 'https://www.quantconnect.com/docs/v2/writing-algorithms/optimization/walk-forward-optimization',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026.',
  },
  QC_PRICING: SHARED_SOURCES_EN.QUANTCONNECT_PRECIOS,
  LEAN: {
    id: 'quantconnect-lean',
    short: 'LEAN',
    title: 'QuantConnect/Lean',
    publisher: 'GitHub',
    url: 'https://github.com/QuantConnect/Lean',
    published: '2026-12-04',
    accessed: '2026-12-07',
    note: 'Date of the last change to the code.',
  },
  BACKTRADER: {
    id: 'backtrader',
    short: 'Backtrader',
    title: 'backtrader',
    publisher: 'PyPI',
    url: 'https://pypi.org/project/backtrader/',
    published: '2023-04-19',
    accessed: '2026-12-07',
    note: 'Date of the last release, 1.9.78.123, which matches the last change on GitHub.',
  },
  VECTORBT: {
    id: 'vectorbt',
    short: 'vectorbt',
    title: 'polakowo/vectorbt',
    publisher: 'GitHub',
    url: 'https://github.com/polakowo/vectorbt',
    published: '2026-11-28',
    accessed: '2026-12-07',
    note: 'Date of version 1.2.2.',
  },
  VECTORBT_PRO: {
    id: 'vectorbt-pro',
    short: 'VectorBT PRO',
    title: 'VectorBT PRO',
    publisher: 'vectorbt.pro',
    url: 'https://vectorbt.pro/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026. Membership prices in dollars.',
  },
  ZIPLINE: {
    id: 'zipline-reloaded',
    short: 'Zipline-reloaded',
    title: 'stefan-jansen/zipline-reloaded',
    publisher: 'GitHub',
    url: 'https://github.com/stefan-jansen/zipline-reloaded',
    published: '2026-10-25',
    accessed: '2026-12-07',
    note: 'Date of version 3.2.1.',
  },
  NAUTILUS: {
    id: 'nautilus-trader',
    short: 'NautilusTrader',
    title: 'nautechsystems/nautilus_trader',
    publisher: 'GitHub',
    url: 'https://github.com/nautechsystems/nautilus_trader',
    published: '2026-08-02',
    accessed: '2026-12-07',
    note: 'Date of the stable version 1.231.0.',
  },
  ALPHA_VANTAGE_PLANS: {
    id: 'alpha-vantage-planes',
    short: 'Alpha Vantage, plans',
    title: 'Premium API Key',
    publisher: 'Alpha Vantage',
    url: 'https://www.alphavantage.co/premium/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026.',
  },
  ALPHA_VANTAGE_DOCS: {
    id: 'alpha-vantage-documentacion',
    short: 'Alpha Vantage, API',
    title: 'API Documentation',
    publisher: 'Alpha Vantage',
    url: 'https://www.alphavantage.co/documentation/',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026.',
  },
  TIINGO: {
    id: 'tiingo-precios',
    short: 'Tiingo',
    title: 'Pricing',
    publisher: 'Tiingo',
    url: 'https://www.tiingo.com/about/pricing',
    published: '2026-12',
    accessed: '2026-12-07',
    note: 'Page with no publication date, read in December 2026.',
  },
  FRENCH: {
    id: 'french-data-library',
    short: 'French',
    title: 'Kenneth R. French Data Library',
    publisher: 'Tuck School of Business, Dartmouth College',
    url: 'https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html',
    published: '2026-09',
    accessed: '2026-12-07',
    note: 'Date of the factor returns table on the page.',
  },
  CFTC_4_41: SHARED_SOURCES_EN.CFTC_REGLA_4_41,
} satisfies Record<string, Source>

/* ── glossary ── */

export const TERMS = {
  BACKTEST: SHARED_TERMS_EN.BACKTEST,
  CAGR: {
    id: 'tasa-de-crecimiento-anual-compuesta',
    term: 'Compound annual growth rate',
    definition:
      'The constant annual return that would take the initial value to the final value in the same time. Abbreviated CAGR.',
  },
  VOLATILIDAD: SHARED_TERMS_EN.VOLATILIDAD,
  SHARPE: SHARED_TERMS_EN.RAZON_DE_SHARPE,
  SORTINO: {
    id: 'razon-de-sortino',
    term: 'Sortino ratio',
    definition:
      'A variant of the Sharpe ratio that counts only returns below a minimum acceptable level in the denominator.',
  },
  CAIDA_MAXIMA: SHARED_TERMS_EN.CAIDA_MAXIMA,
  FACTOR_DE_BENEFICIO: {
    id: 'factor-de-beneficio',
    term: 'Profit factor',
    definition:
      'The sum of the gains on winning trades divided by the sum of the losses on losing ones. Above 1, more was won than lost.',
  },
  ESPERANZA: SHARED_TERMS_EN.ESPERANZA_MATEMATICA,
  FUERA_DE_MUESTRA: SHARED_TERMS_EN.FUERA_DE_MUESTRA,
  SELECCION: {
    id: 'sesgo-de-seleccion',
    term: 'Selection bias',
    definition:
      'The mistake of keeping the best of many variants tested on the same data and presenting it as if it were the only one. When the search reuses the same data, it is called data snooping.',
  },
  SOBREAJUSTE: SHARED_TERMS_EN.SOBREAJUSTE,
  SHARPE_DEFLACTADO: {
    id: 'razon-de-sharpe-deflactada',
    term: 'Deflated Sharpe ratio',
    definition:
      'The probability that a strategy’s true Sharpe ratio is above zero, after discounting how many variants were tested and the shape of their returns.',
  },
  VALOR_P: {
    id: 'valor-p',
    term: 'p-value',
    definition:
      'The probability of seeing a result at least as extreme as the one observed if there were really no effect. The lower it is, the harder it is to explain the result by luck alone.',
  },
  SUPERVIVENCIA: SHARED_TERMS_EN.SESGO_DE_SUPERVIVENCIA,
  PRECIO_AJUSTADO: {
    id: 'precio-ajustado',
    term: 'Adjusted price',
    definition:
      'A price series corrected backwards for splits and dividends so that the return between two dates comes out right. Its old prices are not the ones quoted on that day. Also called the adjusted close.',
  },
  RENDIMIENTO_TOTAL: SHARED_TERMS_EN.RENDIMIENTO_TOTAL,
  DATOS_DE_CADA_FECHA: {
    id: 'datos-de-cada-fecha',
    term: 'Point-in-time data',
    definition:
      'Data stored as they were known on each date, before later corrections and revisions.',
  },
  ANTICIPACION: SHARED_TERMS_EN.SESGO_DE_ANTICIPACION,
  REPINTADO: {
    id: 'repintado',
    term: 'Repainting',
    definition:
      'The difference between what an indicator shows over history and what it showed in real time, so that the past chart looks better than what was seen at the moment.',
  },
  TIPO_DE_CAMBIO: SHARED_TERMS_EN.TIPO_DE_CAMBIO,
  DIFERENCIAL: SHARED_TERMS_EN.DIFERENCIAL_DE_COMPRA_Y_VENTA,
  DESLIZAMIENTO: SHARED_TERMS_EN.DESLIZAMIENTO,
  ROTACION: {
    id: 'rotacion-de-cartera',
    term: 'Turnover',
    definition:
      'The share of a portfolio that is sold and replaced in a period. A monthly turnover of 50% changes half the positions every month.',
  },
  WALK_FORWARD: {
    id: 'analisis-walk-forward',
    term: 'Walk-forward analysis',
    definition:
      'A test that tunes the rule on a window of data, tests it on the next stretch, which it did not see, and repeats the process moving the window forward.',
  },
  PURGA_Y_EMBARGO: {
    id: 'purga-y-embargo',
    term: 'Purging and embargo',
    definition:
      'Dropping the training data that overlap the test stretch (purging) and a margin just after that stretch (embargo), so that information does not leak from one to the other.',
  },
  REMUESTREO: {
    id: 'remuestreo',
    term: 'Bootstrap',
    definition:
      'A resampling technique that builds many alternative histories by drawing items at random from the real history, to see how much a result could vary.',
  },
  MULTIPLO_R: SHARED_TERMS_EN.MULTIPLO_R,
  HISTORIAL_MINIMO: {
    id: 'historial-minimo',
    term: 'Minimum track record length',
    definition:
      'The amount of data needed to say, with the chosen confidence, that a strategy’s true Sharpe ratio beats a reference Sharpe ratio, starting from the one that was measured.',
  },
  ASIMETRIA: {
    id: 'asimetria',
    term: 'Skewness',
    definition:
      'A measure of which side the extreme returns fall on. A strategy that wins a little very often and loses a lot now and then has negative skewness.',
  },
  CURTOSIS: {
    id: 'curtosis',
    term: 'Kurtosis',
    definition:
      'A measure of how often extreme returns appear. A normal distribution has a kurtosis of 3; above 3, big surprises are more frequent.',
  },
  OPERAR_EN_PAPEL: SHARED_TERMS_EN.OPERAR_EN_PAPEL,
} satisfies Record<string, GlossaryTerm>
