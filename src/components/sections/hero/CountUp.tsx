'use client'

import { useEffect, useRef } from 'react'

/**
 * Counts a statistic up to its final value.
 *
 * The final value is what the server renders, so it is what crawlers read and
 * what shows if JavaScript never runs — the animation only ever replaces a
 * correct value with a temporarily smaller one, never the reverse.
 *
 * Width is reserved by a hidden copy of the final string sharing a single
 * grid cell with the animated one, so the container is always as wide as the
 * end state. Without that, counting from "0" to "3,400+" would widen the
 * element on almost every frame — layout shift on the largest contentful
 * paint, which is the worst place to have it. `tabular-nums` handles the
 * digits; this handles the digit *count*.
 *
 * The value is written straight to the DOM node rather than through state, so
 * a 1.4s count costs zero React renders.
 */

/** Splits "3,400+" into 3400 and "+", or "11 yrs" into 11 and " yrs". */
function parse(value: string): { target: number; prefix: string; suffix: string } | null {
  const match = value.match(/^(\D*)([\d,.]+)(.*)$/)
  if (!match) return null
  const [, prefix, digits, suffix] = match
  const target = Number(digits.replace(/,/g, ''))
  if (!Number.isFinite(target)) return null
  return { target, prefix, suffix }
}

/** Reinstates the grouping separators the source value used. */
function format(n: number, grouped: boolean): string {
  return grouped ? n.toLocaleString('en-US') : String(n)
}

export function CountUp({
  value,
  /** Milliseconds before counting begins — matched to the entrance delay. */
  delay = 0,
  duration = 2200,
  className,
}: {
  value: string
  delay?: number
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const parsed = parse(value)
    if (!parsed) return
    const { target, prefix, suffix } = parsed
    const grouped = value.includes(',')

    // Whole-number targets count in whole numbers; anything else would show a
    // decimal that the final value does not have.
    const decimals = Number.isInteger(target) ? 0 : 1
    const render = (n: number) => {
      node.textContent =
        prefix +
        (decimals === 0
          ? format(Math.round(n), grouped)
          : n.toFixed(decimals)) +
        suffix
    }

    // Reset immediately. The stats are still behind their entrance reveal at
    // this point, so the drop to zero is never seen.
    render(0)

    let frame = 0
    let start = 0
    const step = (now: number) => {
      if (!start) start = now
      const t = Math.min(1, (now - start) / duration)
      // easeOutSine. A sharper ease-out (quart reached 94% of the value by
      // half the duration) makes the climb finish almost immediately and then
      // crawl imperceptibly — it reads as a jump, not a count. This stays
      // close to linear through the middle so the number is visibly rising
      // for most of the run, then lands softly.
      render(target * Math.sin((t * Math.PI) / 2))
      if (t < 1) {
        frame = requestAnimationFrame(step)
      } else {
        // Land on the source string exactly, so any formatting the parser did
        // not reproduce is restored.
        node.textContent = value
      }
    }

    const timer = window.setTimeout(() => {
      frame = requestAnimationFrame(step)
    }, delay)

    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
      node.textContent = value
    }
  }, [value, delay, duration])

  return (
    <span className={className}>
      <span className="countup">
        {/* Reserves the final width. Hidden from assistive technology so the
            value is not announced twice. */}
        <span className="countup-sizer" aria-hidden="true">
          {value}
        </span>
        <span ref={ref}>{value}</span>
      </span>
    </span>
  )
}
