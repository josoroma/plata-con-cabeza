<p align="center">
  <a href="https://josoroma.github.io/plata-con-cabeza/">
    <img src=".github/assets/logo.svg" alt="Plata con cabeza" width="96" height="96">
  </a>
</p>

<h1 align="center">Plata con cabeza</h1>

<p align="center">
  <strong>Learn to invest and trade from Costa Rica by moving the numbers yourself.</strong><br>
  <em>Curso interactivo para invertir y hacer trading desde Costa Rica.</em>
</p>

<p align="center">
  <a href="https://josoroma.github.io/plata-con-cabeza/"><strong>Abrir el curso</strong></a>
  ·
  <a href="https://josoroma.github.io/plata-con-cabeza/en/"><strong>Open the English edition</strong></a>
  ·
  <a href="#the-seventeen-lessons">Lessons</a>
  ·
  <a href="#how-it-works">How it works</a>
  ·
  <a href="#run-it-locally">Run it locally</a>
  ·
  <a href="#built-with-claude-code">Claude Code harness</a>
</p>

<p align="center">
  <a href="https://github.com/josoroma/plata-con-cabeza/actions/workflows/pages.yml"><img alt="Deploy to GitHub Pages" src="https://github.com/josoroma/plata-con-cabeza/actions/workflows/pages.yml/badge.svg"></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white">
  <img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white">
  <img alt="Zod 4" src="https://img.shields.io/badge/Zod-4-3e67b1?logo=zod&logoColor=white">
  <img alt="Tested with Vitest" src="https://img.shields.io/badge/tested_with-Vitest-6e9f18?logo=vitest&logoColor=white">
  <img alt="Built with Claude Code" src="https://img.shields.io/badge/built_with-Claude_Code-d97757?logo=claude&logoColor=white">
</p>

<p align="center">
  <a href="https://josoroma.github.io/plata-con-cabeza/">
    <img src=".github/assets/home.webp" alt="Home page of Plata con cabeza: seventeen lessons, 472 dated sources and 226 glossary terms" width="880">
  </a>
</p>

## Why it exists

People in Costa Rica earn in colones, often save in dollars, and have two ways into the markets: a local puesto de bolsa supervised by SUGEVAL, or a broker abroad that accepts Costa Rican residents. Costs, taxes, minimums, deposit protection and currency risk change with the route. The material that explains those trade-offs is scattered, often in English and rarely written with Costa Rica in mind.

