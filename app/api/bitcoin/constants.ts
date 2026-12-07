/** Public, keyless endpoints. Each one is optional: the page works without it. */
export const UPSTREAM = {
  PRICE: 'https://api.coinbase.com/v2/prices/BTC-USD/spot',
  RATE: 'https://api.hacienda.go.cr/indicadores/tc/dolar',
  FEES: 'https://mempool.space/api/v1/fees/recommended',
  HEIGHT: 'https://blockchain.info/q/getblockcount',
}

export const UPSTREAM_TIMEOUT_MS = 4000
