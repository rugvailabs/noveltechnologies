import type { Metadata } from 'next'

import { CtaBand } from '@/components/sections/CtaBand'
import { PageHero } from '@/components/sections/PageHero'
import { BreadcrumbSchema } from '@/components/seo/JsonLd'
import { ButtonLink } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Tabs } from '@/components/ui/Tabs'
import {
  benefits,
  hiringProcess,
  openRoles,
  placementRoles,
} from '@/content/careers'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join the Novel Technologies team, or explore placement opportunities available to our training graduates across engineering, cloud, data and QA roles.',
  alternates: { canonical: '/careers' },
}

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Careers', href: '/careers' },
]

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Two kinds of opportunity"
        description="Roles on our own team, and roles we place people into at client organisations. They are different things, so we keep them clearly separated."
        crumbs={crumbs}
      />

      {/* Tabs is not wrapped in a Section: its panels render their own
          full-bleed bands, which is what breaks this page out of the single
          3,500px block it used to be. The tab list carries its own container
          and padding. */}
      <Tabs
        className="bg-base"
        paramKey="tab"
        items={[
          {
            id: 'team',
            label: 'Join our team',
            hint: `${openRoles.length} open roles at Novel Technologies`,
            content: <TeamPanel />,
          },
          {
            id: 'placement',
            label: 'Placement opportunities',
            hint: `${placementRoles.length} client roles we are staffing now`,
            content: <PlacementPanel />,
          },
        ]}
      />

      <CtaBand
        surface="gradient"
        eyebrow="Questions first"
        title="Not sure which of these applies to you"
        description="If you are considering a career change, start with an admissions conversation. If you are an experienced engineer looking at our own openings, apply directly — we read every application."
        primary={{ label: 'Contact us', href: '/contact' }}
        secondary={{ label: 'Explore training', href: '/services/it-training-placement' }}
      />

      <BreadcrumbSchema items={crumbs} />
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Panel: working at Novel Technologies                                        */
/* -------------------------------------------------------------------------- */

