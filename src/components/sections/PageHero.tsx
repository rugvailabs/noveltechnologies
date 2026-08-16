import Link from 'next/link'
import type { ReactNode } from 'react'

import { Icon } from '@/components/ui/Icon'
import { Container } from '@/components/ui/Section'
import { cn } from '@/lib/utils'

export type Crumb = { name: string; href: string }

export function Breadcrumbs({
  items,
  tone = 'light',
}: {
  items: Crumb[]
  tone?: 'light' | 'dark'
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <li key={item.href} className="flex items-center gap-2">
              {index > 0 ? (
                <Icon
                  name="chevron-right"
                  className={cn(
                    'size-3.5',
                    tone === 'dark' ? 'text-white/35' : 'text-line-strong',
                  )}
                />
              ) : null}
              {last ? (
                <span
                  aria-current="page"
                  className={tone === 'dark' ? 'text-white/80' : 'text-ink'}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    'rounded transition-colors',
                    tone === 'dark'
                      ? 'text-white/60 hover:text-white'
                      : 'text-muted hover:text-accent',
                  )}
                >
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/**
 * Standard inner-page hero. Dark navy ground with the engineering grid and a
 * soft gradient bloom — the recurring "you are on a section landing page"
 * signal across the site.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  facts,
}: {
  eyebrow?: string
  title: string
  description?: string
  crumbs?: Crumb[]
  children?: ReactNode
  facts?: { label: string; value: string }[]
}) {
  return (
    <section className="deep-ground relative isolate overflow-hidden">
      {/* Decorative ground. The blurred radial that used to sit here — the one
          inline hex pair in this file — is now part of `.deep-ground`, which
          builds the whole surface from three offset stops plus grain rather
          than a flat fill with one bloom on top. */}
      <div className="grid-field-dark absolute inset-0" aria-hidden="true" />
      <div className="edge-rule absolute inset-x-0 bottom-0 h-px" aria-hidden="true" />

      <Container className="relative py-[var(--space-section-compact)]">
        {crumbs ? (
          <div className="mb-8">
            <Breadcrumbs items={crumbs} tone="dark" />
          </div>
        ) : null}

        <div className="max-w-3xl">
          {eyebrow ? (
            <div className="flex items-center gap-3">
              <span className="brand-rule" aria-hidden="true" />
              <span className="eyebrow text-bright">{eyebrow}</span>
            </div>
          ) : null}

          <h1 className="mt-5 text-h1 font-semibold text-white">{title}</h1>

          {description ? (
            <p className="measure-lead mt-5 text-lead text-white/70">
              {description}
            </p>
          ) : null}

          {children ? <div className="mt-8">{children}</div> : null}
        </div>

        {/* The facts are data, so the values are set in the mono face with
            tabular figures — a row of "6–12 weeks", "12–18 people", "10 days"
            lines up on the digit instead of drifting. The cells sit on a
            translucent deep so they read as inset panels in the ground rather
            than as opaque tiles pasted over it. */}
        {facts?.length ? (
          <dl className="mt-[var(--space-block)] grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-deep/85 px-5 py-4">
                <dt className="eyebrow text-bright">{fact.label}</dt>
                <dd className="mt-1.5 font-mono text-[0.9375rem] font-medium tabular-nums text-white">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Container>
    </section>
  )
}
