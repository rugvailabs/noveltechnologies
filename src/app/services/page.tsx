import type { Metadata } from 'next'
import Link from 'next/link'

import { DualCtaBand } from '@/components/sections/CtaBand'
import { PageHero } from '@/components/sections/PageHero'
import { BreadcrumbSchema } from '@/components/seo/JsonLd'
import { Badge } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { SECTION_CYCLE, Section, SectionHeading } from '@/components/ui/Section'
import { serviceCategories, servicesByCategory } from '@/content/services'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Eight services across three practices: mentor-led training and placement for individuals, and consulting, workforce, cloud, software and data services for enterprises.',
  alternates: { canonical: '/services' },
}

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Eight services, three practices, one standard"
        description="Consulting and applied AI lead, with cloud, software and data delivery behind them. The third practice trains the engineers who staff that work. The engineering standard does not change between them."
        crumbs={crumbs}
      />

      {/* Category jump list */}
      <Section spacing="tight" tone="base" texture="glow">
        <nav aria-label="Service categories">
          <ul className="grid gap-4 md:grid-cols-3">
            {serviceCategories.map((category) => (
              <li key={category.id}>
                <a
                  href={`#${category.id}`}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-base p-6 transition-[border-color,box-shadow] hover:border-accent-200 hover:shadow-[var(--shadow-card)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="inline-flex size-10 items-center justify-center rounded-lg bg-accent-50 text-accent ring-1 ring-inset ring-accent-100"
                      aria-hidden="true"
                    >
                      <Icon name={category.icon} className="size-5" />
                    </span>
                    <Badge tone={category.audience}>
                      {category.audience === 'individuals'
                        ? 'For individuals'
                        : 'For enterprises'}
                    </Badge>
                  </div>
                  <h2 className="mt-4 font-semibold text-ink group-hover:text-accent">
                    {category.label}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {category.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    {servicesByCategory(category.id).length} services
                    <Icon
                      name="chevron-down"
                      className="size-4 transition-transform group-hover:translate-y-0.5"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      {/* Full listings */}
      {/* Four-step tone cycle rather than a two-step alternation: white to
          surface is only a 6% luminance move, which stops registering after
          the second repeat. */}
      {serviceCategories.map((category, categoryIndex) => {
        const step = SECTION_CYCLE[categoryIndex % SECTION_CYCLE.length]
        return (
        <Section
          key={category.id}
          id={category.id}
          tone={step.tone}
          texture={step.texture}
          spacing="normal"
          ariaLabelledby={`${category.id}-heading`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone={category.audience}>
              {category.audience === 'individuals'
                ? 'For individuals'
                : 'For enterprises'}
            </Badge>
          </div>
          <SectionHeading
            id={`${category.id}-heading`}
            eyebrow={`Practice ${categoryIndex + 1} of 3`}
            title={category.label}
            description={category.description}
            className="mt-4"
          />

          <ul className="mt-12 space-y-5">
            {servicesByCategory(category.id).map((service) => (
              <li key={service.slug}>
                <article className="group relative grid gap-6 rounded-[var(--radius-card)] border border-line bg-base p-7 shadow-[var(--shadow-subtle)] transition-[border-color,box-shadow] hover:border-accent-200 hover:shadow-[var(--shadow-card)] lg:grid-cols-[1.4fr_1fr]">
                  <div>
                    <div className="flex items-start gap-4">
                      <span
                        className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent ring-1 ring-inset ring-accent-100 transition-colors group-hover:bg-accent group-hover:text-white"
                        aria-hidden="true"
                      >
                        <Icon name={service.icon} className="size-[1.375rem]" />
                      </span>
                      <div>
                        <h3 className="text-h3 font-semibold text-ink">
                          <Link
                            href={`/services/${service.slug}`}
                            className="after:absolute after:inset-0"
                          >
                            {service.title}
                          </Link>
                        </h3>
                        <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                          {service.summary}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {service.offerings.slice(0, 4).map((offering) => (
                        <li
                          key={offering.title}
                          className="rounded-[var(--radius-pill)] bg-surface px-3 py-1 text-xs font-medium text-muted ring-1 ring-inset ring-line"
                        >
                          {offering.title}
                        </li>
                      ))}
                      <li className="rounded-[var(--radius-pill)] px-3 py-1 text-xs font-medium text-accent">
                        +{service.offerings.length - 4} more
                      </li>
                    </ul>
                  </div>

                  <dl className="grid grid-cols-2 gap-4 self-start rounded-lg bg-surface p-5">
                    {service.facts.map((fact) => (
                      <div key={fact.label}>
                        <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-muted">
                          {fact.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium leading-snug text-ink">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </li>
            ))}
          </ul>
        </Section>
        )
      })}

      <DualCtaBand surface="gradient" />
      <BreadcrumbSchema items={crumbs} />
    </>
  )
}
