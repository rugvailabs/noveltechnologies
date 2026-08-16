import type { Metadata } from 'next'

import { CtaBand } from '@/components/sections/CtaBand'
import { PageHero } from '@/components/sections/PageHero'
import { BreadcrumbSchema } from '@/components/seo/JsonLd'
import { Icon } from '@/components/ui/Icon'
import { Section, SectionHeading } from '@/components/ui/Section'
import { mission, story, timeline, values } from '@/content/company'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Novel Technologies started as a consulting practice in 2014 and built its training business in 2016 to solve its own hiring problem. Our story, mission, values and leadership.',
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
        title="A consultancy that had to build its own talent pipeline"
        description="We did not set out to run a training business. We set out to hire engineers we could not find, and ended up building the programme that produced them."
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

      {/* Timeline */}
      <Section
        tone="base"
        texture="grid"
        spacing="default"
        ariaLabelledby="timeline-heading"
      >
        <SectionHeading
          id="timeline-heading"
          eyebrow="Timeline"
          title="Eleven years, in order"
        />

        <ol className="mt-[var(--space-block)] space-y-0">
          {timeline.map((entry, index) => (
            <li
              key={entry.year}
              className="relative grid gap-3 border-l-2 border-line pb-10 pl-8 last:border-transparent last:pb-0 sm:grid-cols-[7rem_1fr] sm:gap-8"
            >
              {/* Node. The two brand hexes that used to be written inline here
                  were the last colour values declared outside the theme file;
                  `brand-rule` already carries exactly this accent → bright
                  ramp, so the current entry reuses it. */}
              <span
                className={cn(
                  'absolute -left-[7px] top-1.5 size-3 rounded-full ring-4 ring-surface',
                  index === timeline.length - 1
                    ? 'brand-fill'
                    : 'bg-line-strong',
                )}
                aria-hidden="true"
              />
              <div className="font-mono text-sm font-medium tracking-tight text-accent">
                {entry.year}
              </div>
              <div>
                <h3 className="font-semibold text-ink">{entry.title}</h3>
                <p className="mt-2 max-w-2xl text-[0.9375rem] leading-[1.6] text-muted">
                  {entry.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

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
