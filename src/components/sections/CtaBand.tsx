import Link from 'next/link'

import { ButtonLink } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Container } from '@/components/ui/Section'
import { cn } from '@/lib/utils'

/**
 * Closing call to action. The dual variant is the site's recurring statement
 * of the two-audience proposition — it appears wherever a visitor might be
 * from either side.
 */
export function CtaBand({
  eyebrow,
  title,
  description,
  primary,
  secondary,
  reveal = false,
  surface = 'deep',
}: {
  eyebrow?: string
  title: string
  description: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
  /**
   * Opt into scroll reveal. Off by default so the inner pages, which render
   * this band without the reveal system on the page, are unaffected.
   */
  reveal?: boolean
  /**
   * `gradient` runs the band along the brand ramp instead of flat deep. The
   * ramp terminates at `accent`, never at `bright`: white is 5.5:1 on accent
   * but only 2.9:1 on bright, so a full-brand gradient cannot carry a label.
   * Default stays `deep` so every other page is untouched.
   */
  surface?: 'deep' | 'gradient'
}) {
  const gradient = surface === 'gradient'
  return (
    <section
      className={cn(
        'relative isolate overflow-hidden',
        gradient ? 'brand-gradient-cta' : 'bg-deep',
      )}
    >
      <div
        className={cn('grid-field-dark absolute inset-0', gradient && 'opacity-40')}
        aria-hidden="true"
      />
      <div
        className="absolute -left-32 top-1/2 size-[34rem] -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #0868C4 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <Container className="relative py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl" data-reveal={reveal ? 'up' : undefined}>
            {eyebrow ? (
              <div className="flex items-center gap-3">
                <span className="brand-rule" aria-hidden="true" />
                {/* `bright` is 1.88:1 against the accent end of the ramp —
                    two blues on each other. It only works on flat deep. */}
                <span
                  className={cn(
                    'text-xs font-semibold uppercase tracking-[0.14em]',
                    gradient ? 'text-white' : 'text-bright',
                  )}
                >
                  {eyebrow}
                </span>
              </div>
            ) : null}
            <h2 className="mt-4 text-h2 font-semibold text-white">{title}</h2>
            {/* On the gradient the description sits over `accent` at its
                lightest point, where 70% white is 3.5:1. 90% clears AA. */}
            <p
              className={cn(
                'mt-4 text-lead',
                gradient ? 'text-white/90' : 'text-white/70',
              )}
            >
              {description}
            </p>
          </div>

          <div
            className="flex shrink-0 flex-col gap-3 sm:flex-row"
            data-reveal={reveal ? 'up' : undefined}
          >
            <ButtonLink href={primary.href} variant="inverse" size="lg" icon="arrow-right">
              {primary.label}
            </ButtonLink>
            {secondary ? (
              <ButtonLink
                href={secondary.href}
                size="lg"
                className="border border-white/25 bg-transparent text-white hover:bg-white/10"
                variant="ghost"
              >
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  )
}

/** Two-door closing CTA used on the home page and services overview. */
export function DualCtaBand({
  reveal = false,
  surface = 'deep',
  aboutLink = false,
}: {
  reveal?: boolean
  /** See CtaBand — the ramp stops at `accent` so labels stay above 4.5:1. */
  surface?: 'deep' | 'gradient'
  /**
   * Adds a quiet link to /about beneath the two cards. Off by default: this
   * exists because the home page's second CTA band was removed as a
   * duplicate, and that band held the only route to /about from the bottom of
   * the page. The services page has its own paths there and does not need it.
   */
  aboutLink?: boolean
}) {
  const gradient = surface === 'gradient'
  return (
    <section
      className={cn(
        'relative isolate overflow-hidden',
        gradient ? 'brand-gradient-cta' : 'bg-deep',
      )}
    >
      <div
        className={cn('grid-field-dark absolute inset-0', gradient && 'opacity-40')}
        aria-hidden="true"
      />
      <Container className="relative py-16 sm:py-24">
        <div
          className="mx-auto max-w-2xl text-center"
          data-reveal={reveal ? 'up' : undefined}
        >
          <h2 className="text-h2 font-semibold text-white">
            Start with what you need built
          </h2>
          <p
            className={cn(
              'mt-4 text-lead',
              gradient ? 'text-white/90' : 'text-white/70',
            )}
          >
            Most conversations start with a system that needs modernising. Some
            start with a career. Both begin the same way — with what you are
            trying to do.
          </p>
        </div>

        {/* Enterprise first, and it keeps the solid button. The training card
            is deliberately the secondary action: same information, lower
            visual priority. */}
        <div
          className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2"
          data-reveal-group={reveal ? '' : undefined}
        >
          <div
            className="rounded-[var(--radius-card)] border border-white/12 bg-white/[0.04] p-7"
            data-reveal={reveal ? 'up' : undefined}
          >
            <p
              className={cn(
                'text-xs font-semibold uppercase tracking-[0.14em]',
                gradient ? 'text-white' : 'text-bright',
              )}
            >
              For enterprises
            </p>
            <h3 className="mt-3 text-h3 font-semibold text-white">
              Modernise what your business runs on
            </h3>
            <p
              className={cn(
                'mt-3 text-[0.9375rem] leading-relaxed',
                gradient ? 'text-white/90' : 'text-white/65',
              )}
            >
              Consulting and applied AI, with cloud, software and data delivery
              led by practitioners who still build the systems they advise on.
            </p>
            <ButtonLink
              href="/contact"
              variant="inverse"
              className="mt-6"
              icon="arrow-right"
            >
              Talk to our team
            </ButtonLink>
          </div>

          <div
            className="rounded-[var(--radius-card)] border border-white/12 bg-white/[0.04] p-7"
            data-reveal={reveal ? 'up' : undefined}
          >
            <p
              className={cn(
                'text-xs font-semibold uppercase tracking-[0.14em]',
                gradient ? 'text-white' : 'text-bright',
              )}
            >
              For individuals
            </p>
            <h3 className="mt-3 text-h3 font-semibold text-white">
              Build a career in technology
            </h3>
            <p
              className={cn(
                'mt-3 text-[0.9375rem] leading-relaxed',
                gradient ? 'text-white/90' : 'text-white/65',
              )}
            >
              Mentor-led training in the skills employers are hiring for, then
              placement support that continues until you sign an offer.
            </p>
            <ButtonLink
              href="/services/it-training-placement"
              variant="ghost"
              className="mt-6 border border-white/40 bg-transparent text-white hover:bg-white/10"
              icon="arrow-right"
            >
              Explore training
            </ButtonLink>
          </div>
        </div>

        {aboutLink ? (
          <p
            className="mt-10 text-center"
            data-reveal={reveal ? 'up' : undefined}
          >
            <Link
              href="/about"
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md text-sm font-semibold transition-colors',
                gradient
                  ? 'text-white hover:text-white/80'
                  : 'text-bright hover:text-white',
              )}
            >
              About Novel Technologies
              <Icon name="arrow-right" className="size-4" />
            </Link>
          </p>
        ) : null}
      </Container>
    </section>
  )
}