Plata con cabeza is a free course written for Costa Rica. Spanish is the original and the default; an [English edition](https://josoroma.github.io/plata-con-cabeza/en/) translates every lesson, lab, quiz, glossary entry and source note, and keeps the Costa Rican setting. Each lesson explains how an option works, what it costs and how people lose money with it, then hands the reader a lab to try it. It never says what to buy.

The last part goes past the basics of trading: the strategies with decades of evidence and what costs leave of them, how to test a rule without fooling yourself, and how to automate it with a bot or an AI agent while a person approves every order.

|   17    |          ~10 h          |                       154                       |                   472                   |      226       |                  86                  |
| :-----: | :---------------------: | :---------------------------------------------: | :-------------------------------------: | :------------: | :----------------------------------: |
| lessons | of reading and practice | figures, 84 of them labs, simulators and drills | sources with publication and read dates | glossary terms | quiz questions, each with its reason |

## Learn by doing

<table>
  <tr>
    <td width="50%"><img src=".github/assets/simulador.webp" alt="Paper-trading desk replaying a market with candles, a 20-candle average, a target and a stop"></td>
    <td width="50%"><img src=".github/assets/costa-rica.webp" alt="Simulator comparing a dollar CDP in Costa Rica with a fund bought abroad"></td>
  </tr>
  <tr>
    <td><strong>Paper trading.</strong> Replay a market candle by candle with play money, set a target and a stop, and review every trade in multiples of the risk taken.</td>
    <td><strong>Here or abroad.</strong> A dollar CDP in Costa Rica against a fund bought through a foreign broker, after dividend withholding, fund fees and wire costs.</td>
  </tr>
  <tr>
    <td><img src=".github/assets/bitcoin.webp" alt="Bar chart of monthly bitcoin purchases by starting month"></td>
    <td><img src=".github/assets/riesgo.webp" alt="Three hundred simulated equity paths for a trading method"></td>
  </tr>
  <tr>
    <td><strong>Monthly buys.</strong> Pick the first month and the amount, and see how buying bitcoin every month turned out, valued at the price of 6 December 2026.</td>
    <td><strong>Losing streaks.</strong> Three hundred simulated paths show how hit rate, payoff and risk per trade shape the drawdowns a method goes through.</td>
  </tr>
  <tr>
    <td><img src=".github/assets/etfs.webp" alt="Two funds on the same index with different annual fees, compounded over 30 years"></td>
    <td><img src=".github/assets/velas.webp" alt="Candle builder with sliders for open, close and both wicks"></td>
  </tr>
  <tr>
    <td><strong>Fee drag.</strong> Two funds on the same index, one charging 0.07% a year and the other 1.00%, compounded over thirty years.</td>
    <td><strong>Build a candle.</strong> Move the open, the close and the wicks, and the reading under the chart says who held control of the period.</td>
  </tr>
  <tr>
    <td><img src=".github/assets/bots.webp" alt="Simulator of a bot that repeats a purchase every ten seconds, with four controls to switch on and the hour's result"></td>
    <td><img src=".github/assets/agentes.webp" alt="Harness designer for an AI research agent, with its pieces, brakes on orders, a broker mode and the risks each choice leaves open"></td>
  </tr>
  <tr>
    <td><strong>Runaway bot.</strong> A bot forgets it already bought and repeats the order every ten seconds for an hour. Switch on a position cap, an order limit, a daily loss limit or a kill switch and see how much each one stops.</td>
    <td><strong>Agent harness.</strong> Choose the pieces of a Claude Code research agent and the brakes on its orders, then read the files it would write and who ends up sending an order.</td>
  </tr>
</table>

## The seventeen lessons

| #   | Lección                             | Lesson                                      | What the reader practices                                                                                                                          |
| --- | ----------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01  | Antes de invertir                   | Before you invest                           | Emergency fund, inflation and purchasing power, colones against dollars, compound growth and the cost of waiting                                   |
| 02  | Invertir desde Costa Rica           | Investing from Costa Rica                   | Who supervises what, which deposits are guaranteed, what foreign brokers say about residents, taxes, wire fees, US estate tax                      |
| 03  | Mercados e índices                  | Markets and indexes                         | How the S&P 500 and the Nasdaq-100 are built and weighted, their drawdowns, and how much the starting year matters                                 |
| 04  | ETF: un mercado en un solo título   | ETFs: a whole market in one security        | Arbitrage, fee drag, US against Irish domicile, reading a fact sheet, world, developed and emerging-market funds                                   |
| 05  | Bonos y renta fija                  | Bonds and fixed income                      | Price and yield, duration, the yield curve, credit ratings, inflation and after-tax returns                                                        |
| 06  | Armar un portafolio                 | Building a portfolio                        | Stock and bond mix, correlation, rebalancing, currency exposure, costs and a written investment policy                                             |
| 07  | Velas japonesas                     | Candlestick charts                          | Building candles, changing the timeframe, exploring and drilling patterns, and what the research found about them                                  |
| 08  | Análisis técnico                    | Technical analysis                          | Moving averages, support and resistance, RSI, trend drills and the overfitting trap                                                                |
| 09  | Estrategias de trading              | Trading strategies                          | Expectancy, trading costs, order types, strategy families and a written trading plan                                                               |
| 10  | Gestión de riesgo                   | Risk management                             | Position sizing, stops, the maths of recovery, losing streaks, leverage and liquidation, the Kelly criterion                                       |
| 11  | Bitcoin y cripto                    | Bitcoin and crypto                          | Supply, mining a block, keys and custody, price history, monthly buys, bitcoin in a 60/40 portfolio, rules in Costa Rica                           |
| 12  | Simulador de trading                | Trading simulator                           | Paper trading on replayed markets, with a journal, missions and a debrief after each session                                                       |
| 13  | Tendencia y momentum                | Trend and momentum                          | Time-series and cross-sectional momentum, a century of trend evidence, channel breakouts, volatility targeting and momentum crashes                |
| 14  | Reversión, pares y primas           | Reversion, pairs and premiums               | Short-term reversal and its costs, pairs that stop converging, carry between colones and dollars, factor premiums and the factor zoo               |
| 15  | Probar una estrategia sin engañarse | Testing a strategy without fooling yourself | Backtest metrics, the best of many tries, data traps, turnover costs, walk-forward and bootstrap tests, years of track record                      |
| 16  | Bots de trading                     | Trading bots                                | The parts of a bot, the APIs open to Costa Rica residents, a runaway-bot simulator, API-key permissions, stops in a flash crash, scams             |
| 17  | IA y agentes                        | AI and agents                               | What machine learning and language models showed after costs, look-ahead contamination, a Claude harness designer, prompt injection, running costs |

Every lesson ends with key points and a short quiz whose explanations teach even when the answer was right. Two reference pages tie the course together: [Fuentes](https://josoroma.github.io/plata-con-cabeza/fuentes/) ([Sources](https://josoroma.github.io/plata-con-cabeza/en/fuentes/)) lists all 472 sources and [Glosario](https://josoroma.github.io/plata-con-cabeza/glosario/) ([Glossary](https://josoroma.github.io/plata-con-cabeza/en/glosario/)) defines 226 terms.

## How it works

| Piece           | Design                                                                                                                                                                                                                                                                                                                 |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hosting         | Next.js App Router with `output: 'export'`. Every page is HTML built ahead of time and served by GitHub Pages, so there is no server to run.                                                                                                                                                                           |
| Languages       | Spanish lives at the root URLs and English under `/en/`, with the same slugs, section ids and quiz ids. Each edition has its own root layout, and the ES · EN switch in the sidebar opens the same page in the other language. Progress is shared, so a lesson finished in one edition shows as finished in the other. |
| Bitcoin figures | The build reads the Coinbase spot price, the Ministerio de Hacienda dollar rate, mempool.space fees and the Blockchain.com block height into a JSON snapshot. A scheduled workflow rebuilds every six hours, and readers' browsers never call those services.                                                          |
| Quizzes         | The page ships the questions with their options dealt in a seeded order. Each lesson's answers sit in a separate JSON file that the quiz fetches when the reader submits, then grades in the browser.                                                                                                                  |
| Charts          | Example price series come from seeded generators, so the server and the browser draw the same candles. Real series are bundled with their source and as-of date.                                                                                                                                                       |
| Privacy         | Progress, quiz scores and simulator settings stay in the browser's `localStorage`. No analytics, no cookies, no forms.                                                                                                                                                                                                 |
| Sources         | Each real-world figure links to its entry on `/fuentes`, with publisher, publication date and the date it was read. Tax and regulatory statements also say when they were checked.                                                                                                                                     |

**Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript in strict mode, Tailwind CSS 4 with shadcn/ui on Base UI, Motion, Recharts, TradingView Lightweight Charts, Jotai, Zod 4, Vitest, ESLint and Prettier.

## Run it locally

The project is developed and built on Node.js 26.

```bash
git clone https://github.com/josoroma/plata-con-cabeza.git
cd plata-con-cabeza
npm ci
npm run dev -- -p 3220
```

Then open http://localhost:3220.

| Command                  | What it does                                          |
| ------------------------ | ----------------------------------------------------- |
| `npm run dev -- -p 3220` | Development server                                    |
| `npm run check`          | Prettier, ESLint, `tsc --noEmit` and the Vitest suite |
| `npm run build`          | Static export to `out/`, with a new Bitcoin snapshot  |
| `npm start`              | Serves `out/` the way GitHub Pages does               |

To try the exact build GitHub Pages publishes:

```bash
PAGES_BASE_PATH=/plata-con-cabeza npm run build
npm start -- --base /plata-con-cabeza
```

Then open http://localhost:3230/plata-con-cabeza/.

Every push to `main` runs [the Pages workflow](.github/workflows/pages.yml): it builds the site, runs the checks and publishes `out/`. The same workflow runs every six hours to refresh the Bitcoin figures, and on demand from the Actions tab.

## Built with Claude Code

The repository carries the harness used to write the course, so a new lesson follows the same rules as the existing seventeen. Open Claude Code in this folder and it loads them.

| Path                     | What it holds                                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `CLAUDE.md`              | Project map, commands and the mistakes that are easy to make                                                              |
| `.claude/rules/`         | Code style, architecture, lesson shape, Spanish and English writing, and sourcing                                         |
| `.claude/skills/`        | `/add-lesson`, `/add-simulator`, `/refresh-facts`, `/review-copy`, `/check-conventions`, and the third-party `/humanizer` |
| `.claude/agents/`        | `lesson-author`, `fact-checker`, `conventions-reviewer` and `copy-editor`                                                 |
| `eslint/conventions.mjs` | Lint rules for file layout, component shape and naming, so the conventions hold without a reviewer                        |

The conventions in short: 2-space indentation, single quotes, trailing commas and no semicolons; named exports only, with `export default` reserved for Next's special files; imports through the `@/` alias; components that only render, with state and handlers in hooks and the maths in tested `utils.ts` files.

## Corrections

Rates, prices and rules change. If a figure is out of date, open an issue with the new value, its source and the date you read it.

## Not financial advice

Plata con cabeza es material educativo. No es asesoría financiera, legal ni tributaria, y no recomienda comprar ni vender ningún instrumento. Toda inversión puede perder valor.

The course is educational material, not financial, legal or tax advice. Its figures were last reviewed on 6 December 2026; check the cited source before relying on any of them.

<p align="center"><sub>Hecho en Costa Rica.</sub></p>
