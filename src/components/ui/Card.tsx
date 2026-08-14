import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { Icon, type IconName } from './Icon'

/** Neutral surface card. */
export function Card({
  className,
  children,
  as: Tag = 'div',
}: {
  className?: string
  children: ReactNode
  as?: 'div' | 'article' | 'li'
}) {
  return (
    <Tag
      className={cn(
        'rounded-[var(--radius-card)] border border-line bg-base p-6 shadow-[var(--shadow-subtle)]',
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
  rail,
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
  /**
   * Audience stripe along the top edge. Used on the homepage services grid,
   * where the per-category headings that used to carry the dual-mission
   * badges have been removed — this is what replaces that signal.
   */
  rail?: 'individuals' | 'enterprises'
}) {
  return (
    <article
      className={cn(
        'group relative flex flex-col rounded-[var(--radius-card)] border border-line bg-base p-6 shadow-[var(--shadow-subtle)]',
        'transition-[border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-quint)]',
        'hover:-translate-y-0.5 hover:border-accent-200 hover:shadow-[var(--shadow-card)]',
        'focus-within:border-accent-200 focus-within:shadow-[var(--shadow-card)]',
        rail && 'overflow-hidden',
        className,
      )}
    >
      {rail ? (
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-x-0 top-0 h-[3px]',
            rail === 'individuals'
              ? 'bg-gradient-to-r from-accent to-bright'
              : // No token for this lift — deep-soft is too close to deep to
                // read as a gradient at 3px.
                'bg-gradient-to-r from-deep to-[#2f4d86]',
          )}
        />
      ) : null}

      {icon ? (
        <span
          className={cn(
            'mb-5 inline-flex items-center justify-center rounded-lg bg-accent-50 text-accent ring-1 ring-inset ring-accent-100 transition-colors duration-300 group-hover:bg-accent group-hover:text-white',
            dense ? 'size-10' : 'size-11',
          )}
          aria-hidden="true"
        >
          <Icon name={icon} className={dense ? 'size-5' : 'size-[1.375rem]'} />
        </span>
      ) : null}

      {eyebrow ? (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          {eyebrow}
        </p>
      ) : null}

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

      <p
        className={cn(
          'flex-1 leading-relaxed text-muted',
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
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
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
      <div
        className={cn(
          'text-[2rem] font-semibold leading-none tracking-tight sm:text-[2.5rem]',
          dark ? 'text-white' : 'text-ink',
        )}
      >
        {value}
      </div>
      <div
        className={cn(
          'mt-2.5 text-sm leading-snug',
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
        'inline-flex items-center rounded-[var(--radius-pill)] px-2.5 py-1 text-xs font-semibold ring-1 ring-inset',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
