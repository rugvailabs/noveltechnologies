import type { Metadata } from 'next'
import Link from 'next/link'

import { CtaBand, DualCtaBand } from '@/components/sections/CtaBand'
import { HomeHero } from '@/components/sections/HomeHero'
import { RevealOnScroll } from '@/components/sections/RevealOnScroll'
import { TestimonialGrid } from '@/components/sections/Testimonials'
import { FaqSchema } from '@/components/seo/JsonLd'
import { Accordion } from '@/components/ui/Accordion'
import { ButtonLink } from '@/components/ui/Button'
import { Badge, LinkCard } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { Section, SectionHeading } from '@/components/ui/Section'
import { differentiators, testimonials } from '@/content/company'
import { homeFaqs } from '@/content/faqs'
import { industries } from '@/content/industries'
import { posts } from '@/content/blog'
import { serviceCategories, servicesByCategory } from '@/content/services'
import { formatDate, readingTime } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Novel Technologies — Technology Training & Enterprise Consulting',
  description:
    'Mentor-led IT and AI training with placement support for individuals, and consulting, cloud, software and data services for enterprises. One standard of technical excellence, two ways in.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  // Client-side quotes only. The three enterprise ones already carry the
  // sharpest material — including the migration we told a client to cancel —
  // and the section reads harder without the individual-side quotes diluting
  // it. Individual voices still appear on the training service pages.
  const enterpriseTestimonials = testimonials.filter(
    (t) => t.audience === 'enterprises',
  )

  const featured = posts.filter((p) => p.featured).slice(0, 2)
  const latest = posts.filter((p) => !p.featured).slice(0, 1)
  const highlighted = [...featured, ...latest]

  return (
    <>
      {/* Hero is deliberately excluded from the reveal system — it keeps its
          own on-load choreography. Everything below reveals on scroll. */}
      <HomeHero />
      <RevealOnScroll />

      {/* ---------------------------------------------------------------- */}
      {/* Services by category                                              */}
      {/* ---------------------------------------------------------------- */}
      <Section tone="surface" spacing="normal" ariaLabelledby="services-heading">
        <SectionHeading
          data-reveal="up"
          id="services-heading"
          eyebrow="What we do"
          title="Eight services across three practices"
          description="Two practices serve organisations. One serves the people who will staff them. The engineering standard is the same across all three."
        />

        <div className="mt-14 space-y-14">
          {serviceCategories.map((category) => {
            const items = servicesByCategory(category.id)
            return (
              <div key={category.id}>
                <div
                  className="flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between"
                  data-reveal="up"
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-base text-accent ring-1 ring-inset ring-line"
                      aria-hidden="true"
                    >
                      <Icon name={category.icon} className="size-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-h3 font-semibold text-ink">
                          {category.label}
                        </h3>
                        <Badge tone={category.audience}>
                          {category.audience === 'individuals'
                            ? 'For individuals'
                            : 'For enterprises'}
                        </Badge>
                      </div>
                      <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </div>

                <ul
                  className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
                  data-reveal-group
                >
                  {items.map((service) => (
                    <li key={service.slug} className="flex" data-reveal="up">
                      <LinkCard
                        className="w-full"
                        href={`/services/${service.slug}`}
                        icon={service.icon}
                        title={service.title}
                        description={service.summary}
                        cta="Service detail"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <div className="mt-12" data-reveal="up">
          <ButtonLink href="/services" variant="secondary" icon="arrow-right">
            Compare all services
          </ButtonLink>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* Why the duality works                                             */}
      {/* ---------------------------------------------------------------- */}
      <Section spacing="normal" ariaLabelledby="why-heading">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal="left">
            <SectionHeading
              id="why-heading"
              eyebrow="Why both"
              title="The two halves hold each other honest"
              description="This is not a training company that added consulting, or a consultancy with a side business. Each side depends on the other to stay credible."
            />

            <div className="mt-8 rounded-[var(--radius-card)] border border-line bg-surface p-6">
              <p className="text-[0.9375rem] leading-relaxed text-ink-soft">
                Our instructors deliver client work, so the curriculum cannot
                drift toward what is easy to teach. Our delivery teams recruit
                from the training pipeline, so the training cannot lower its
                standard without us feeling it directly.
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">
                It started as a solution to our own hiring problem in 2016. It
                turned out to be the most useful constraint in the business.
              </p>
              <Link
                href="/about"
                className="mt-5 inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-accent transition-colors hover:text-accent-700"
              >
                Read the full story
                <Icon name="arrow-right" className="size-4" />
              </Link>
            </div>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2" data-reveal-group>
            {differentiators.map((item) => (
              <li
                key={item.title}
                className="rounded-[var(--radius-card)] border border-line bg-base p-6 shadow-[var(--shadow-subtle)]"
                data-reveal="right"
              >
                <span
                  className="inline-flex size-10 items-center justify-center rounded-lg bg-accent-50 text-accent ring-1 ring-inset ring-accent-100"
                  aria-hidden="true"
                >
                  <Icon name={item.icon} className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* Industries                                                        */}
      {/* ---------------------------------------------------------------- */}
      <Section tone="surface" spacing="normal" ariaLabelledby="industries-heading">
        <div
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          data-reveal="up"
        >
          <SectionHeading
            id="industries-heading"
            eyebrow="Sector experience"
            title="Where we work"
            description="Regulatory context and operational reality differ enough between sectors that generic advice is worth very little."
          />
          <ButtonLink
            href="/industries"
            variant="secondary"
            icon="arrow-right"
            className="shrink-0"
          >
            All industries
          </ButtonLink>
        </div>

        <ul
          className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          data-reveal-group
        >
          {industries.map((industry) => (
            <li key={industry.slug} data-reveal="up">
              <Link
                href={`/industries#${industry.slug}`}
                className="group flex h-full flex-col bg-base p-6 transition-colors hover:bg-accent-50"
              >
                <Icon
                  name={industry.icon}
                  className="size-6 text-accent"
                  strokeWidth={1.4}
                />
                <h3 className="mt-4 font-semibold text-ink group-hover:text-accent-700">
                  {industry.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {industry.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* Testimonials                                                      */}
      {/* ---------------------------------------------------------------- */}
      <Section spacing="normal" ariaLabelledby="testimonials-heading">
        {/* The headline carries the argument now, so the standing description
            has gone — it was restating what the quotes already say. */}
        <SectionHeading
          data-reveal="up"
          id="testimonials-heading"
          eyebrow="In their words"
          title="Including the time we talked a client out of a project"
        />
        <div className="mt-12">
          <TestimonialGrid items={enterpriseTestimonials} reveal />
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* Insights                                                          */}
      {/* ---------------------------------------------------------------- */}
      <Section tone="surface" spacing="normal" ariaLabelledby="insights-heading">
        <div
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          data-reveal="up"
        >
          <SectionHeading
            id="insights-heading"
            eyebrow="Insights"
            title="Writing from the people doing the work"
            description="Practical pieces on careers, AI delivery and cloud — written by the engineers and leads who run these engagements."
          />
          <ButtonLink
            href="/blog"
            variant="secondary"
            icon="arrow-right"
            className="shrink-0"
          >
            All articles
          </ButtonLink>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3" data-reveal-group>
          {highlighted.map((post) => (
            <li key={post.slug} className="flex" data-reveal="up">
              <LinkCard
                className="w-full"
                href={`/blog/${post.slug}`}
                eyebrow={post.category}
                title={post.title}
                description={post.description}
                cta="Read article"
                meta={
                  <p className="text-xs text-muted">
                    {formatDate(post.published)} · {readingTime(post.words)}
                  </p>
                }
              />
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* FAQ                                                               */}
      {/* ---------------------------------------------------------------- */}
      <Section spacing="normal" ariaLabelledby="faq-heading">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            data-reveal="left"
            id="faq-heading"
            eyebrow="Common questions"
            title="The things people ask first"
            description="Longer answers live on the service and contact pages."
          />
          <div data-reveal="right">
            <Accordion items={homeFaqs} name="home-faq" />
            <p className="mt-6 text-sm text-muted">
              Something else?{' '}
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

      <DualCtaBand reveal />

      <CtaBand
        reveal
        eyebrow="Not sure which side you need"
        title="Start with the question, not the service"
        description="Most useful conversations begin with a problem rather than a product. Tell us what you are trying to do and we will point you to the right half of the business — including when that is neither."
        primary={{ label: 'Contact us', href: '/contact' }}
        secondary={{ label: 'About Novel Technologies', href: '/about' }}
      />

      <FaqSchema items={homeFaqs} />
    </>
  )
}
