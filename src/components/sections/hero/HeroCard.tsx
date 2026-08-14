'use client'

import Link from 'next/link'
import { useRef } from 'react'

import { Icon } from '@/components/ui/Icon'

/**
 * One of the two "doors" in the hero.
 *
 * A client component solely so the sheen can track the cursor within the
 * card. That handler writes two custom properties directly to the node — no
 * state, no re-render. Every other interaction (lift, border, arrow, list
 * shift) is pure CSS hover, so the card still behaves correctly before
 * hydration and with JavaScript disabled.
 */
export function HeroCard({
  audience,
  title,
  description,
  points,
  href,
  cta,
  secondaryHref,
  secondaryCta,
  delay,
}: {
  audience: string
  title: string
  description: string
  points: string[]
  href: string
  cta: string
  secondaryHref: string
  secondaryCta: string
  /** Entrance offset, e.g. "1.06s". */
  delay: string
}) {
  const cardRef = useRef<HTMLDivElement>(null)

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty(
      '--mx',
      `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`,
    )
    card.style.setProperty(
      '--my',
      `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`,
    )
  }

  return (
    // Two elements on purpose. The entrance animation runs with
    // `animation-fill-mode: forwards`, and an animation's filled value
    // outranks normal declarations in the cascade — so if the reveal and the
    // hover lift shared a node, the settled `transform: none` would win and
    // the card would never lift. Reveal on the wrapper, hover on the card.
    <div
      className="hero-reveal flex"
      style={{ '--d': delay } as React.CSSProperties}
    >
    <div
      ref={cardRef}
      onMouseMove={onMove}
      className="hero-card group relative flex w-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-base p-7 shadow-[var(--shadow-subtle)] hover:border-accent-200 hover:shadow-[var(--shadow-lift)] focus-within:border-accent-200 focus-within:shadow-[var(--shadow-lift)]"
    >
      {/* Gradient top edge — the shared standard sitting above both doors */}
      <span
        className="absolute inset-x-0 top-0 h-0.5 opacity-70 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: 'linear-gradient(90deg, #0A1A3C, #0868C4, #00A0E0)',
        }}
        aria-hidden="true"
      />
      <span className="hero-card-sheen" aria-hidden="true" />

      <p className="relative text-xs font-semibold uppercase tracking-[0.14em] text-accent">
        {audience}
      </p>
      <h2 className="relative mt-3 text-h3 font-semibold text-ink">{title}</h2>
      <p className="relative mt-3 text-[0.9375rem] leading-relaxed text-muted">
        {description}
      </p>

      <ul className="hero-card-list relative mt-6 flex-1 space-y-2.5">
        {points.map((point) => (
          <li key={point} className="flex gap-2.5 text-sm text-ink-soft">
            <Icon
              name="check"
              className="mt-0.5 size-4 text-accent"
              strokeWidth={2}
            />
            {point}
          </li>
        ))}
      </ul>

      <div className="relative mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Link
          href={href}
          className="brand-gradient-cta cta-sweep relative isolate inline-flex h-11 items-center gap-2 overflow-hidden rounded-lg px-5 text-[0.9375rem] font-semibold text-white after:absolute after:inset-0 after:-z-10 after:bg-deep after:opacity-0 after:transition-opacity hover:after:opacity-25"
        >
          {cta}
          <Icon
            name="arrow-right"
            className="size-4 transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:translate-x-1"
          />
        </Link>
        <Link
          href={secondaryHref}
          className="group/link inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-accent transition-colors hover:text-accent-700"
        >
          {secondaryCta}
          <Icon
            name="arrow-up-right"
            className="size-4 transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          />
        </Link>
      </div>
    </div>
    </div>
  )
}
