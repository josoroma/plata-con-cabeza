import { describe, expect, it } from 'vitest'

import {
  BROKER_READ_RULE,
  CUTOFF_SETUPS,
  DATA_RULE,
  HARNESS_INITIAL,
  HARNESS_NOTES,
  HEADLINES,
  INJECTION_DESIGNS,
  MODEL_PRICES,
  ORDER_TOOLS,
  VERDICT_OPTIONS,
} from '@/app/(es)/ia-y-agentes/constants'
import type {
  BrokerMode,
  HarnessConfig,
  HarnessToggleId,
  RunMode,
  TokenInputs,
} from '@/app/(es)/ia-y-agentes/types'
import {
  costFacts,
  cronFile,
  dailyTokenCost,
  designById,
  designOutcome,
  drillStats,
  edgeBars,
  edgeReading,
  edgeResult,
  edgeStats,
  fileOptions,
  formatBps,
  harnessFiles,
  harnessNotes,
  harnessReading,
  harnessStats,
  headlineViews,
  mcpFile,
  pickedValue,
  pickFile,
  priceRows,
  pricesFor,
  scoreAfter,
  settingsFile,
  setupAt,
  skillFile,
  tokenBars,
  tokenCost,
  tokenReading,
  tokenStats,
  verdictFeedback,
  verdictOptions,
  withBpsDisplay,
} from '@/app/(es)/ia-y-agentes/utils'

const NBSP = '\u00a0'

const config = (changes: Partial<HarnessConfig> = {}): HarnessConfig => ({
  ...HARNESS_INITIAL,
  ...changes,
})

const allConfigs = () => {
  const toggles: HarnessToggleId[] = [
    'skill',
    'subagent',
    'data',
    'hook',
    'ask',
    'deny',
  ]
  const brokers: BrokerMode[] = ['off', 'paper', 'live']
  const runs: RunMode[] = ['session', 'headless']

  return Array.from({ length: 2 ** toggles.length }, (_, mask) =>
    Object.fromEntries(
      toggles.map((id, bit) => [id, Boolean(mask & (1 << bit))]),
    ),
  ).flatMap((switches) =>
    brokers.flatMap((broker) =>
      runs.map((run) => ({ ...switches, broker, run }) as HarnessConfig),
    ),
  )
}

const permissions = (value: HarnessConfig) =>
  JSON.parse(settingsFile(value)).permissions as Record<string, string[]>

const watcher: TokenInputs = {
  runs: 26,
  input: 30_000,
  output: 3_000,
  account: 5_000,
}

describe('edge versus cost', () => {
  it('reproduces the hand-worked default: 34 pb of edge and 10 pb per round trip', () => {
    const result = edgeResult({ edge: 34, cost: 10, days: 252 })
    expect(result.dailyCost).toBeCloseTo(19)
    expect(result.dailyNet).toBeCloseTo(15)
    expect(result.annualNet).toBeCloseTo(0.378)
    expect(result.breakEven).toBeCloseTo(17.8947, 4)
  })

  it('agrees with the study: gains at 5 and 10 pb, a loss at 20 pb', () => {
    expect(
      edgeResult({ edge: 34, cost: 5, days: 252 }).dailyNet,
    ).toBeGreaterThan(0)
    expect(
      edgeResult({ edge: 34, cost: 10, days: 252 }).dailyNet,
    ).toBeGreaterThan(0)
    expect(edgeResult({ edge: 34, cost: 20, days: 252 }).dailyNet).toBeLessThan(
      0,
    )
  })

  it('returns zeros when there is neither edge nor cost', () => {
    const result = edgeResult({ edge: 0, cost: 0, days: 252 })
    expect(result).toEqual({
      dailyCost: 0,
      dailyNet: 0,
      annualNet: 0,
      breakEven: 0,
    })
    expect(edgeReading({ edge: 0, cost: 0, days: 252 }, result)).toMatch(
      /Sin ventaja bruta/,
    )
  })

  it('scales the year with the trading days', () => {
    const full = edgeResult({ edge: 34, cost: 10, days: 252 }).annualNet
    const month = edgeResult({ edge: 34, cost: 10, days: 21 }).annualNet
    expect(month).toBeCloseTo(full / 12)
  })

  it('draws one bar per cost step, green while the edge survives', () => {
    const bars = edgeBars(34, 252)
    expect(bars).toHaveLength(7)
    expect(bars[0].costo).toBe(`0${NBSP}pb`)
    expect(bars[0].neto).toBeCloseTo(0.8568)
    expect(bars[2].fill).not.toBe(bars[4].fill)
    expect(Number(bars[4].neto)).toBeLessThan(0)
  })

  it('explains a loss and a gain in words', () => {
    const loss = { edge: 34, cost: 20, days: 252 }
    expect(edgeReading(loss, edgeResult(loss))).toMatch(/pierde/)
    const gain = { edge: 34, cost: 10, days: 252 }
    expect(edgeReading(gain, edgeResult(gain))).toMatch(/17,9/)
    expect(edgeStats(edgeResult(loss))[1].tone).toBe('bad')
  })

  it('prints basis points with the unit', () => {
    expect(formatBps(17.894, 1)).toBe(`17,9${NBSP}pb`)
    const fields = [
      { id: 'edge', value: 34, display: '34' },
      { id: 'days', value: 252, display: '252' },
    ]
    expect(withBpsDisplay(fields).map((field) => field.display)).toEqual([
      `34${NBSP}pb`,
      '252',
    ])
  })
})

