import { useAtom } from 'jotai'
import { useMemo, useState } from 'react'

import {
  journalAtom,
  sessionAtom,
  ticketAtom,
} from '@/app/(es)/simulador/atoms'
import {
  DEFAULT_MODE,
  DEFAULT_VIEW,
  INITIAL_JOURNAL,
  START_BALANCE,
  STOP_STEP,
  VIEW_SIZES,
} from '@/app/(es)/simulador/constants'
import type {
  Feedback,
  MarketMode,
  MarketPickerProps,
  OrderTicketProps,
  PositionPanelProps,
  ReplayBarProps,
  StepResult,
  TicketFieldId,
  ViewId,
} from '@/app/(es)/simulador/types'
import {
  advance,
  appendTrades,
  canPlaceStop,
  closeAtMarket,
  createSession,
  deskLegend,
  lastClose,
  marketBars,
  nextSeed,
  nudgeStop,
  pickValue,
  placeOrder,
  planOrder,
  removeTarget,
  sessionTrades,
  stopToEntry,
  swingDistance,
  withField,
} from '@/app/(es)/simulador/utils'
import {
  LOAD_HINT,
  MARKET_OPTIONS,
  SETUP_OPTIONS,
  SIDE_OPTIONS,
  SUBMIT_LABELS,
  VIEW_OPTIONS,
} from '@/app/en/simulador/constants'
import {
  accountStats,
  describeEvents,
  deskAssumptions,
  deskChartLabel,
  marketLabel,
  planLevels,
  planNote,
  positionRows,
  positionTitle,
  progressLabel,
  resetNote,
  resumeFeedback,
  sessionScene,
  sessionSummary,
  sizingLines,
  startFeedback,
  stopStepLabel,
  swingLabel,
  ticketFields,
} from '@/app/en/simulador/utils'

/**
 * The trading desk: replays one market a candle at a time, sends the ticket
 * as an order, manages the open position and files each closed trade in the
 * journal. The engine lives in utils; this hook only keeps and swaps state.
 */
export const useTradingDesk = () => {
  const [session, setSession] = useAtom(sessionAtom)
  const [journal, setJournal] = useAtom(journalAtom)
  const [ticket, setTicket] = useAtom(ticketAtom)
  const [mode, setMode] = useState<MarketMode>(DEFAULT_MODE)
  const [view, setView] = useState<ViewId>(DEFAULT_VIEW)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [isConfirming, setIsConfirming] = useState(false)

  const bars = marketBars(session.market, session.seed)
  const { position } = session
  const plan = planOrder(ticket, lastClose(session, bars), session.balance)

  const trades = useMemo(
    () => sessionTrades(journal.trades, session.number),
    [journal.trades, session.number],
  )

  // The chart is rebuilt whenever its scenario changes identity, so the
  // scenario is only recomputed when something drawn on it can change.
  const scene = useMemo(
    () => sessionScene(session, ticket, trades, VIEW_SIZES[view]),
    [session, ticket, trades, view],
  )

  const apply = (result: StepResult) => {
    setSession(result.session)
    if (result.closed.length > 0)
      setJournal((current) => appendTrades(current, result.closed))
    const said = describeEvents(result.events, result.session, bars)
    if (said) setFeedback(said)
  }

  const start = (number: number, balance: number, isNewAccount: boolean) => {
    const next = createSession({
      mode,
      seed: nextSeed(session.seed),
      number,
      balance,
    })
    setSession(next)
    setFeedback(startFeedback(next, isNewAccount))
    setIsConfirming(false)
  }

  const onMode = (next: string[]) => {
    const picked = pickValue(MARKET_OPTIONS, next)
    if (picked) setMode(picked)
  }

  const onView = (next: string[]) => {
    const picked = pickValue(VIEW_OPTIONS, next)
    if (picked) setView(picked)
  }

  const onSide = (next: string[]) => {
    const side = pickValue(SIDE_OPTIONS, next)
    if (side) setTicket((current) => ({ ...current, side }))
  }

  const onSetup = (next: string[]) => {
    const setup = pickValue(SETUP_OPTIONS, next)
    if (setup) setTicket((current) => ({ ...current, setup }))
  }

  const onField = (id: TicketFieldId, value: number) =>
    setTicket((current) => withField(current, id, value))

  const onSwingStop = () =>
    setTicket((current) =>
      withField(
        current,
        'stopDistance',
        swingDistance(bars, session.cursor, current.side),
      ),
    )

  const onLoad = () => {
    if (!position) start(session.number + 1, session.balance, false)
  }

  const onConfirmReset = () => {
    setJournal(INITIAL_JOURNAL)
    start(1, START_BALANCE, true)
  }

  const picker = {
    choice: { options: MARKET_OPTIONS, value: mode, onChange: onMode },
    canLoad: !position,
    loadHint: position ? LOAD_HINT : '',
    resetNote: resetNote(),
    isConfirming,
    onLoad,
    onAskReset: () => setIsConfirming(true),
    onConfirmReset,
    onCancelReset: () => setIsConfirming(false),
  } satisfies MarketPickerProps

  const replay = {
    progress: progressLabel(session),
    canAdvance: !session.isFinished,
    onNext: () => apply(advance(session, bars, 1)),
    onSkip: () => apply(advance(session, bars, 5)),
  } satisfies ReplayBarProps

  const order =
    !position && !session.isFinished
      ? ({
          side: { options: SIDE_OPTIONS, value: ticket.side, onChange: onSide },
          setup: {
            options: SETUP_OPTIONS,
            value: ticket.setup,
            onChange: onSetup,
          },
          fields: ticketFields(ticket, onField),
          lines: sizingLines(plan, ticket, session.balance),
          levels: planLevels(plan),
          note: planNote(plan, session.balance),
          submitLabel: SUBMIT_LABELS[ticket.side],
          canSubmit: plan.qty >= 1,
          swingLabel: swingLabel(ticket.side),
          onSwingStop,
          onSubmit: () => apply(placeOrder(session, bars, ticket)),
        } satisfies OrderTicketProps)
      : null

  const holding = position
    ? ({
        title: positionTitle(position),
        rows: positionRows(session, bars),
        stopDownLabel: stopStepLabel(-1),
        stopUpLabel: stopStepLabel(1),
        canStopDown: canPlaceStop(session, bars, position.stop - STOP_STEP),
        canStopUp: canPlaceStop(session, bars, position.stop + STOP_STEP),
        hasTarget: position.target !== null,
        canStopToEntry: canPlaceStop(session, bars, position.entryPrice),
        onStopDown: () => apply(nudgeStop(session, bars, -STOP_STEP)),
        onStopUp: () => apply(nudgeStop(session, bars, STOP_STEP)),
        onStopToEntry: () => apply(stopToEntry(session, bars)),
        onRemoveTarget: () => apply(removeTarget(session)),
        onClose: () => apply(closeAtMarket(session, bars)),
      } satisfies PositionPanelProps)
    : null

  return {
    picker,
    market: marketLabel(session),
    view: { options: VIEW_OPTIONS, value: view, onChange: onView },
    scene,
    legend: deskLegend(scene),
    chartLabel: deskChartLabel(session, bars, scene),
    replay,
    feedback: feedback ?? resumeFeedback(session, bars),
    stats: accountStats(session, bars),
    order,
    holding,
    summary: session.isFinished ? sessionSummary(session, trades, bars) : null,
    assumptions: deskAssumptions(),
  }
}
