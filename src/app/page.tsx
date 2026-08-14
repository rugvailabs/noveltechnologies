import type { Metadata } from 'next'
import Link from 'next/link'

import { CtaBand, DualCtaBand } from '@/components/sections/CtaBand'
import { HomeHero } from '@/components/sections/HomeHero'
import { RevealOnScroll } from '@/components/sections/RevealOnScroll'
import { TestimonialGrid } from '@/components/sections/Testimonials'
import { FaqSchema } from '@/components/seo/JsonLd'
import { Accordion } from '@/components/ui/Accordion'
import { ButtonLink } from '@/components/ui/Button'
import { LinkCard } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { Section, SectionHeading } from '@/components/ui/Section'
import { differentiators, testimonials } from '@/content/company'
import { homeFaqs } from '@/content/faqs'
import { industries } from '@/content/industries'
import { posts } from '@/content/blog'
import { services } from '@/content/services'
import { formatDate, readingTime } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Novel Technologies — IT Consulting, AI & Software Services',
  description:
    'IT consulting and applied AI for enterprises, with cloud, software and data engineering delivered by practitioners who still build. Mentor-led training and placement supplies the same bench.',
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
          own on-load choreography. Everything below reveals on scroll.

          KNOWN INCONSISTENCY, accepted deliberately: the hero still presents
          training and enterprise solutions as equal parallel offers, while
          everything below it now leads with IT consulting and applied AI and
          treats training as the secondary offering that supplies the delivery
          bench. Do not "fix" this by rewriting the hero — it is out of scope
          until its copy is revisited as a task of its own. */}
      <HomeHero />
      <RevealOnScroll />

      {/* ---------------------------------------------------------------- */}
      {/* Services                                                          */}
      {/* ---------------------------------------------------------------- */}
      {/* One flat grid of eight. The three category blocks that used to break
          this up were carrying the "For individuals / For enterprises" badges,
          so the audience signal moves to the card rail plus the legend below
          the heading — see LinkCard's `rail` prop. */}
      <Section
        tone="base"
        texture="glow"
        spacing="normal"
        ariaLabelledby="services-heading"
      >
        <SectionHeading
          data-reveal="up"
          id="services-heading"
          eyebrow="What we do"
          title="Eight services, one engineering standard"
          description="Consulting and applied AI for organisations modernising what they run on. Software, cloud and data delivery sit behind them — and two training programmes supply the engineers who do the work."
        />

        <div
          className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2.5 text-[0.8125rem] font-medium text-muted"
          data-reveal="up"
        >
          {/* Enterprises first: the legend order is part of the hierarchy. */}
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-[3px] w-6 rounded-full bg-gradient-to-r from-deep to-[#2f4d86]"
            />
            For enterprises
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-[3px] w-6 rounded-full bg-gradient-to-r from-accent to-bright"
            />
            For individuals
          </span>
        </div>

        {/* Four across only from xl. At lg the columns are narrow enough to
            wrap the longest title onto three lines, so it stays two-up. */}
        <ul
          className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
          data-reveal-group
          data-reveal-stagger="70"
          data-reveal-cap="8"
        >
          {services.map((service) => (
            <li key={service.slug} className="flex" data-reveal="up">
              <LinkCard
                dense
                rail={service.audience}
                className="w-full"
                href={`/services/${service.slug}`}
                icon={service.icon}
                title={service.title}
                description={service.cardSummary}
                cta="Service detail"
              />
            </li>
          ))}
        </ul>

        <div className="mt-12" data-reveal="up">
          <ButtonLink href="/services" variant="secondary" icon="arrow-right">
            Compare all services
          </ButtonLink>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* Why the duality works                                             */}
      {/* ---------------------------------------------------------------- */}
      {/* The one dark band between the hero and the closing CTA. It sits here
          because this is the page's actual argument — and because a run of
          light sections needs a change of weight, not just of tint, to stop
          reading as one continuous field. Every child is recoloured for the
          dark ground; there is no automatic inversion. */}
      <Section tone="deep" spacing="normal" ariaLabelledby="why-heading">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal="left">
            <SectionHeading
              tone="dark"
              id="why-heading"
              eyebrow="How we staff delivery"
              title="We train the engineers who deliver your project"
              description="Our delivery teams need engineers faster than the market supplies them, so we train our own. The training exists because delivery depends on it — which is why it cannot drift from what client work actually requires."
            />

            <div className="mt-8 rounded-[var(--radius-card)] border border-white/12 bg-white/[0.05] p-6">
              <p className="text-[0.9375rem] leading-relaxed text-white/80">
                Because the same engineers do both, the curriculum tracks what
                client work actually requires. When delivery needs a skill, the
                training produces it.
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/80">
                It started in 2016 as a solution to our own hiring problem. It
                is still the reason we can staff an engagement without waiting
                on the market.
              </p>
              <Link
                href="/about"
                className="mt-5 inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-bright transition-colors hover:text-white"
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
                className="rounded-[var(--radius-card)] border border-white/12 bg-white/[0.05] p-6"
                data-reveal="right"
              >
                <span
                  className="inline-flex size-10 items-center justify-center rounded-lg bg-white/10 text-bright ring-1 ring-inset ring-white/20"
                  aria-hidden="true"
                >
                  <Icon name={item.icon} className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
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
      <Section
        tone="cool"
        texture="grid"
        spacing="normal"
        ariaLabelledby="industries-heading"
      >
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
      <Section tone="wash" spacing="normal" ariaLabelledby="testimonials-heading">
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
      <Section
        tone="base"
        texture="glow"
        spacing="normal"
        ariaLabelledby="insights-heading"
      >
        <div
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          data-reveal="up"
        >
          {/* No description: it said "written by the engineers and leads who
              run these engagements", which is the heading restated. */}
          <SectionHeading
            id="insights-heading"
            eyebrow="Insights"
            title="Writing from the people doing the work"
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
      <Section
        tone="surface"
        texture="grid"
        spacing="normal"
        ariaLabelledby="faq-heading"
      >
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          {/* The old description — "Longer answers live on the service and
              contact pages" — was a footnote rather than a subheading, so it
              has moved down to sit with the other footnote. */}
          <SectionHeading
            data-reveal="left"
            id="faq-heading"
            eyebrow="Common questions"
            title="The things people ask first"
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
              </Link>{' '}
              — or find longer answers on the service and contact pages.
            </p>
          </div>
        </div>
      </Section>

      <DualCtaBand reveal />

      <CtaBand
        reveal
        surface="gradient"
        eyebrow="Not sure which side you need"
        title="Start with the question, not the service"
        description="Most useful conversations begin with a problem rather than a product. Tell us what you are trying to do and we will point you to the right half of the business — including when that is neither."
        primary={{ label: 'Talk to our team', href: '/contact' }}
        secondary={{ label: 'About Novel Technologies', href: '/about' }}
      />

      <FaqSchema items={homeFaqs} />
    </>
  )
}