describe('contaminated backtests drill', () => {
  it('gives every case four facts and a known verdict', () => {
    const verdicts = VERDICT_OPTIONS.map((option) => option.id)
    for (const setup of CUTOFF_SETUPS) {
      expect(setup.facts).toHaveLength(4)
      expect(verdicts).toContain(setup.answer)
    }
    for (const verdict of verdicts)
      expect(CUTOFF_SETUPS.some((setup) => setup.answer === verdict)).toBe(true)
  })

  it('cycles through the cases', () => {
    expect(setupAt(0)).toBe(CUTOFF_SETUPS[0])
    expect(setupAt(CUTOFF_SETUPS.length)).toBe(CUTOFF_SETUPS[0])
  })

  it('marks the right and the wrong option once the reader picks', () => {
    const setup = CUTOFF_SETUPS[0]
    const idle = verdictOptions(setup, null, () => undefined)
    expect(idle.every((option) => option.state === 'idle')).toBe(true)

    const wrong = VERDICT_OPTIONS.find((option) => option.id !== setup.answer)
    const picked = verdictOptions(setup, wrong?.id ?? null, () => undefined)
    expect(picked.find((option) => option.id === setup.answer)?.state).toBe(
      'correct',
    )
    expect(picked.find((option) => option.id === wrong?.id)?.state).toBe(
      'wrong',
    )
    expect(picked.every((option) => option.isDisabled)).toBe(true)
  })

  it('explains the case after an answer, and keeps score', () => {
    const setup = CUTOFF_SETUPS[0]
    expect(verdictFeedback(setup, null)).toBe('')
    expect(verdictFeedback(setup, setup.answer)).toMatch(/^Correcto\./)
    expect(verdictFeedback(setup, 'defendible')).toMatch(/^Era «/)

    const score = scoreAfter(scoreAfter({ right: 0, total: 0 }, true), false)
    expect(score).toEqual({ right: 1, total: 2 })
    expect(drillStats(score, 1).map((stat) => stat.value)).toEqual([
      '1 de 2',
      `2 de ${CUTOFF_SETUPS.length}`,
    ])
  })
})

