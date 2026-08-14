import type { Metadata } from 'next'
import Link from 'next/link'

import { CtaBand } from '@/components/sections/CtaBand'
import { PageHero } from '@/components/sections/PageHero'
import { BreadcrumbSchema } from '@/components/seo/JsonLd'
import { Badge } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { SECTION_CYCLE, Section, SectionHeading } from '@/components/ui/Section'
import { industries } from '@/content/industries'
import { getService } from '@/content/services'

export const metadata: Metadata = {
  title: 'Industries',
  description:
    'Sector expertise across banking and financial services, healthcare, retail, manufacturing, insurance, energy, logistics, and public sector and education.',
  alternates: { canonical: '/industries' },
}

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Industries', href: '/industries' },
]

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Sector context changes the answer"
        description="Regulatory obligation, data sensitivity and operational tempo differ enough between sectors that advice which ignores them is worth very little. These are the eight where we have depth."
        crumbs={crumbs}
      />

      {/* Jump list */}
      <Section spacing="tight" tone="base" texture="glow">
        <nav aria-label="Industries">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => (
              <li key={industry.slug}>
                <a
                  href={`#${industry.slug}`}
                  className="group flex items-center gap-3 rounded-lg border border-line bg-base px-4 py-3 transition-colors hover:border-accent-200 hover:bg-accent-50"
                >
                  <Icon
                    name={industry.icon}
                    className="size-5 shrink-0 text-accent"
                  />
                  <span className="text-sm font-medium text-ink group-hover:text-accent-700">
                    {industry.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      {/* Detail sections */}
      {/* Eight near-identical sector blocks in a row: a two-step alternation
          stops registering after the second repeat, so this runs the shared
          four-step cycle instead. */}
      {industries.map((industry, index) => {
        const step = SECTION_CYCLE[index % SECTION_CYCLE.length]
        return (
        <Section
          key={industry.slug}
          id={industry.slug}
          tone={step.tone}
          texture={step.texture}
          spacing="normal"
          ariaLabelledby={`${industry.slug}-heading`}
        >
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span
                className="inline-flex size-12 items-center justify-center rounded-lg bg-accent-50 text-accent ring-1 ring-inset ring-accent-100"
                aria-hidden="true"
              >
                <Icon name={industry.icon} className="size-6" />
              </span>
              <SectionHeading
                id={`${industry.slug}-heading`}
                title={industry.name}
                description={industry.summary}
                className="mt-5"
              />

              <p className="mt-6 text-[0.9375rem] leading-relaxed text-muted">
                {industry.context}
              </p>

              <div className="mt-8">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  Compliance context
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {industry.compliance.map((item) => (
                    <li key={item}>
                      <Badge tone="neutral">{item}</Badge>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  Relevant services
                </h3>
                <ul className="mt-3 space-y-2">
                  {industry.services.map((slug) => {
                    const service = getService(slug)
                    if (!service) return null
                    return (
                      <li key={slug}>
                        <Link
                          href={`/services/${slug}`}
                          className="group inline-flex items-center gap-2 rounded-md text-sm font-medium text-accent transition-colors hover:text-accent-700"
                        >
                          <Icon name={service.icon} className="size-4" />
                          {service.title}
                          <Icon
                            name="arrow-right"
                            className="size-3.5 transition-transform group-hover:translate-x-0.5"
                          />
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  What we see
                </h3>
                <ul className="mt-4 space-y-3">
                  {industry.challenges.map((challenge) => (
                    <li key={challenge} className="flex gap-3">
                      <Icon
                        name="minus"
                        className="mt-2 size-3 shrink-0 text-line-strong"
                        strokeWidth={2.5}
                      />
                      <span className="text-[0.9375rem] leading-relaxed text-muted">
                        {challenge}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  How we help
                </h3>
                <ul className="mt-4 space-y-3">
                  {industry.capabilities.map((capability) => (
                    <li key={capability} className="flex gap-3">
                      <span
                        className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent ring-1 ring-inset ring-accent-100"
                        aria-hidden="true"
                      >
                        <Icon
                          name="check"
                          className="size-3"
                          strokeWidth={2.5}
                        />
                      </span>
                      <span className="text-[0.9375rem] leading-relaxed text-muted">
                        {capability}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[var(--radius-card)] border border-line bg-base p-6 shadow-[var(--shadow-subtle)]">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                  Representative engagement
                </p>
                <h4 className="mt-3 font-semibold text-ink">
                  {industry.example.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {industry.example.detail}
                </p>
                <p className="mt-4 border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink-soft">
                  {industry.example.result}
                </p>
                <p className="mt-4 text-xs text-muted">
                  Composite example based on engagement patterns. Client names
                  withheld under confidentiality.
                </p>
              </div>
            </div>
          </div>
        </Section>
        )
      })}

      <CtaBand
        surface="gradient"
        eyebrow="Your sector"
        title="Not listed, or listed but different"
        description="Sector experience matters, but it is not a substitute for understanding your specific situation. Tell us what you are dealing with and we will tell you honestly whether we are the right people."
        primary={{ label: 'Start a conversation', href: '/contact' }}
        secondary={{ label: 'Explore services', href: '/services' }}
      />

      <BreadcrumbSchema items={crumbs} />
    </>
  )
}
