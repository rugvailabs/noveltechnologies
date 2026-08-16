import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CtaBand } from '@/components/sections/CtaBand'
import { DetailBand } from '@/components/sections/DetailBand'
import { PageHero } from '@/components/sections/PageHero'
import {
  BreadcrumbSchema,
  FaqSchema,
  ServiceSchema,
} from '@/components/seo/JsonLd'
import { Accordion } from '@/components/ui/Accordion'
import { ButtonLink } from '@/components/ui/Button'
import { Badge, LinkCard } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { Section, SectionHeading } from '@/components/ui/Section'
import { getCategory, getService, services } from '@/content/services'
import { socialImage } from '@/lib/site'
import { cn } from '@/lib/utils'

type Params = { params: Promise<{ slug: string }> }

/** All eight detail pages are prerendered at build time. */
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}

  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Novel Technologies`,
      description: service.summary,
      url: `/services/${service.slug}`,
      type: 'website',
      // Next replaces the parent openGraph object wholesale, so the default
      // image has to be restated here or this page ships without one.
      images: [socialImage],
    },
  }
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const category = getCategory(service.categoryId)
  const related = service.related
    .map((s) => getService(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: service.title, href: `/services/${service.slug}` },
  ]

  const isTraining = service.audience === 'individuals'

  /*
   * Eight service pages share one eight-section template. The structure and
   * the copy are identical by design — the pages are meant to be comparable —
   * but rendering them identically means that by the third page a reader is
   * looking at the same shapes in the same order for the fourth time.
   *
   * So three of the repeated blocks — what's included, the process, and the
   * outcomes — each have two visual treatments, and adjacent pages alternate
   * between them. Nothing is added, removed or reworded; only the arrangement
   * changes.
   *
   * Keyed on the service's position in the catalogue rather than on the slug,
   * because that order is the one the nav and the home grid present, which
   * makes "adjacent" mean what a visitor experiences as adjacent.
   */
  const alternate =
    services.findIndex((item) => item.slug === service.slug) % 2 === 1

  return (
    <>
      <PageHero
        eyebrow={category?.label}
        title={service.title}
        description={service.intro}
        crumbs={crumbs}
        facts={service.facts}
      >
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink
            href="/contact"
            variant="inverse"
            size="lg"
            icon="arrow-right"
          >
            {isTraining ? 'Book an admissions call' : 'Start a conversation'}
          </ButtonLink>
          <Badge tone="dark">
            {isTraining ? 'For individuals' : 'For enterprises'}
          </Badge>
        </div>
      </PageHero>

      {/* What's included */}
      <Section
        tone="base"
        texture="glow"
        spacing="default"
        ariaLabelledby="offerings-heading"
      >
        <SectionHeading
          id="offerings-heading"
          eyebrow="What's included"
          title={
            isTraining
              ? 'What the programme covers'
              : 'What this engagement covers'
          }
        />

        {/* Treatment A — one hairline field, the mark stacked above the title.
            Treatment B — discrete bordered cards, the mark inline beside the
            title so each entry reads as a single line item. Both are on the
            flat rung: this is static content and nothing here lifts. */}
        {/* As with the stack band, treatment A draws its hairlines as inset
            outlines on the cells rather than as a gap over a coloured
            container: the offering count varies per service, so a gap leaves
            a stray coloured block wherever the last row is short. */}
        <ul
          className={cn(
            'mt-[var(--space-block)] grid md:grid-cols-2 lg:grid-cols-3',
            alternate
              ? 'gap-[var(--space-grid-gap)]'
              : 'overflow-hidden rounded-[var(--radius-card)] border border-line',
          )}
        >
          {service.offerings.map((offering) => (
            <li
              key={offering.title}
              className={cn(
                'flex flex-col bg-base p-[var(--space-card-feature)]',
                alternate
                  ? 'elev-flat rounded-[var(--radius-card)]'
                  : 'outline outline-1 -outline-offset-1 outline-line',
              )}
            >
              <div
                className={cn(
                  alternate && 'flex items-center gap-3.5',
                )}
              >
                <span
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-[0.625rem] bg-accent-100 text-accent-800 ring-1 ring-inset ring-accent-200"
                  aria-hidden="true"
                >
                  <Icon
                    name={offering.icon}
                    className="size-[1.375rem]"
                    strokeWidth={1.75}
                  />
                </span>
                <h3
                  className={cn(
                    'text-[1.0625rem] font-semibold leading-[1.3] text-ink',
                    alternate ? 'min-w-0' : 'mt-5',
                  )}
                >
                  {offering.title}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-[1.5] text-muted">
                {offering.description}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Process */}
      <Section
        tone="surface"
        texture="grid"
        spacing="compact"
        ariaLabelledby="process-heading"
      >
        <div className="grid gap-[var(--space-grid-gap-wide)] lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            id="process-heading"
            eyebrow="Process"
            title={service.processTitle}
            description="Written down so you can hold us to it."
          />

          {/* Treatment A — a connected timeline: the rule between the markers
              is the point, so the steps read as one sequence.
              Treatment B — a hairline stack led by large mono numerals, where
              each step reads as its own entry and the count is what carries
              the sequence. */}
          {alternate ? (
            <ol className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line">
              {service.process.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[auto_1fr] items-start gap-[var(--space-grid-gap)] bg-base p-[var(--space-card)]"
                >
                  <span
                    className="font-mono text-[1.75rem] font-semibold leading-none tabular-nums tracking-tight text-accent-200"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[1.0625rem] font-semibold leading-[1.3] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-[1.6] text-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <ol className="space-y-0">
              {service.process.map((step, index) => (
                <li
                  key={step.title}
                  className="relative border-l-2 border-line pb-9 pl-8 last:border-transparent last:pb-0"
                >
                  <span
                    className="absolute -left-[13px] top-0 flex size-6 items-center justify-center rounded-full bg-base font-mono text-[0.6875rem] font-medium tabular-nums text-accent ring-2 ring-accent/30"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <h3 className="text-[1.0625rem] font-semibold leading-[1.3] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-[1.6] text-muted">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </Section>

      {/* Outcomes */}
      <Section tone="base" spacing="default" ariaLabelledby="outcomes-heading">
        <div className="grid gap-[var(--space-grid-gap-wide)] lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            id="outcomes-heading"
            eyebrow="Outcomes"
            title={service.outcomesTitle}
          />
          {/* Treatment A — two columns of ticked items, scanned as a set.
              Treatment B — a single ruled column, read as a list. The single
              column also gives the longer outcome strings a sane measure
              instead of wrapping them three times inside a half-width cell. */}
          <ul
            className={cn(
              'grid',
              alternate
                ? 'gap-0 border-l-2 border-line'
                : 'gap-x-8 gap-y-4 sm:grid-cols-2',
            )}
          >
            {service.outcomes.map((outcome) => (
              <li
                key={outcome}
                className={cn(
                  'flex gap-3',
                  alternate && 'py-3 pl-6 first:pt-0 last:pb-0',
                )}
              >
                <span
                  className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-800 ring-1 ring-inset ring-accent-200"
                  aria-hidden="true"
                >
                  <Icon name="check" className="size-3" strokeWidth={2.5} />
                </span>
                <span className="text-[0.9375rem] leading-[1.6] text-muted">
                  {outcome}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ------------------------------------------------------------------ */}
      {/* Detail — the page's statement moment                               */}
      {/* ------------------------------------------------------------------ */}
      {/*
        The one band on this page that is not a contained column at one of the
        two ordinary rhythms: spacious spacing, a centred heading at display
        scale, a lit dark ground and hairline rules top and bottom. Same
        content in the same position — what it gains is a spine, so the page
        has a middle instead of eight equal beats.

        The grid inside it derives its own column count from how many groups it
        is given. That has to happen in the component: a template cannot pick a
        column count that divides into 4, 5 AND 6 groups, and a constant one
        left seven of the eight pages with a half-empty final row. No page
        passes layout information here.
      */}
      <DetailBand
        id="stack-heading"
        title={service.stackTitle}
        groups={service.stack}
      />

      {/* FAQs */}
      <Section
        tone="base"
        texture="glow"
        spacing="compact"
        ariaLabelledby="service-faq-heading"
      >
        <div className="grid gap-[var(--space-grid-gap-wide)] lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            id="service-faq-heading"
            eyebrow="Questions"
            title="What people ask about this service"
            description="Including the ones with answers you might not want."
          />
          <div>
            <Accordion items={service.faqs} name={`faq-${service.slug}`} />
            <p className="mt-6 text-sm text-muted">
              Still unresolved?{' '}
              <Link
                href="/contact"
                className="font-semibold text-accent underline-offset-4 hover:underline"
              >
                Ask us directly
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      {/* Related */}
      {related.length ? (
        <Section
          tone="surface"
          texture="grid"
          spacing="default"
          ariaLabelledby="related-heading"
        >
          <SectionHeading
            id="related-heading"
            eyebrow="Related"
            title="Services that usually accompany this one"
          />
          <ul className="mt-[var(--space-block)] grid gap-[var(--space-grid-gap)] md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug} className="flex">
                <LinkCard
                  className="w-full"
                  href={`/services/${item.slug}`}
                  icon={item.icon}
                  eyebrow={
                    item.audience === 'individuals'
                      ? 'For individuals'
                      : 'For enterprises'
                  }
                  title={item.title}
                  description={item.summary}
                  cta="Service detail"
                />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <CtaBand
        surface="gradient"
        eyebrow={isTraining ? 'Next step' : 'Next step'}
        title={service.ctaTitle}
        description={service.ctaDescription}
        primary={{ label: 'Contact us', href: '/contact' }}
        secondary={{ label: 'All services', href: '/services' }}
      />

      <ServiceSchema
        name={service.title}
        description={service.summary}
        slug={service.slug}
      />
      <FaqSchema items={service.faqs} />
      <BreadcrumbSchema items={crumbs} />
    </>
  )
}
