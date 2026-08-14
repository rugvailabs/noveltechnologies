import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'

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
}) {
  return (
    <section className="relative isolate overflow-hidden bg-deep">
      <div className="grid-field-dark absolute inset-0" aria-hidden="true" />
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
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-bright">
                  {eyebrow}
                </span>
              </div>
            ) : null}
            <h2 className="mt-4 text-h2 font-semibold text-white">{title}</h2>
            <p className="mt-4 text-lead text-white/70">{description}</p>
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
export function DualCtaBand({ reveal = false }: { reveal?: boolean }) {
  return (
    <section className="relative isolate overflow-hidden bg-deep">
      <div className="grid-field-dark absolute inset-0" aria-hidden="true" />
      <Container className="relative py-16 sm:py-24">
        <div
          className="mx-auto max-w-2xl text-center"
          data-reveal={reveal ? 'up' : undefined}
        >
          <h2 className="text-h2 font-semibold text-white">
            Two ways in. Same standard either way.
          </h2>
          <p className="mt-4 text-lead text-white/70">
            Whichever side you are on, the first conversation is the same
            shape: what you are trying to do, and whether we are the right
            people to help.
          </p>
        </div>

        <div
          className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2"
          data-reveal-group={reveal ? '' : undefined}
        >
          <div
            className="rounded-[var(--radius-card)] border border-white/12 bg-white/[0.04] p-7"
            data-reveal={reveal ? 'up' : undefined}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-bright">
              For individuals
            </p>
            <h3 className="mt-3 text-h3 font-semibold text-white">
              Build a career in technology
            </h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/65">
              Mentor-led training in the skills employers are hiring for, then
              placement support that continues until you sign an offer.
            </p>
            <ButtonLink
              href="/services/it-training-placement"
              variant="inverse"
              className="mt-6"
              icon="arrow-right"
            >
              Explore training
            </ButtonLink>
          </div>

          <div
            className="rounded-[var(--radius-card)] border border-white/12 bg-white/[0.04] p-7"
            data-reveal={reveal ? 'up' : undefined}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-bright">
              For enterprises
            </p>
            <h3 className="mt-3 text-h3 font-semibold text-white">
              Modernise what your business runs on
            </h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/65">
              Consulting, cloud, software and data engagements led by
              practitioners who still build the systems they advise on.
            </p>
            <ButtonLink
              href="/contact"
              variant="inverse"
              className="mt-6"
              icon="arrow-right"
            >
              Start a conversation
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