function TeamPanel() {
  return (
    <>
      <Section tone="base" texture="glow" spacing="normal">
        <SectionHeading
          eyebrow="Join our team"
          title="Most technical roles here include teaching"
          description="It is the mechanism that keeps our curriculum honest, and it makes people markedly better engineers. If that sounds like a distraction rather than a draw, we are probably not the right fit."
          as="h2"
        />

        {/* Benefits */}
      <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit) => (
          <li key={benefit.title} className="bg-base p-6">
            <span
              className="inline-flex size-10 items-center justify-center rounded-lg bg-accent-50 text-accent ring-1 ring-inset ring-accent-100"
              aria-hidden="true"
            >
              <Icon name={benefit.icon} className="size-5" />
            </span>
            <h3 className="mt-4 font-semibold text-ink">{benefit.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {benefit.description}
            </p>
          </li>
        ))}
        </ul>
      </Section>

      <Section tone="cool" texture="grid" spacing="normal">
        <h3 className="text-h3 font-semibold text-ink">Open roles</h3>
        <ul className="mt-8 space-y-4">
          {openRoles.map((role) => (
            <li key={role.id}>
              <article className="rounded-[var(--radius-card)] border border-line bg-base p-6 shadow-[var(--shadow-subtle)] transition-[border-color,box-shadow] hover:border-accent-200 hover:shadow-[var(--shadow-card)]">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h4 className="text-[1.0625rem] font-semibold text-ink">
                        {role.title}
                      </h4>
                      <Badge tone="accent">{role.team}</Badge>
                    </div>
                    <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                      {role.summary}
                    </p>
                    <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                      <li className="flex items-center gap-1.5">
                        <Icon name="map-pin" className="size-4 text-accent" />
                        {role.location}
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Icon name="briefcase" className="size-4 text-accent" />
                        {role.type}
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Icon name="gauge" className="size-4 text-accent" />
                        {role.level}
                      </li>
                    </ul>
                  </div>

                  <ButtonLink
                    href={`mailto:${site.contact.careersEmail}?subject=${encodeURIComponent(
                      `Application — ${role.title}`,
                    )}`}
                    variant="secondary"
                    className="shrink-0"
                    icon="arrow-up-right"
                  >
                    Apply
                  </ButtonLink>
                </div>

                <div className="mt-6 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
                  <div>
                    <h5 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                      What you would do
                    </h5>
                    <ul className="mt-3 space-y-2">
                      {role.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-sm leading-relaxed text-muted"
                        >
                          <Icon
                            name="check"
                            className="mt-1 size-3.5 shrink-0 text-accent"
                            strokeWidth={2.5}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                      What we are looking for
                    </h5>
                    <ul className="mt-3 space-y-2">
                      {role.requirements.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-sm leading-relaxed text-muted"
                        >
                          <Icon
                            name="check"
                            className="mt-1 size-3.5 shrink-0 text-accent"
                            strokeWidth={2.5}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      {/* Hiring process. The section now provides the surface the bordered
          card used to, so the card chrome has gone. */}
      <Section tone="wash" spacing="normal">
        <h3 className="text-h3 font-semibold text-ink">Our hiring process</h3>
        <p className="mt-2 max-w-2xl text-[0.9375rem] text-muted">
          Five steps, roughly three weeks end to end. No unpaid work, no
          take-home longer than two hours, and an answer either way.
        </p>

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {hiringProcess.map((step, index) => (
            <li key={step.title}>
              <span
                className="inline-flex size-7 items-center justify-center rounded-full bg-base font-mono text-xs font-medium text-accent ring-2 ring-accent/30"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h4 className="mt-3 text-sm font-semibold text-ink">
                {step.title}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Panel: placement opportunities                                              */
/* -------------------------------------------------------------------------- */

function PlacementPanel() {
  return (
    <>
      <Section tone="base" texture="glow" spacing="normal">
        <SectionHeading
          eyebrow="Placement opportunities"
          title="Roles we are actively staffing"
          description="These are client positions, not roles at Novel Technologies. Graduates of our training programmes are submitted to these first — and every submission carries a written technical assessment."
          as="h2"
        />

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-lg border border-accent-100 bg-accent-50 p-4">
          <Icon name="shield-check" className="size-5 shrink-0 text-accent" />
          <p className="text-sm text-accent-800">
            We never charge candidates a placement fee, and we disclose to
            clients when a candidate trained with us.
          </p>
        </div>
      </Section>

      <Section tone="cool" texture="grid" spacing="normal">
        <ul className="grid gap-5 md:grid-cols-2">
        {placementRoles.map((role) => (
          <li key={role.id}>
            <article className="flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-base p-6 shadow-[var(--shadow-subtle)] transition-[border-color,box-shadow] hover:border-accent-200 hover:shadow-[var(--shadow-card)]">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[1.0625rem] font-semibold text-ink">
                  {role.title}
                </h3>
                <Badge tone="accent">{role.experience}</Badge>
              </div>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                {role.summary}
              </p>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {role.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-[var(--radius-pill)] bg-surface px-2.5 py-1 font-mono text-xs text-muted ring-1 ring-inset ring-line"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4 text-sm">
                <div>
                  <dt className="text-xs text-muted">Location</dt>
                  <dd className="mt-0.5 font-medium text-ink">
                    {role.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Type</dt>
                  <dd className="mt-0.5 font-medium text-ink">{role.type}</dd>
                </div>
              </dl>

              {role.track ? (
                <p className="mt-4 text-xs text-muted">
                  Typical route in:{' '}
                  <span className="font-medium text-accent">{role.track}</span>{' '}
                  track
                </p>
              ) : null}

              <ButtonLink
                href={`mailto:${site.contact.trainingEmail}?subject=${encodeURIComponent(
                  `Placement interest — ${role.title}`,
                )}`}
                variant="secondary"
                size="sm"
                className="mt-5 self-start"
                icon="arrow-up-right"
              >
                Express interest
              </ButtonLink>
            </article>
          </li>
        ))}
        </ul>
      </Section>

      <Section tone="wash" spacing="normal">
        <h3 className="text-h3 font-semibold text-ink">
          Not qualified for these yet?
        </h3>
        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
          That is the normal starting point, and it is what the training
          programmes exist for. Most people in these placements were in a
          different career eighteen months earlier. Start with an admissions
          conversation and we will give you a straight answer about where you
          are and how long the route realistically takes.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink
            href="/services/it-training-placement"
            icon="arrow-right"
          >
            Explore IT training
          </ButtonLink>
          <ButtonLink href="/services/ai-genai-training" variant="secondary">
            AI & GenAI training
          </ButtonLink>
        </div>
      </Section>
    </>
  )
}
