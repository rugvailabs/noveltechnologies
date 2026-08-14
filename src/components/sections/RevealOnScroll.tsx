'use client'

import { useEffect } from 'react'

/**
 * Drives the scroll-reveal system for a page.
 *
 * Mounted once. It scans for `[data-reveal]` elements, assigns stagger delays
 * within each `[data-reveal-group]`, and reveals each element the first time
 * it crosses the threshold.
 *
 * Deliberately attribute-driven rather than a wrapper component: sections stay
 * server-rendered and only need a `data-reveal` attribute, so this is the only
 * JavaScript the pattern costs — no client boundary per animated element, no
 * per-element React state, no re-renders.
 *
 * The hidden state itself lives in CSS behind `html.js-reveal`, which the
 * inline script in layout.tsx sets before first paint. See globals.css for why
 * that ordering is load-bearing.
 */

/**
 * Delay between items in a group. Wide enough that a grid reads as a cascade
 * rather than a group of items that happen to be slightly out of sync.
 */
const STAGGER_MS = 120
/**
 * Items past this index share the final delay, holding the longest tail to
 * 600ms. The industries grid has eight tiles; uncapped, the last one would
 * start nearly a second after the first and stop feeling related to it.
 */
const STAGGER_CAP = 5
/** Fires once ~18% of the element is in view, not when fully visible. */
const THRESHOLD = 0.18

export function RevealOnScroll() {
  useEffect(() => {
    // If the arming class is absent, the user asked for reduced motion (or JS
    // arrived too late). Content is already visible — nothing to do.
    if (!document.documentElement.classList.contains('js-reveal')) return
    if (typeof IntersectionObserver === 'undefined') return

    // Stagger is assigned per group so each grid cascades on its own. A single
    // page-wide sequence would make the third service category inherit a delay
    // from the first.
    document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
      // A group can tighten the cascade for itself. The homepage services grid
      // is eight cards in one group: at the default 120ms it would still be
      // starting cards when the first has finished, so it runs at 70ms with no
      // cap. Everything else keeps the defaults.
      const step = Number(group.dataset.revealStagger) || STAGGER_MS
      const cap = Number(group.dataset.revealCap) || STAGGER_CAP

      group
        .querySelectorAll<HTMLElement>('[data-reveal]')
        .forEach((el, index) => {
          el.style.setProperty(
            '--reveal-delay',
            `${Math.min(index, cap) * step}ms`,
          )
        })
    })

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-revealed')
          // Reveal once and stay revealed — no re-hiding on scroll up.
          observer.unobserve(entry.target)
        }
      },
      { threshold: THRESHOLD },
    )

    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]')
    targets.forEach((el) => observer.observe(el))

    // Safety net 1 — geometry, immediate.
    // Anything already scrolled past on load (deep link, hash navigation,
    // restored scroll position) may never produce an intersection event.
    requestAnimationFrame(() => {
      targets.forEach((el) => {
        if (el.getBoundingClientRect().bottom < 0) {
          el.classList.add('is-revealed')
          observer.unobserve(el)
        }
      })
    })

    // Safety net 2 — liveness check.
    // If the observer has produced nothing at all by this point but content
    // is sitting in the viewport, delivery is broken (a throttled or
    // background rendering context can do this). The failure mode is an
    // invisible page, so fall back to a plain geometry test rather than
    // trusting the observer. Runs once; normal pages never reach the branch
    // because the first reveal has already happened.
    const fallback = window.setTimeout(() => {
      if (document.querySelector('[data-reveal].is-revealed')) return
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('is-revealed')
          observer.unobserve(el)
        }
      })
    }, 1200)

    return () => {
      window.clearTimeout(fallback)
      observer.disconnect()
    }
  }, [])

  return null
}
