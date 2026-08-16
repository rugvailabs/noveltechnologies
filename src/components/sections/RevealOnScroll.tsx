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
 * Delay between items in a group.
 *
 * 50ms, not 120ms. A stagger is there to say "these arrived together"; past
 * roughly 60ms per item it starts saying "these arrived separately", and an
 * eight-card grid turns into a queue. Kept in sync with `--reveal-stagger`.
 */
const STAGGER_MS = 50
/**
 * Items past this index share the final delay, so the longest tail is four
 * steps — 200ms — no matter how many items a group holds. Everything after
 * the fourth reveals together, which is what a reader perceives anyway.
 */
const STAGGER_CAP = 4
/**
 * Fire at 15% visible, with the observation box shortened by 10% at the
 * bottom so the element crosses the threshold slightly before it would
 * naturally — content is resolved by the time it is centred, rather than
 * starting to resolve then.
 */
const THRESHOLD = 0.15
const ROOT_MARGIN = '0px 0px -10% 0px'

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
      // A group can still tighten the cascade for itself, but nothing needs to
      // any more: the defaults below are already faster than the tightest
      // per-group override the page used to carry.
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

    // `will-change: opacity, transform` is set in CSS while an element is
    // hidden, which is the only time it helps. Left in place it keeps every
    // revealed element on its own compositor layer for the life of the page —
    // 40 of them on the home page. Drop the hint once the element has landed.
    const timers = new Set<number>()
    const release = (el: HTMLElement) => {
      el.style.willChange = 'auto'
    }
    const releaseAfterTransition = (el: HTMLElement) => {
      const onEnd = (event: TransitionEvent) => {
        // Transform is now the longer of the two (400ms against 340ms), so it
        // is the one that lands last.
        if (event.target !== el || event.propertyName !== 'transform') return
        el.removeEventListener('transitionend', onEnd)
        release(el)
      }
      el.addEventListener('transitionend', onEnd)
      // transitionend never fires in a throttled or backgrounded tab. Clear
      // the hint anyway once the transition could not still be running:
      // 400ms transform + 200ms of capped stagger, doubled for headroom.
      const timer = window.setTimeout(() => {
        el.removeEventListener('transitionend', onEnd)
        release(el)
        timers.delete(timer)
      }, 1200)
      timers.add(timer)
    }

    const reveal = (el: HTMLElement, animated: boolean) => {
      el.classList.add('is-revealed')
      // Reveal once and stay revealed — no re-hiding on scroll up.
      observer.unobserve(el)
      if (animated) releaseAfterTransition(el)
      else release(el)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          reveal(entry.target as HTMLElement, true)
        }
      },
      { threshold: THRESHOLD, rootMargin: ROOT_MARGIN },
    )

    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]')
    targets.forEach((el) => observer.observe(el))

    // Safety net 1 — geometry, immediate.
    // Anything already scrolled past on load (deep link, hash navigation,
    // restored scroll position) may never produce an intersection event.
    requestAnimationFrame(() => {
      targets.forEach((el) => {
        // Already above the viewport, so the transition is never seen — no
        // reason to hold a compositor layer for it.
        if (el.getBoundingClientRect().bottom < 0) reveal(el, false)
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
        if (rect.top < window.innerHeight && rect.bottom > 0) reveal(el, true)
      })
    }, 1200)

    return () => {
      window.clearTimeout(fallback)
      timers.forEach((timer) => window.clearTimeout(timer))
      observer.disconnect()
    }
  }, [])

  return null
}
