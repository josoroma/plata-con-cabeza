import {
  CandlestickSeries,
  ColorType,
  CrosshairMode,
  HistogramSeries,
  LineSeries,
  LineStyle,
  createChart,
  createSeriesMarkers,
  type ISeriesApi,
  type SeriesMarker,
  type SeriesType,
  type Time,
  type UTCTimestamp,
} from 'lightweight-charts'

import {
  SECONDS_PER_DAY,
  SESSION_EPOCH,
  SUB_PANE_HEIGHT,
} from '@/lib/charts/constants'
import { mixRgb, readPalette, toCss } from '@/lib/charts/palette'
import type {
  CandleChartOptions,
  ChartTone,
  Palette,
  Rgb,
} from '@/lib/charts/types'
import { formatPrice } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { uiText } from '@/lib/i18n/utils'
import type { Line } from '@/lib/market/types'

const toTime = (index: number) =>
  (SESSION_EPOCH + index * SECONDS_PER_DAY) as UTCTimestamp

const toSession = (time: Time) =>
  Math.round(((time as number) - SESSION_EPOCH) / SECONDS_PER_DAY) + 1

// Price labels in the reader's locale (decimal comma in Spanish). Volume
// keeps its own compact format.
const priceFormat = (locale: Locale) =>
  ({
    type: 'custom',
    formatter: (price: number) => formatPrice(price, locale),
    minMove: 0.01,
  }) as const

const toneColor = (palette: Palette, tone: ChartTone | undefined): Rgb => {
  if (tone === 'bull') return palette.bull
  if (tone === 'bear') return palette.bear
  if (tone === 'primary') return palette.signal
  if (tone === 'alt') return palette.alt
  return palette.muted
}

/**
 * Draws a scenario into `host` with lightweight-charts and returns the
 * function that tears it down. All the imperative chart code lives here so
 * the hook and the component around it stay small.
 */