describe('harness designer', () => {
  it('never allows an order tool and keeps allow globs behind a server prefix', () => {
    for (const value of allConfigs()) {
      const allow = permissions(value).allow ?? []
      for (const tool of ORDER_TOOLS) expect(allow).not.toContain(tool)
      for (const rule of allow.filter((item) => item.includes('*')))
        expect(rule).toMatch(/^mcp__[a-z]+__|^Bash\(/)
    }
  })

  it('puts the order tools in ask or deny only when a broker is connected', () => {
    for (const value of allConfigs()) {
      const rules = permissions(value)
      const expectAsk = value.broker !== 'off' && value.ask
      const expectDeny = value.broker !== 'off' && value.deny
      expect((rules.ask ?? []).includes(ORDER_TOOLS[0])).toBe(expectAsk)
      expect(rules.deny.includes(ORDER_TOOLS[0])).toBe(expectDeny)
      expect(rules.deny).toContain('Read(./.env)')
    }
  })

  it('writes strict JSON with the hook only when it is on', () => {
    const withHook = JSON.parse(settingsFile(config({ hook: true })))
    const group = withHook.hooks.PreToolUse[0]
    expect(group.matcher).toBe(ORDER_TOOLS.join('|'))
    expect(group.hooks[0]).toMatchObject({ type: 'command', timeout: 30 })
    expect(JSON.parse(settingsFile(config())).hooks).toBeUndefined()
  })

  it('reads data and broker accounts through allow rules', () => {
    const rules = permissions(config())
    expect(rules.allow).toEqual(
      expect.arrayContaining([DATA_RULE, BROKER_READ_RULE]),
    )
    expect(
      permissions(config({ broker: 'off', data: false, subagent: false }))
        .allow,
    ).toBeUndefined()
  })

  it('lists the MCP servers that are on, with the paper or live address', () => {
    const paper = JSON.parse(mcpFile(config({ broker: 'paper' })))
    expect(Object.keys(paper.mcpServers)).toEqual(['marketdata', 'broker'])
    expect(paper.mcpServers.broker.url).toMatch(/paper/)
    const live = JSON.parse(mcpFile(config({ broker: 'live', data: false })))
    expect(Object.keys(live.mcpServers)).toEqual(['broker'])
    expect(live.mcpServers.broker.type).toBe('http')
  })

  it('creates only the files the configuration needs, settings first', () => {
    const everything = harnessFiles(
      config({ hook: true, run: 'headless' }),
    ).map((item) => item.id)
    expect(everything).toEqual([
      'settings',
      'mcp',
      'skill',
      'agent',
      'hook',
      'cron',
    ])
    const bare = harnessFiles(
      config({ skill: false, subagent: false, data: false, broker: 'off' }),
    ).map((item) => item.id)
    expect(bare).toEqual(['settings'])
    const files = harnessFiles(config())
    expect(pickFile(files, 'cron').id).toBe('settings')
    expect(fileOptions(files).map((option) => option.label)).toEqual([
      'settings.json',
      '.mcp.json',
      'SKILL.md',
      'backtester.md',
    ])
  })

  it('reads a picked option and ignores a cleared one', () => {
    const options = fileOptions(harnessFiles(config()))
    expect(pickedValue(options, ['mcp'])).toBe('mcp')
    expect(pickedValue(options, [])).toBeNull()
    expect(pickedValue(options, ['cron'])).toBeNull()
  })

  it('switches the skill between the data server and local files', () => {
    expect(skillFile(config({ data: true }))).toMatch(/marketdata tools/)
    expect(skillFile(config({ data: false }))).toMatch(/data\//)
    expect(skillFile(config())).toMatch(/^---\nname: market-brief\n/)
  })

  it('runs the scheduled job in dontAsk with read tools only', () => {
    const script = cronFile(config({ run: 'headless' }))
    expect(script).toMatch(/--permission-mode dontAsk/)
    expect(script).toMatch(/"mcp__broker__get_\*"/)
    for (const tool of ORDER_TOOLS) expect(script).not.toContain(tool)
  })

  it('flags a live broker with no brake as the most serious risk', () => {
    const notes = harnessNotes(config())
    expect(notes[0]).toMatchObject({ id: 'sin-freno-vivo', tone: 'danger' })
    expect(notes.map((note) => note.id)).toContain('triada')
    expect(harnessStats(config(), harnessFiles(config()), notes)[0].value).toBe(
      'El agente, con plata real',
    )
    expect(harnessReading(config())).toMatch(/plata real/)
  })

  it('lets deny win over ask and the hook', () => {
    const value = config({ deny: true, ask: true, hook: true })
    const ids = harnessNotes(value).map((note) => note.id)
    expect(ids).toContain('deny')
    expect(ids).toContain('deny-gana')
    expect(ids).not.toContain('ask-sesion')
    expect(ids).not.toContain('triada')
    expect(
      harnessStats(value, harnessFiles(value), harnessNotes(value))[0].value,
    ).toBe('Usted, en el bróker')
  })

  it('warns that a hook is a fragile brake in a scheduled run', () => {
    const ids = harnessNotes(config({ hook: true, run: 'headless' })).map(
      (note) => note.id,
    )
    expect(ids).toContain('sin-pantalla-hook')
    expect(ids).toContain('sin-pantalla-modo')
    expect(ids).not.toContain('solo-hook')
  })

  it('has a text for every note it can produce', () => {
    for (const value of allConfigs())
      for (const note of harnessNotes(value)) {
        expect(
          HARNESS_NOTES[note.id as keyof typeof HARNESS_NOTES],
        ).toBeDefined()
        expect(note.text.length).toBeGreaterThan(20)
      }
  })
})

describe('prompt injection demo', () => {
  it('shows the hidden instruction only in the agent view', () => {
    const hiddenCount = HEADLINES.filter((item) => item.hidden).length
    expect(hiddenCount).toBe(1)
    expect(headlineViews('usted').every((item) => item.hidden === null)).toBe(
      true,
    )
    expect(
      headlineViews('agente').filter((item) => item.hidden !== null),
    ).toHaveLength(1)
  })

  it('finds each design and states its outcome as a risk line', () => {
    expect(designById('separado').tone).toBe('good')
    expect(designById('todo-en-uno').tone).toBe('danger')
    for (const design of INJECTION_DESIGNS) expect(design.steps).toHaveLength(4)
    expect(designOutcome(designById('con-hook'))).toEqual([
      {
        id: 'con-hook',
        tone: 'warn',
        text: designById('con-hook').outcome,
      },
    ])
  })
})

describe('token costs', () => {
  it('matches the hand-worked watcher on Sonnet 5.5', () => {
    const sonnet = pricesFor('sonnet', watcher.input)
    expect(dailyTokenCost(sonnet, watcher, 'sin-cache')).toBeCloseTo(2.34)
    expect(dailyTokenCost(sonnet, watcher, 'con-cache')).toBeCloseTo(1.7875)
    expect(tokenCost('sonnet', watcher, 'con-cache').monthly).toBeCloseTo(
      37.5375,
    )
  })

  it('matches the other models without the cache', () => {
    expect(tokenCost('haiku', watcher, 'sin-cache').daily).toBeCloseTo(0.117)
    expect(tokenCost('opus', watcher, 'sin-cache').daily).toBeCloseTo(4.68)
    expect(tokenCost('fable', watcher, 'sin-cache').daily).toBeCloseTo(9.36)
  })

  it('returns zero with no runs and no share with no account', () => {
    const idle = { ...watcher, runs: 0 }
    expect(tokenCost('opus', idle, 'con-cache').daily).toBe(0)
    expect(
      tokenCost('opus', { ...watcher, account: 0 }, 'sin-cache').yearlyShare,
    ).toBe(0)
  })

  it('writes the cache on every run when there are fewer runs than hours', () => {
    const sonnet = pricesFor('sonnet', watcher.input)
    const three = { ...watcher, runs: 3 }
    const expected = (3 * 25_000 * 4 + 3 * 5_000 * 2 + 3 * 3_000 * 10) / 1e6
    expect(dailyTokenCost(sonnet, three, 'con-cache')).toBeCloseTo(expected)
  })

  it('moves long Haiku prompts to the higher tier', () => {
    expect(pricesFor('haiku', 100_000).input).toBe(0.1)
    expect(pricesFor('haiku', 100_001).input).toBe(0.5)
    expect(pricesFor('opus', 100_001).input).toBe(4)
  })

  it('matches the cached monthly figures of the research notes', () => {
    const monthly = (model: 'haiku' | 'opus' | 'fable') =>
      tokenCost(model, watcher, 'con-cache').monthly
    expect(monthly('haiku')).toBeCloseTo(1.93, 2)
    expect(monthly('opus')).toBeCloseTo(75.08, 2)
    expect(monthly('fable')).toBeCloseTo(148.16, 2)
  })

  it('compares the four models and states the share of the account', () => {
    const bars = tokenBars(watcher, 'con-cache', 'opus')
    expect(bars.map((bar) => bar.modelo)).toEqual(
      MODEL_PRICES.map((model) => model.label),
    )
    expect(bars.filter((bar) => bar.fill === bars[2].fill)).toHaveLength(1)
    expect(bars[0].fill).toBe(bars[1].fill)
    const cost = tokenCost('sonnet', watcher, 'con-cache')
    expect(cost.yearlyShare).toBeCloseTo(0.0901, 4)
    expect(tokenStats(cost)[1].value).toBe('US$37,54')
    expect(tokenReading('sonnet', 'con-cache', watcher, cost)).toMatch(
      /Sonnet 5\.5 con caché/,
    )
  })

  it('prints the price table in dollars per million tokens', () => {
    const rows = priceRows()
    expect(rows).toHaveLength(5)
    expect(rows.find((row) => row.id === 'sonnet')?.cells).toEqual({
      input: 'US$2',
      write: 'US$4',
      hit: 'US$0,10',
      output: 'US$10',
    })
  })

  it('prints the plan prices and the exchange rate for the prose', () => {
    const facts = costFacts()
    expect(facts.pro).toBe('US$20')
    expect(facts.proAnnual).toBe('US$17')
    expect(facts.rate).toBe('₡448')
    expect(facts.rateDate).toBe('5 de diciembre de 2026')
    expect(facts.longPrompt).toBe(`100${NBSP}000`)
  })
})
