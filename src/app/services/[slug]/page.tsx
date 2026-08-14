import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CtaBand } from '@/components/sections/CtaBand'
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
        spacing="normal"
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

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {service.offerings.map((offering) => (
            <li key={offering.title} className="flex flex-col bg-base p-7">
              <span
                className="inline-flex size-11 items-center justify-center rounded-lg bg-accent-50 text-accent ring-1 ring-inset ring-accent-100"
                aria-hidden="true"
              >
                <Icon name={offering.icon} className="size-5" />
              </span>
              <h3 className="mt-5 text-[1.0625rem] font-semibold text-ink">
                {offering.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {offering.description}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Process */}
      <Section
        tone="cool"
        texture="grid"
        spacing="normal"
        ariaLabelledby="process-heading"
      >
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            id="process-heading"
            eyebrow="Process"
            title={service.processTitle}
            description="Written down so you can hold us to it."
          />

          <ol className="space-y-0">
            {service.process.map((step, index) => (
              <li
                key={step.title}
                className="relative border-l-2 border-line pb-9 pl-8 last:border-transparent last:pb-0"
              >
                <span
                  className="absolute -left-[13px] top-0 flex size-6 items-center justify-center rounded-full bg-base font-mono text-[0.6875rem] font-medium text-accent ring-2 ring-accent/30"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <h3 className="text-[1.0625rem] font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Outcomes */}
      <Section tone="wash" spacing="normal" ariaLabelledby="outcomes-heading">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            id="outcomes-heading"
            eyebrow="Outcomes"
            title={service.outcomesTitle}
          />
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {service.outcomes.map((outcome) => (
              <li key={outcome} className="flex gap-3">
                <span
                  className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent ring-1 ring-inset ring-accent-100"
                  aria-hidden="true"
                >
                  <Icon name="check" className="size-3" strokeWidth={2.5} />
                </span>
                <span className="text-[0.9375rem] leading-relaxed text-muted">
                  {outcome}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Stack / curriculum */}
      <Section tone="deep" spacing="normal" ariaLabelledby="stack-heading">
        <SectionHeading
          id="stack-heading"
          eyebrow="Detail"
          title={service.stackTitle}
          tone="dark"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {service.stack.map((group) => (
            <div
              key={group.group}
              className="rounded-[var(--radius-card)] border border-white/12 bg-white/[0.04] p-6"
            >
              <h3 className="font-semibold text-white">{group.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-[var(--radius-pill)] bg-white/10 px-2.5 py-1 font-mono text-xs text-white/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQs */}
      <Section
        tone="base"
        texture="glow"
        spacing="normal"
        ariaLabelledby="service-faq-heading"
      >
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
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
          spacing="normal"
          ariaLabelledby="related-heading"
        >
          <SectionHeading
            id="related-heading"
            eyebrow="Related"
            title="Services that usually accompany this one"
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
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
