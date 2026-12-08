import { useEffect, useRef, useState } from 'react'

import { useLocale } from '@/hooks/use-locale'
import { usePaletteKey } from '@/hooks/use-palette-key'
import { mountCandleChart } from '@/lib/charts/candle-chart'
import {
  COMPACT_WIDTH,
  DEFAULT_CHART_HEIGHT,
  VIEWPORT_MARGIN,
} from '@/lib/charts/constants'
import type { CandleChartProps } from '@/lib/charts/types'
import { buildLevelKey, frameHeight, frameMaxWidth } from '@/lib/charts/utils'

/**
 * Mounts a lightweight-charts instance while the frame is near the viewport,
 * and rebuilds it when the data, the size class or the theme changes.
 */
export const useCandleChart = ({
  scenario,
  kind = 'candles',
  height = DEFAULT_CHART_HEIGHT,
  showTime = false,
}: Pick<CandleChartProps, 'scenario' | 'kind' | 'height' | 'showTime'>) => {
  const frameRef = useRef<HTMLDivElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const readoutRef = useRef<HTMLDivElement>(null)
  const [isNear, setIsNear] = useState(false)
  const [isCompact, setIsCompact] = useState(false)
  const paletteKey = usePaletteKey()
  const locale = useLocale()

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const viewport = new IntersectionObserver(
      ([entry]) => setIsNear(entry.isIntersecting),
      { rootMargin: VIEWPORT_MARGIN },
    )
    const size = new ResizeObserver(([entry]) =>
      setIsCompact(entry.contentRect.width < COMPACT_WIDTH),
    )
    viewport.observe(frame)
    size.observe(frame)
    return () => {
      viewport.disconnect()
      size.disconnect()
    }
  }, [])

  useEffect(() => {
    const host = hostRef.current
    if (!isNear || !host) return
    return mountCandleChart(host, {
      scenario,
      kind,
      height,
      showTime,
      compact: isCompact,
      locale,
      onReadout: (text) => {
        if (readoutRef.current) readoutRef.current.textContent = text
      },
    })
  }, [isNear, scenario, kind, height, showTime, isCompact, paletteKey, locale])

  return {
    frameRef,
    hostRef,
    readoutRef,
    frameStyle: { height: frameHeight(scenario, height, showTime) },
    wrapStyle: { maxWidth: frameMaxWidth(scenario) },
    levelKey: isCompact ? buildLevelKey(scenario, locale) : [],
  }
}
