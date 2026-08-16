import type { Metadata } from 'next'

import { CtaBand } from '@/components/sections/CtaBand'
import { PageHero } from '@/components/sections/PageHero'
import { BreadcrumbSchema } from '@/components/seo/JsonLd'
import { Icon } from '@/components/ui/Icon'
import { Section, SectionHeading } from '@/components/ui/Section'
import { mission, story, values } from '@/content/company'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Novel Technologies is an IT consulting and applied-AI practice that also runs instructor-led training. Our approach, mission and values.',
  alternates: { canonical: '/about' },
}

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Consulting and applied AI, held to one engineering standard"
        description="We advise on and build the systems organisations run on, and we teach the same engineering to people entering the industry. Both are held to the standard the delivery work sets."
        crumbs={crumbs}
      />

      {/* Story */}
      <Section
        tone="base"
        texture="glow"
        spacing="default"
        ariaLabelledby="story-heading"
      >
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            id="story-heading"
            eyebrow={story.eyebrow}
            title={story.title}
          />
          <div className="space-y-5">
            {story.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-[1.0625rem] leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* The statistics block that sat here has been removed. Its figures
            were unsourced placeholders, and there is no honest way to present
            an unverifiable number as proof. Reinstate it — with StatCard —
            once audited figures exist. */}
      </Section>

      {/* Mission */}
      <Section tone="deep" spacing="default" ariaLabelledby="mission-heading">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="brand-rule" aria-hidden="true" />
            <span className="eyebrow text-bright">
              Our mission
            </span>
          </div>
          <h2
            id="mission-heading"
            className="mt-6 text-h2 font-semibold text-white"
          >
            {mission.statement}
          </h2>
          <p className="mt-6 text-lead text-white/70">{mission.supporting}</p>
        </div>
      </Section>

      {/* Values */}
      <Section tone="surface" spacing="default" ariaLabelledby="values-heading">
        <SectionHeading
          id="values-heading"
          eyebrow="How we operate"
          title="Six things we hold to"
          description="These are operating constraints rather than aspirations — each one costs us something, which is the only reason they are worth stating."
        />

        <ul className="mt-[var(--space-block)] grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <li key={value.title} className="flex flex-col bg-base p-[var(--space-card-feature)]">
              <span
                className="inline-flex size-11 items-center justify-center rounded-lg bg-accent-50 text-accent ring-1 ring-inset ring-accent-100"
                aria-hidden="true"
              >
                <Icon name={value.icon} className="size-5" />
              </span>
              <h3 className="mt-5 text-[1.0625rem] font-semibold text-ink">
                {value.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.5] text-muted">
                {value.description}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* The timeline that sat here has been removed. It presented eight
          dated milestones — a founding year, a first cohort with placement
          figures, practices "established" in particular years — for a company
          that has not yet done any of it. A timeline cannot be softened into
          honesty: its entire structure asserts elapsed time. The
          `TimelineEntry` type and the `timeline` array are gone from
          content/company.ts with it. */}

      {/* The leadership section that sat here has been removed. It presented
          four invented people with detailed biographies — the kind of claim a
          visitor cannot verify and a competitor can trivially disprove. There
          is no honest caveat for a leadership page, so it stays out until the
          real team is ready to be named. The `leadership` shape and the
          markup are recoverable from git history. */}

      <CtaBand
        surface="gradient"
        eyebrow="Work with us"
        title="Whichever side brought you here"
        description="Whether you are considering a career change or evaluating a delivery partner, the first conversation costs nothing and comes with a straight answer."
        primary={{ label: 'Contact us', href: '/contact' }}
        secondary={{ label: 'See open roles', href: '/careers' }}
      />

      <BreadcrumbSchema items={crumbs} />
    </>
  )
}
