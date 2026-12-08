import type { GlossaryTerm } from '@/lib/glossary/types'

/**
 * English entries for the glossary terms that more than one lesson defines,
 * keyed by id. Every English lesson that uses one of these takes it from here,
 * so the English glossary holds a single definition per term.
 */
export const SHARED_TERMS_EN = {
  // fundamentos, bonos, portafolio
  RENDIMIENTO_REAL: {
    id: 'rendimiento-real',
    term: 'Real return',
    definition:
      'What savings or an investment earn after subtracting inflation. Without that subtraction it is called the nominal return.',
  },
  // fundamentos, costa-rica, bonos
  LIQUIDEZ: {
    id: 'liquidez',
    term: 'Liquidity',
    definition:
      'How easily an asset can be turned into cash quickly and without losing value.',
  },
  // fundamentos, costa-rica, bonos
  CDP: {
    id: 'cdp',
    term: 'CDP',
    definition:
      'Certificado de depósito a plazo: a Costa Rican fixed-term deposit. The institution holds the money for a fixed term and pays an agreed interest rate.',
  },
  // fundamentos, costa-rica, bonos
  FGD: {
    id: 'fgd',
    term: 'Fondo de Garantía de Depósitos (FGD)',
    definition:
      'Costa Rica’s deposit guarantee fund, created by Ley 9816 and run by the Central Bank. Up to a cap per person and per institution, it covers deposits at the institutions that pay into it: banks, financial companies, savings and credit cooperatives and the Caja de ANDE. The mutuales (housing savings and loan associations) and the Banhvi are left out.',
  },
  // fundamentos, costa-rica, portafolio
  ROP: {
    id: 'rop',
    term: 'ROP',
    definition:
      'Régimen Obligatorio de Pensiones Complementarias: Costa Rica’s mandatory supplementary pension. Each salaried worker has an individual account, managed by a pension fund operator (operadora de pensiones).',
  },
  // fundamentos, costa-rica
  FCL: {
    id: 'fcl',
    term: 'FCL',
    definition:
      'Fondo de Capitalización Laboral: a Costa Rican savings fund paid in by the employer, which the worker withdraws when the job ends or after five years with the same employer.',
  },
  // fundamentos, portafolio, bitcoin-y-cripto, tendencia-y-momentum, backtesting
  VOLATILIDAD: {
    id: 'volatilidad',
    term: 'Volatility',
    definition:
      'A measure of how much an asset’s returns vary. It is expressed as an annualised standard deviation.',
  },
  // fundamentos, costa-rica
  RIESGO_DE_CONTRAPARTE: {
    id: 'riesgo-de-contraparte',
    term: 'Counterparty risk',
    definition:
      'The chance that whoever owes you money (a bank, a cooperative, an issuer) cannot pay it in full or on time.',
  },
  // fundamentos, portafolio
  HORIZONTE: {
    id: 'horizonte',
    term: 'Time horizon',
    definition: 'The time left until you need the money you invested.',
  },
  // fundamentos, costa-rica, backtesting, ia-y-agentes
  TIPO_DE_CAMBIO: {
    id: 'tipo-de-cambio',
    term: 'Exchange rate',
    definition:
      'The price of one currency measured in another. In this course, how many colones a dollar costs.',
  },
  // fundamentos, costa-rica, reversion-y-pares
  MONEX: {
    id: 'monex',
    term: 'Monex',
    definition:
      'Mercado de Monedas Extranjeras: the Central Bank of Costa Rica’s foreign exchange market, where dollars trade wholesale. Its weighted average for the day is the most quoted reference for the exchange rate.',
  },
  // fundamentos, estrategias
  DAY_TRADING: {
    id: 'day-trading',
    term: 'Day trading',
    definition:
      'Buying and selling on the same day, without leaving trades open overnight.',
  },
  // fundamentos, gestion-de-riesgo, tendencia-y-momentum, reversion-y-pares, bots-de-trading
  APALANCAMIENTO: {
    id: 'apalancamiento',
    term: 'Leverage',
    definition:
      'Using money lent by the platform to control a position larger than your own capital. At 10 to 1, gains and losses are multiplied by ten.',
  },
  // costa-rica, reversion-y-pares
  RETENCION_EN_LA_FUENTE: {
    id: 'retencion-en-la-fuente',
    term: 'Withholding at source',
    definition:
      'A tax that whoever pays an income (the bank, the issuer or the fund) deducts before handing it over, and passes on to the tax authority on behalf of the person who receives it.',
  },
  // costa-rica, bonos
  FONDO_DE_MERCADO_DE_DINERO: {
    id: 'fondo-de-mercado-de-dinero',
    term: 'Money market fund',
    definition:
      'An open-end investment fund that buys very short-term securities and pays the money back in one or two days.',
  },
  // costa-rica, bots-de-trading
  PUESTO_DE_BOLSA: {
    id: 'puesto-de-bolsa',
    term: 'Puesto de bolsa',
    definition:
      'A Costa Rican brokerage firm: an intermediary authorised by SUGEVAL to buy and sell securities on the Bolsa Nacional de Valores on behalf of its clients.',
  },
  // costa-rica, etfs
  RETENCION_SOBRE_DIVIDENDOS: {
    id: 'retencion-sobre-dividendos',
    term: 'Dividend withholding tax',
    definition:
      'A tax that the company’s home country charges on a dividend before it reaches a foreign investor or fund.',
  },
  // costa-rica, bots-de-trading
  W_8BEN: {
    id: 'w-8ben',
    term: 'Form W-8BEN',
    definition:
      'An IRS form in which a person who is not a U.S. person declares that status to their U.S. broker or bank, which uses it to know how much to withhold.',
  },
  // costa-rica, tendencia-y-momentum
  IMPUESTO_SUCESORIO: {
    id: 'impuesto-sucesorio',
    term: 'Estate tax',
    definition:
      'A tax on the assets of a person who has died. The U.S. estate tax reaches nonresident foreigners for assets located in that country, such as shares of U.S. companies.',
  },
  // costa-rica, etfs
  UCITS: {
    id: 'ucits',
    term: 'UCITS',
    definition:
      'A European Union standard for funds sold to the public. Many European ETFs are UCITS domiciled in Ireland.',
  },
  // costa-rica, bitcoin-y-cripto, bots-de-trading
  PSAV: {
    id: 'psav',
    term: 'PSAV',
    definition:
      'Proveedor de servicios de activos virtuales (virtual asset service provider): the category that Costa Rican law requires to register with SUGEF.',
  },
  // costa-rica, bonos, reversion-y-pares
  TPM: {
    id: 'tpm',
    term: 'Tasa de Política Monetaria (TPM)',
    definition:
      'The monetary policy rate: the reference rate that the Banco Central de Costa Rica sets for overnight loans between financial institutions.',
  },
  // costa-rica, bonos
  BONO: {
    id: 'bono',
    term: 'Bond',
    definition:
      'A debt security. Whoever buys it lends money to the issuer in exchange for interest and the repayment of the principal on a set date.',
  },
  // costa-rica, etfs, bonos, tendencia-y-momentum, ia-y-agentes
  ETF: {
    id: 'etf',
    term: 'ETF',
    definition:
      'Exchange-traded fund: an investment fund whose shares are bought and sold on an exchange as if they were stocks.',
  },
  // costa-rica, etfs, tendencia-y-momentum
  DOMICILIO_DEL_FONDO: {
    id: 'domicilio-del-fondo',
    term: 'Fund domicile',
    definition:
      'The country where a fund is set up. It determines which regulation covers it and which taxes are withheld between the securities in the portfolio and the investor.',
  },
  // costa-rica, etfs, tendencia-y-momentum
  GASTOS_CORRIENTES: {
    id: 'gastos-corrientes',
    term: 'Ongoing charges (TER)',
    definition:
      'The percentage of its assets that a fund charges each year to manage it. In the United States it is called the expense ratio. It is taken out of the fund’s value day by day.',
  },
  // costa-rica, estrategias, tendencia-y-momentum, backtesting
  DIFERENCIAL_DE_COMPRA_Y_VENTA: {
    id: 'diferencial-de-compra-y-venta',
    term: 'Bid-ask spread',
    definition:
      'The gap between the best price at which someone offers to sell and the best price at which someone offers to buy.',
  },
  // mercados-e-indices, backtesting
  RENDIMIENTO_TOTAL: {
    id: 'rendimiento-total',
    term: 'Total return',
    definition:
      'A return that adds dividends to the price change, assuming they are reinvested. A price-only series leaves them out.',
  },
  // mercados-e-indices, portafolio, gestion-de-riesgo, tendencia-y-momentum, backtesting
  CAIDA_MAXIMA: {
    id: 'caida-maxima',
    term: 'Maximum drawdown',
    definition:
      'The largest loss from a high point to the lowest point that followed it.',
  },
  // etfs, tendencia-y-momentum, ia-y-agentes
  VALOR_LIQUIDATIVO: {
    id: 'valor-liquidativo',
    term: 'Net asset value (NAV)',
    definition:
      'The value of all of a fund’s securities, minus its debts, divided by the number of shares. Local funds call it the valor de la participación.',
  },
  // etfs, estrategias, simulador, bots-de-trading
  ORDEN_A_MERCADO: {
    id: 'orden-a-mercado',
    term: 'Market order',
    definition:
      'An order to buy or sell immediately at the best price available.',
  },
  // etfs, estrategias, bots-de-trading
  ORDEN_LIMITE: {
    id: 'orden-limite',
    term: 'Limit order',
    definition:
      'An order that sets the highest price to buy at or the lowest price to sell at. It may not be filled.',
  },
  // portafolio, gestion-de-riesgo, tendencia-y-momentum
  CORRELACION: {
    id: 'correlacion',
    term: 'Correlation',
    definition:
      'A measure of how similarly two assets move, from −1 (opposite) to 1 (identical).',
  },
  // portafolio, tendencia-y-momentum
  BRECHA_DE_COMPORTAMIENTO: {
    id: 'brecha-de-comportamiento',
    term: 'Behavior gap',
    definition:
      'The difference between a fund’s return and what its investors earn on average, because of when they put money in and take it out.',
  },
  // velas, estrategias
  TEMPORALIDAD: {
    id: 'temporalidad',
    term: 'Timeframe',
    definition:
      'The length of time each candle on a chart sums up: one minute, one hour, one day.',
  },
  // analisis-tecnico, estrategias, tendencia-y-momentum
  RUPTURA: {
    id: 'ruptura',
    term: 'Breakout',
    definition:
      'A close of the price on the other side of a support, a resistance or a trend line.',
  },
  // analisis-tecnico, tendencia-y-momentum
  MEDIA_MOVIL: {
    id: 'media-movil',
    term: 'Moving average',
    definition:
      'The average of the latest closes, recalculated each session. The simple one weights every close equally and appears on platforms as SMA, for simple moving average.',
  },
  // analisis-tecnico, estrategias, tendencia-y-momentum
  SENAL_FALSA: {
    id: 'senal-falsa',
    term: 'False signal',
    definition:
      'A signal that the price contradicts shortly afterwards, so the trade is closed at a loss. Also called a whipsaw.',
  },
  // analisis-tecnico, estrategias, backtesting
  SOBREAJUSTE: {
    id: 'sobreajuste',
    term: 'Overfitting',
    definition:
      'Tuning a rule until it fits past data, noise included, so that it performs worse on new data.',
  },
  // analisis-tecnico, ia-y-agentes
  COMPRAR_Y_MANTENER: {
    id: 'comprar-y-mantener',
    term: 'Buy and hold',
    definition:
      'Buying once and not selling for the whole period. It is the benchmark against which any trading rule is compared.',
  },
  // estrategias, tendencia-y-momentum
  STOP_LOSS: {
    id: 'stop-loss',
    term: 'Stop (stop loss)',
    definition:
      'An order that closes the position when the price reaches a level set in advance. It does not guarantee the execution price.',
  },
  // estrategias, gestion-de-riesgo, backtesting
  MULTIPLO_R: {
    id: 'multiplo-r',
    term: 'R multiple',
    definition:
      'The result of a trade divided by the money risked on it. Hitting the stop is −1R; making twice what you risked is +2R.',
  },
  // estrategias, tendencia-y-momentum
  SEGUIMIENTO_DE_TENDENCIA: {
    id: 'seguimiento-de-tendencia',
    term: 'Trend following',
    definition:
      'A family of strategies that buys what is already rising, or sells what is already falling, and holds the position as long as the move lasts.',
  },
  // estrategias, reversion-y-pares
  REVERSION_A_LA_MEDIA: {
    id: 'reversion-a-la-media',
    term: 'Mean reversion',
    definition:
      'A family of strategies that bets that a price far from its average will return to it.',
  },
  // estrategias, gestion-de-riesgo, simulador, bots-de-trading
  ORDEN_STOP: {
    id: 'orden-stop',
    term: 'Stop order',
    definition:
      'An order that waits for the price to touch a level and then becomes a market order. Used as an exit that limits a loss, it is called a stop loss.',
  },
  // estrategias, bots-de-trading
  ORDEN_STOP_LIMITE: {
    id: 'orden-stop-limite',
    term: 'Stop-limit order',
    definition:
      'An order that, once the stop level is touched, becomes a limit order instead of a market order.',
  },
  // estrategias, gestion-de-riesgo, simulador, backtesting, bots-de-trading
  DESLIZAMIENTO: {
    id: 'deslizamiento',
    term: 'Slippage',
    definition:
      'The difference between the price you expected and the price at which the order is filled.',
  },
  // estrategias, gestion-de-riesgo, simulador
  HUECO_DE_PRECIO: {
    id: 'hueco-de-precio',
    term: 'Gap',
    definition:
      'A jump between the close of one candle and the open of the next, with no trading at the prices in between.',
  },
  // estrategias, gestion-de-riesgo, simulador, backtesting
  ESPERANZA_MATEMATICA: {
    id: 'esperanza-matematica',
    term: 'Expectancy',
    definition:
      'The average result of one trade: the share of winners times the average gain, minus the share of losers times the average loss, minus costs.',
  },
  // estrategias, backtesting, ia-y-agentes
  BACKTEST: {
    id: 'backtest',
    term: 'Backtest',
    definition:
      'A test of a rule on past prices to see which trades it would have taken and with what result.',
  },
  // estrategias, tendencia-y-momentum, backtesting, ia-y-agentes
  FUERA_DE_MUESTRA: {
    id: 'fuera-de-muestra',
    term: 'Out-of-sample',
    definition:
      'A stretch of data set aside from the start and not used to tune the rule, only to test it at the end.',
  },
  // estrategias, backtesting, ia-y-agentes
  SESGO_DE_ANTICIPACION: {
    id: 'sesgo-de-anticipacion',
    term: 'Look-ahead bias',
    definition:
      'The error of a test that uses a piece of data that would not yet have been known in live trading, such as the day’s close before the market closes.',
  },
  // estrategias, backtesting
  SESGO_DE_SUPERVIVENCIA: {
    id: 'sesgo-de-supervivencia',
    term: 'Survivorship bias',
    definition:
      'The error of a sample that only includes what made it to today: the companies that did not go bankrupt, the funds that did not close.',
  },
  // estrategias, gestion-de-riesgo, simulador
  BITACORA_DE_OPERACIONES: {
    id: 'bitacora-de-operaciones',
    term: 'Trading journal',
    definition:
      'A record of each closed trade: why it was opened, where it entered and exited, how much it risked and what it made or lost.',
  },
  // estrategias, gestion-de-riesgo, bots-de-trading
  CFD: {
    id: 'cfd',
    term: 'CFD (contract for difference)',
    definition:
      'A contract with a provider that pays or charges the change in an asset’s price without the client buying the asset. It is traded with leverage.',
  },
  // gestion-de-riesgo, simulador
  TAMANO_DE_POSICION: {
    id: 'tamano-de-posicion',
    term: 'Position size',
    definition:
      'The number of units bought or sold in a trade. It comes from dividing the money at risk by the distance to the stop.',
  },
  // gestion-de-riesgo, bots-de-trading
  LIQUIDACION_FORZOSA: {
    id: 'liquidacion-forzosa',
    term: 'Forced liquidation',
    definition:
      'The closing of a leveraged position by the platform, without waiting for an order from the client, when the margin is no longer enough.',
  },
  // bitcoin-y-cripto, bots-de-trading
  STABLECOIN: {
    id: 'stablecoin',
    term: 'Stablecoin',
    definition:
      'A crypto asset designed to keep a fixed value, almost always one dollar, backed by reserves held by its issuer.',
  },
  // simulador, backtesting, bots-de-trading, ia-y-agentes
  OPERAR_EN_PAPEL: {
    id: 'operar-en-papel',
    term: 'Paper trading',
    definition:
      'Practicing buys and sells with pretend money to rehearse a method without risking anything.',
  },
  // tendencia-y-momentum, backtesting, ia-y-agentes
  RAZON_DE_SHARPE: {
    id: 'razon-de-sharpe',
    term: 'Sharpe ratio',
    definition:
      'The return above the risk-free rate divided by the volatility of that return: how much was earned for each unit of swing.',
  },
} satisfies Record<string, GlossaryTerm>
