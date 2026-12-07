import { useEffect, useRef } from 'react'

/**
 * Keeps the pressed item of a sideways-scrolling group centred in view, so a
 * default chosen off-screen on a phone is still visible. Moves only the group,
 * never the page.
 */
export const useSelectedInView = (value: string) => {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const hasMountedRef = useRef(false)

  useEffect(() => {
    const scroller = scrollerRef.current
    const selected = scroller?.querySelector<HTMLElement>(
      '[aria-pressed="true"]',
    )
    if (!scroller || !selected) return
    const offset =
      selected.getBoundingClientRect().left -
      scroller.getBoundingClientRect().left
    const left =
      scroller.scrollLeft +
      offset -
      (scroller.clientWidth - selected.offsetWidth) / 2
    scroller.scrollTo({
      left: Math.max(0, left),
      behavior: hasMountedRef.current ? 'smooth' : 'instant',
    })
    hasMountedRef.current = true
  }, [value])

  return scrollerRef
}
