import type { Metadata } from 'next'
import Link from 'next/link'

import { CtaBand } from '@/components/sections/CtaBand'
import { HomeHero } from '@/components/sections/HomeHero'
import { RevealOnScroll } from '@/components/sections/RevealOnScroll'
import { FaqSchema } from '@/components/seo/JsonLd'
import { Accordion } from '@/components/ui/Accordion'
import { ButtonLink } from '@/components/ui/Button'
import { LinkCard } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { Section, SectionHeading } from '@/components/ui/Section'
import { differentiators } from '@/content/company'
import { homeFaqs } from '@/content/faqs'
import { industries } from '@/content/industries'
import { posts } from '@/content/blog'
import { services } from '@/content/services'
import { formatDate, readingTime } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Novel Technologies — IT Consulting, AI & Software Services',
  description:
    'IT consulting and applied AI for enterprises, with cloud, software and data engineering delivered by practitioners who still build. Instructor-led training supplies the same bench.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  const featured = posts.filter((p) => p.featured).slice(0, 2)
  const latest = posts.filter((p) => !p.featured).slice(0, 1)
  const highlighted = [...featured, ...latest]

  return (
    <>
      {/* Hero is deliberately excluded from the reveal system — it keeps its
          own on-load choreography. Everything below reveals on scroll.

          The hero now carries the same hierarchy as the rest of the page:
          consulting and applied AI lead, training is the secondary offering.
          The temporary mismatch noted here previously has been resolved. */}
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
        spacing="default"
        ariaLabelledby="services-heading"
      >
        <SectionHeading
          data-reveal="up"
          id="services-heading"
          eyebrow="What we do"
          title="Eight services, one engineering standard"
          description="Consulting and applied AI for organisations modernising what they run on. Software, cloud and data delivery sit behind them."
        />

        {/* Four across only from xl. At lg the columns are narrow enough to
            wrap the longest title onto three lines, so it stays two-up.

            No audience legend and no audience rail on the cards: with training
            demoted to a single band near the footer, splitting eight services
            into two audiences was signalling a duality the page no longer
            makes. The order carries what is left of it — six delivery
            services, then the two training programmes. */}
        {/* The per-group stagger override is gone: it existed because the
            default 120ms step made eight cards take nearly a second to
            arrive. At the new 50ms step with a four-item cap the whole grid
            resolves in 200ms, so the default is already tighter than the
            override was. */}
        <ul
          className="mt-[var(--space-block)] grid gap-[var(--space-grid-gap)] sm:grid-cols-2 xl:grid-cols-4"
          data-reveal-group
        >
          {services.map((service) => (
            <li key={service.slug} className="flex" data-reveal="up">
              <LinkCard
                dense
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

        <div className="mt-[var(--space-block-tight)]" data-reveal="up">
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
      {/* This slot used to argue for the training half of the business. It now
          states how delivery is run. Only the two delivery-side
          differentiators appear — the two training-side ones are still in
          content/company.ts but no longer belong on this page. */}
      {/* `compact`, alternating against the `default` bands on either side.
          Two `default` sections in a row put 176px between the last card of
          one and the heading of the next; alternating lands it at 148px. */}
      <Section tone="deep" spacing="compact" ariaLabelledby="how-heading">
        <div className="max-w-3xl" data-reveal="up">
          <SectionHeading tone="dark" id="how-heading" title="How we work" />
        </div>

        <ul
          className="mt-[var(--space-block)] grid gap-[var(--space-grid-gap)] sm:grid-cols-2"
          data-reveal-group
        >
          {differentiators.slice(0, 2).map((item) => (
            <li
              key={item.title}
              className="rounded-[var(--radius-card)] border border-white/12 bg-white/[0.05] p-[var(--space-card-feature)]"
              data-reveal="up"
            >
              <span
                className="inline-flex size-11 items-center justify-center rounded-[0.625rem] bg-white/12 text-bright ring-1 ring-inset ring-white/25"
                aria-hidden="true"
              >
                <Icon name={item.icon} className="size-[1.375rem]" strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-[1.5] text-white/70">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* Industries                                                        */}
      {/* ---------------------------------------------------------------- */}
      <Section
        tone="surface"
        texture="grid"
        spacing="default"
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

        {/* A hairline grid, so the tiles are on the flat rung — the border is
            the shared 1px gap and no tile carries a shadow. The lift belongs
            to the LinkCard grids; this one changes ground colour instead. */}
        <ul
          className="mt-[var(--space-block)] grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          data-reveal-group
        >
          {industries.map((industry) => (
            <li key={industry.slug} data-reveal="up">
              <Link
                href={`/industries#${industry.slug}`}
                className="group flex h-full flex-col bg-base p-[var(--space-card)] transition-colors duration-[var(--duration-hover)] ease-[var(--ease-out-quint)] hover:bg-accent-50"
              >
                <Icon
                  name={industry.icon}
                  className="size-6 text-accent"
                  strokeWidth={1.75}
                />
                <h3 className="mt-4 font-semibold text-ink transition-colors duration-[var(--duration-hover)] group-hover:text-accent-700">
                  {industry.name}
                </h3>
                <p className="mt-2 text-sm leading-[1.5] text-muted">
                  {industry.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* The testimonials section that sat here has been removed. The quotes
          were written for the build and attributed to invented people at
          invented companies — there was no engagement feedback behind them,
          so labelling them "composite" would have been its own untruth.
          TestimonialGrid is still in the codebase, ready for real,
          attributed, permissioned quotes. */}

      {/* ---------------------------------------------------------------- */}
      {/* Insights                                                          */}
      {/* ---------------------------------------------------------------- */}
      <Section
        tone="base"
        texture="glow"
        spacing="compact"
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

        <ul
          className="mt-[var(--space-block)] grid gap-[var(--space-grid-gap)] md:grid-cols-3"
          data-reveal-group
        >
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
        spacing="default"
        ariaLabelledby="faq-heading"
      >
        {/* Both halves rise now. The `left`/`right` directional variants are
            gone — see the scroll-reveal block in globals.css. */}
        <div className="grid gap-[var(--space-grid-gap-wide)] lg:grid-cols-[0.8fr_1.2fr]">
          {/* The old description — "Longer answers live on the service and
              contact pages" — was a footnote rather than a subheading, so it
              has moved down to sit with the other footnote. */}
          <SectionHeading
            data-reveal="up"
            id="faq-heading"
            eyebrow="Common questions"
            title="The things people ask first"
          />
          <div data-reveal="up">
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

      {/* Training's only appearance on the home page: one short band, low in
          the order, stating the offer and linking out. It replaces the
          two-card split that gave training equal footing with delivery. */}
      <Section tone="base" spacing="compact" ariaLabelledby="training-heading">
        <div
          className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
          data-reveal="up"
        >
          <div className="measure-prose">
            <p className="eyebrow text-accent">For individuals</p>
            <h2
              id="training-heading"
              className="mt-3 text-h3 font-semibold text-ink"
            >
              Build a career in technology
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-[1.6] text-muted">
              Instructor-led training in the skills employers are hiring for,
              taught by the engineers who deliver our client work.
            </p>
          </div>
          <ButtonLink
            href="/services/it-training"
            variant="secondary"
            icon="arrow-right"
            className="shrink-0"
          >
            Explore training
          </ButtonLink>
        </div>
      </Section>

      {/* One closing CTA, merged from the two-card split and the duplicate
          band that used to follow it. Copy is taken from both. */}
      <CtaBand
        reveal
        surface="gradient"
        title="Start with what you need built"
        description="Most conversations start with a system that needs modernising. They begin the same way — with what you are trying to do."
        primary={{ label: 'Talk to our team', href: '/contact' }}
        secondary={{ label: 'About Novel Technologies', href: '/about' }}
      />

      <FaqSchema items={homeFaqs} />
    </>
  )
}
