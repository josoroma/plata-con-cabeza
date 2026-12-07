import { FALLBACK_PALETTE_KEY } from '@/lib/charts/constants'
import type { Palette, Rgb } from '@/lib/charts/types'

/**
 * Resolves the theme's CSS custom properties (oklch, color-mix, …) into plain
 * rgb strings, which is what a canvas-based chart needs.
 */

let probe: HTMLSpanElement | null = null
let canvasContext: CanvasRenderingContext2D | null = null

const resolveToken = (token: string): Rgb => {
  if (!probe) {
    probe = document.createElement('span')
    probe.style.display = 'none'
    document.body.appendChild(probe)
  }
  if (!canvasContext) {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    canvasContext = canvas.getContext('2d', { willReadFrequently: true })
  }
  probe.style.color = `var(${token})`
  const computed = getComputedStyle(probe).color
  if (!canvasContext) return [128, 128, 128]
  canvasContext.clearRect(0, 0, 1, 1)
  canvasContext.fillStyle = '#808080'
  canvasContext.fillStyle = computed
  canvasContext.fillRect(0, 0, 1, 1)
  const [r, g, b] = canvasContext.getImageData(0, 0, 1, 1).data
  return [r, g, b]
}

export const toCss = (color: Rgb, alpha = 1) =>
  alpha >= 1
    ? `rgb(${color[0]}, ${color[1]}, ${color[2]})`
    : `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`

/** Opaque blend of `a` towards `b` (t = 0 keeps a, t = 1 gives b). */
export const mixRgb = (a: Rgb, b: Rgb, t: number): Rgb => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
]

export const readPalette = (): Palette => ({
  card: resolveToken('--card'),
  fg: resolveToken('--foreground'),
  muted: resolveToken('--muted-foreground'),
  upFill: resolveToken('--candle-up-fill'),
  upLine: resolveToken('--candle-up-line'),
  downFill: resolveToken('--candle-down-fill'),
  downLine: resolveToken('--candle-down-line'),
  bull: resolveToken('--bull'),
  bear: resolveToken('--bear'),
  signal: resolveToken('--signal'),
  alt: resolveToken('--signal-alt'),
})

const listeners = new Set<() => void>()
let observer: MutationObserver | null = null

/** Fires after the theme class on <html> has actually changed. */
export const subscribePalette = (onChange: () => void) => {
  listeners.add(onChange)
  if (!observer) {
    observer = new MutationObserver(() =>
      listeners.forEach((notify) => notify()),
    )
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
  }
  return () => {
    listeners.delete(onChange)
    if (!listeners.size) {
      observer?.disconnect()
      observer = null
    }
  }
}

export const readPaletteKey = () =>
  document.documentElement.classList.contains('dark') ? 'dark' : 'light'

/** There is no DOM on the server; assume the default theme. */
export const readServerPaletteKey = () => FALLBACK_PALETTE_KEY
