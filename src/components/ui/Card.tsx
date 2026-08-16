import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { Icon, type IconName } from './Icon'

/**
 * Neutral surface card.
 *
 * Static content, so it sits on the flat rung of the elevation ladder: a
 * border and no shadow. It used to carry `--shadow-subtle`, which put it at
 * the same elevation as the interactive cards and made the difference between
 * "this responds to you" and "this does not" invisible.
 */
export function Card({
  className,
  children,
  as: Tag = 'div',
  feature = false,
}: {
  className?: string
  children: ReactNode
  as?: 'div' | 'article' | 'li'
  /** Feature padding (28px) for cards carrying a heading, body and action. */
  feature?: boolean
}) {
  return (
    <Tag
      className={cn(
        'elev-flat rounded-[var(--radius-card)] bg-base',
        feature
          ? 'p-[var(--space-card-feature)]'
          : 'p-[var(--space-card)]',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

/**
 * Card that links to a detail page. The whole card is clickable via a
 * stretched overlay on the title link, so the accessible name stays the
 * heading text rather than the entire card contents.
 */
export function LinkCard({
  href,
  icon,
  eyebrow,
  title,
  description,
  meta,
  cta = 'Learn more',
  className,
  dense = false,
}: {
  href: string
  icon?: IconName
  eyebrow?: string
  title: string
  description: string
  meta?: ReactNode
  cta?: string
  className?: string
  /**
   * Tightened type and spacing for four-across grids, where the default h3
   * and 15px body are too heavy at ~285px wide.
   */
  dense?: boolean
}) {
  return (
    <article
      className={cn(
        // One hover treatment for every LinkCard grid on the site. The `glass`
        // opt-in that gave the home page services grid its own frosted lift is
        // gone — see the note where `.card-glass` used to live.
        'elev-resting group relative flex flex-col rounded-[var(--radius-card)] bg-base',
        dense
          ? 'p-[var(--space-card)]'
          : 'p-[var(--space-card-feature)]',
        className,
      )}
    >
      {icon ? (
        <span
          className={cn(
            // accent-100 fill against an accent-200 rim, not accent-50 against
            // accent-100: the old chip was a 2% tint on white carrying a 1.5px
            // stroke, which at 20px reads as a smudge rather than a mark.
            'mb-5 inline-flex items-center justify-center rounded-[0.625rem] bg-accent-100 text-accent-800 ring-1 ring-inset ring-accent-200',
            'transition-colors duration-[var(--duration-hover)] ease-[var(--ease-out-quint)] group-hover:bg-accent group-hover:text-white group-hover:ring-accent',
            // Chip and glyph scale with the card's type scale rather than
            // being fixed — a 44px chip above a 17px heading is out of ratio.
            dense ? 'size-9' : 'size-11',
          )}
          aria-hidden="true"
        >
          <Icon
            name={icon}
            className={dense ? 'size-[1.125rem]' : 'size-[1.375rem]'}
            strokeWidth={1.75}
          />
        </span>
      ) : null}

      {eyebrow ? <p className="eyebrow mb-2 text-muted">{eyebrow}</p> : null}

      <h3
        className={cn(
          'font-semibold text-ink',
          dense
            ? 'text-[1.0625rem] leading-[1.3] tracking-[-0.011em]'
            : 'text-h3',
        )}
      >
        <Link href={href} className="after:absolute after:inset-0">
          {title}
        </Link>
      </h3>

      {/* leading-[1.5] — the dense-card line-height from the type scale.
          `leading-relaxed` is 1.625, which on a ~285px column opens the
          paragraph up until it stops reading as one block. */}
      <p
        className={cn(
          'flex-1 leading-[1.5] text-muted',
          dense ? 'mt-2.5 text-sm' : 'mt-3 text-[0.9375rem]',
        )}
      >
        {description}
      </p>

      {meta ? <div className="mt-5">{meta}</div> : null}

      <span
        className={cn(
          'inline-flex items-center gap-1.5 font-semibold text-accent',
          dense ? 'mt-5 text-[0.8125rem]' : 'mt-6 text-sm',
        )}
      >
        {cta}
        <Icon
          name="arrow-right"
          className="size-4 transition-transform duration-[var(--duration-hover)] ease-[var(--ease-out-quint)] group-hover:translate-x-1"
        />
      </span>
    </article>
  )
}

/** Small statistic block used in proof-point rows. */
export function StatCard({
  value,
  label,
  tone = 'light',
}: {
  value: string
  label: string
  tone?: 'light' | 'dark'
}) {
  const dark = tone === 'dark'
  return (
    <div
      className={cn(
        'border-l-2 pl-5',
        dark ? 'border-bright/60' : 'border-accent/30',
      )}
    >
      {/* Mono and tabular. These are data, and a column of them should align
          on the digit — Inter's proportional figures put a row of "3,400+"
          and "12–18" on different optical left edges. */}
      <div
        className={cn(
          'font-mono text-[2rem] font-semibold leading-none tracking-tight tabular-nums sm:text-[2.5rem]',
          dark ? 'text-white' : 'text-ink',
        )}
      >
        {value}
      </div>
      <div
        className={cn(
          'mt-2.5 text-sm leading-[1.5]',
          dark ? 'text-white/65' : 'text-muted',
        )}
      >
        {label}
      </div>
    </div>
  )
}

/** Inline label. `audience` variants are the dual-mission colour coding. */
export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode
  tone?: 'neutral' | 'accent' | 'individuals' | 'enterprises' | 'dark'
  className?: string
}) {
  const tones = {
    neutral: 'bg-surface text-muted ring-line',
    accent: 'bg-accent-50 text-accent-700 ring-accent-100',
    individuals: 'bg-accent-50 text-accent-700 ring-accent-100',
    enterprises: 'bg-deep/[0.06] text-deep ring-deep/10',
    dark: 'bg-white/10 text-white ring-white/20',
  } as const

  return (
    <span
      className={cn(
        // Fixed height, matching --size-chip, so a row of badges sits on one
        // baseline whether or not the labels have descenders. Sans rather than
        // mono, and no tabular figures: a badge is a category label, which is
        // deliberately a different device from the mono `.chip` tag clusters.
        'inline-flex h-[var(--size-chip)] items-center rounded-[var(--radius-pill)] px-2.5 text-xs font-semibold ring-1 ring-inset',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
