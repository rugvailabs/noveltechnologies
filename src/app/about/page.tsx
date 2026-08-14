import type { Metadata } from 'next'

import { CtaBand } from '@/components/sections/CtaBand'
import { PageHero } from '@/components/sections/PageHero'
import { BreadcrumbSchema } from '@/components/seo/JsonLd'
import { StatCard } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { Section, SectionHeading } from '@/components/ui/Section'
import {
  leadership,
  mission,
  story,
  timeline,
  values,
} from '@/content/company'
import { stats } from '@/lib/site'
import { initials } from '@/lib/utils'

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
        spacing="normal"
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

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-12 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <StatCard value={stat.value} label={stat.label} />
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Mission */}
      <Section tone="deep" spacing="normal" ariaLabelledby="mission-heading">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="brand-rule" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-bright">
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
      <Section tone="wash" spacing="normal" ariaLabelledby="values-heading">
        <SectionHeading
          id="values-heading"
          eyebrow="How we operate"
          title="Six things we hold to"
          description="These are operating constraints rather than aspirations — each one costs us something, which is the only reason they are worth stating."
        />

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <li key={value.title} className="flex flex-col bg-base p-7">
              <span
                className="inline-flex size-11 items-center justify-center rounded-lg bg-accent-50 text-accent ring-1 ring-inset ring-accent-100"
                aria-hidden="true"
              >
                <Icon name={value.icon} className="size-5" />
              </span>
              <h3 className="mt-5 text-[1.0625rem] font-semibold text-ink">
                {value.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {value.description}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Timeline */}
      <Section
        tone="cool"
        texture="grid"
        spacing="normal"
        ariaLabelledby="timeline-heading"
      >
        <SectionHeading
          id="timeline-heading"
          eyebrow="Timeline"
          title="Eleven years, in order"
        />

        <ol className="mt-12 space-y-0">
          {timeline.map((entry, index) => (
            <li
              key={entry.year}
              className="relative grid gap-3 border-l-2 border-line pb-10 pl-8 last:border-transparent last:pb-0 sm:grid-cols-[7rem_1fr] sm:gap-8"
            >
              {/* Node */}
              <span
                className="absolute -left-[7px] top-1.5 size-3 rounded-full ring-4 ring-surface"
                style={{
                  background:
                    index === timeline.length - 1
                      ? 'linear-gradient(135deg,#0868C4,#00A0E0)'
                      : '#C9D6E6',
                }}
                aria-hidden="true"
              />
              <div className="font-mono text-sm font-medium tracking-tight text-accent">
                {entry.year}
              </div>
              <div>
                <h3 className="font-semibold text-ink">{entry.title}</h3>
                <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                  {entry.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Leadership */}
      <Section
        tone="base"
        texture="glow"
        spacing="normal"
        ariaLabelledby="leadership-heading"
      >
        <SectionHeading
          id="leadership-heading"
          eyebrow="Leadership"
          title="The people accountable for the standard"
          description="Everyone here still does the work — architecture reviews, cohort teaching, candidate screening. Titles do not exempt anyone from practice."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {leadership.map((leader) => (
            <li
              key={leader.name}
              className="flex gap-5 rounded-[var(--radius-card)] border border-line bg-base p-6 shadow-[var(--shadow-subtle)]"
            >
              <span
                className="flex size-14 shrink-0 items-center justify-center rounded-full bg-accent-50 text-lg font-semibold text-accent-700 ring-1 ring-inset ring-accent-100"
                aria-hidden="true"
              >
                {initials(leader.name)}
              </span>
              <div className="min-w-0">
                <h3 className="font-semibold text-ink">{leader.name}</h3>
                <p className="text-sm font-medium text-accent">{leader.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {leader.bio}
                </p>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.1em] text-muted">
                  {leader.focus}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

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