export const mountCandleChart = (
  host: HTMLElement,
  {
    scenario,
    kind,
    height,
    showTime,
    compact,
    locale,
    onReadout,
  }: CandleChartOptions,
) => {
  const palette = readPalette()
  const text = uiText(locale)
  const { bars } = scenario
  const dim = (color: Rgb) => toCss(mixRgb(color, palette.card, 0.55))
  const isFocused = (index: number) =>
    !scenario.focus ||
    scenario.focus.some(([from, to]) => index >= from && index <= to)
  const guide = {
    color: toCss(palette.muted, 0.5),
    style: LineStyle.Dashed,
    labelBackgroundColor: toCss(mixRgb(palette.card, palette.fg, 0.3)),
  }

  const chart = createChart(host, {
    autoSize: true,
    layout: {
      background: { type: ColorType.Solid, color: 'transparent' },
      textColor: toCss(palette.muted),
      fontFamily: getComputedStyle(document.body).fontFamily,
      fontSize: 11,
      attributionLogo: false,
      panes: {
        enableResize: false,
        separatorColor: toCss(mixRgb(palette.card, palette.fg, 0.12)),
      },
    },
    grid: {
      vertLines: { visible: false },
      horzLines: { color: toCss(mixRgb(palette.card, palette.fg, 0.06)) },
    },
    rightPriceScale: {
      borderVisible: false,
      entireTextOnly: true,
      scaleMargins: { top: 0.14, bottom: 0.13 },
    },
    timeScale: {
      visible: showTime,
      borderVisible: false,
      fixLeftEdge: true,
      fixRightEdge: true,
      tickMarkFormatter: (time: Time) => String(toSession(time)),
    },
    localization: {
      timeFormatter: (time: Time) => `Sesión ${toSession(time)}`,
    },
    crosshair: { mode: CrosshairMode.Normal, vertLine: guide, horzLine: guide },
    handleScroll: false,
    handleScale: false,
  })

  let main: ISeriesApi<SeriesType>
  if (kind === 'line') {
    const series = chart.addSeries(LineSeries, {
      color: toCss(palette.signal),
      lineWidth: 2,
      priceFormat: priceFormat(locale),
      priceLineVisible: false,
      lastValueVisible: false,
    })
    series.setData(
      bars.map((bar, index) => ({ time: toTime(index), value: bar.c })),
    )
    main = series
  } else {
    const series = chart.addSeries(CandlestickSeries, {
      priceFormat: priceFormat(locale),
      upColor: toCss(palette.upFill),
      downColor: toCss(palette.downFill),
      borderUpColor: toCss(palette.upLine),
      borderDownColor: toCss(palette.downLine),
      wickUpColor: toCss(palette.upLine),
      wickDownColor: toCss(palette.downLine),
      priceLineVisible: false,
      lastValueVisible: false,
    })
    series.setData(
      bars.map((bar, index) => {
        const point = {
          time: toTime(index),
          open: bar.o,
          high: bar.h,
          low: bar.l,
          close: bar.c,
        }
        if (isFocused(index)) return point
        const isUp = bar.c >= bar.o
        const edge = dim(isUp ? palette.upLine : palette.downLine)
        return {
          ...point,
          color: dim(isUp ? palette.upFill : palette.downFill),
          borderColor: edge,
          wickColor: edge,
        }
      }),
    )
    main = series
  }

  const addLine = (line: Line, pane: number) => {
    const series = chart.addSeries(
      LineSeries,
      {
        color: toCss(toneColor(palette, line.tone)),
        lineWidth: line.width ?? 1,
        lineStyle: line.dashed ? LineStyle.Dashed : LineStyle.Solid,
        priceFormat: priceFormat(locale),
        priceLineVisible: false,
        lastValueVisible: false,
        crosshairMarkerVisible: false,
      },
      pane,
    )
    series.setData(
      line.values.flatMap((value, index) =>
        value == null ? [] : [{ time: toTime(index), value }],
      ),
    )
    return series
  }

  scenario.lines?.forEach((line) => addLine(line, 0))

  scenario.segments?.forEach((segment) => {
    const series = chart.addSeries(LineSeries, {
      color: toCss(toneColor(palette, segment.tone)),
      lineWidth: 2,
      lineStyle: segment.dashed ? LineStyle.Dashed : LineStyle.Solid,
      priceLineVisible: false,
      lastValueVisible: false,
      crosshairMarkerVisible: false,
    })
    series.setData([
      { time: toTime(segment.from[0]), value: segment.from[1] },
      { time: toTime(segment.to[0]), value: segment.to[1] },
    ])
  })

  scenario.levels?.forEach((level) =>
    main.createPriceLine({
      price: level.price,
      color: toCss(toneColor(palette, level.tone)),
      lineWidth: 1,
      lineStyle: level.dashed ? LineStyle.Dashed : LineStyle.Solid,
      axisLabelVisible: true,
      title: compact ? '' : (level.label ?? ''),
    }),
  )

  if (scenario.markers?.length) {
    const markers: SeriesMarker<Time>[] = [...scenario.markers]
      .sort((a, b) => a.at - b.at)
      .map((marker) => ({
        time: toTime(marker.at),
        position: marker.side === 'over' ? 'aboveBar' : 'belowBar',
        shape: marker.side === 'over' ? 'arrowDown' : 'arrowUp',
        color: toCss(toneColor(palette, marker.tone)),
        text: marker.text,
        size: 1,
      }))
    createSeriesMarkers(main, markers)
  }

  scenario.panes?.forEach((pane, offset) => {
    const index = offset + 1
    if (pane.kind === 'volume') {
      const volume = chart.addSeries(
        HistogramSeries,
        {
          priceFormat: { type: 'volume' },
          priceLineVisible: false,
          lastValueVisible: false,
        },
        index,
      )
      volume.setData(
        bars.map((bar, at) => ({
          time: toTime(at),
          value: bar.v,
          color: toCss(
            mixRgb(
              bar.c >= bar.o ? palette.bull : palette.bear,
              palette.card,
              0.35,
            ),
          ),
        })),
      )
      return
    }
    if (pane.histogram) {
      const histogram = chart.addSeries(
        HistogramSeries,
        {
          priceFormat: priceFormat(locale),
          priceLineVisible: false,
          lastValueVisible: false,
        },
        index,
      )
      histogram.setData(
        pane.histogram.flatMap((value, at) =>
          value == null
            ? []
            : [
                {
                  time: toTime(at),
                  value,
                  color: toCss(
                    mixRgb(
                      value >= 0 ? palette.bull : palette.bear,
                      palette.card,
                      0.45,
                    ),
                  ),
                },
              ],
        ),
      )
    }
    const [first] = pane.lines.map((line) => addLine(line, index))
    pane.levels?.forEach((level) =>
      first?.createPriceLine({
        price: level.price,
        color: toCss(palette.muted, 0.55),
        lineWidth: 1,
        lineStyle: LineStyle.Dotted,
        axisLabelVisible: false,
        title: level.label ?? '',
      }),
    )
  })

  chart.panes().forEach((pane, index) => {
    pane.setStretchFactor(index === 0 ? height : SUB_PANE_HEIGHT)
  })

  chart.subscribeCrosshairMove((param) => {
    const bar =
      param.time && param.point ? bars[toSession(param.time) - 1] : undefined
    onReadout(
      bar
        ? [
            [text.readoutOpen, bar.o],
            [text.readoutHigh, bar.h],
            [text.readoutLow, bar.l],
            [text.readoutClose, bar.c],
          ]
            .map(([label, price]) => `${label} ${formatPrice(+price, locale)}`)
            .join('  ')
        : '',
    )
  })

  chart.timeScale().fitContent()
  const resizeObserver = new ResizeObserver(() =>
    chart.timeScale().fitContent(),
  )
  resizeObserver.observe(host)

  return () => {
    resizeObserver.disconnect()
    chart.remove()
  }
}
