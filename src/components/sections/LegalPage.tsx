import Link from 'next/link'

import { Breadcrumbs, type Crumb } from '@/components/sections/PageHero'
import { Icon } from '@/components/ui/Icon'
import { Container } from '@/components/ui/Section'
import type { LegalSection } from '@/content/legal'
import { site } from '@/lib/site'
import { formatDate } from '@/lib/utils'

/** Shared layout for the Privacy and Terms pages. */
export function LegalPage({
  title,
  intro,
  sections,
  updated,
  crumbs,
}: {
  title: string
  intro: string
  sections: LegalSection[]
  updated: string
  crumbs: Crumb[]
}) {
  return (
    <>
      <section className="border-b border-line bg-surface">
        <Container className="py-[var(--space-section-compact)]">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 max-w-3xl">
            <h1 className="text-h1 font-semibold text-ink">{title}</h1>
            <p className="mt-5 text-lead text-muted">{intro}</p>
            <p className="mt-6 flex items-center gap-2 text-sm text-muted">
              <Icon name="calendar" className="size-4 text-accent" />
              Last updated {formatDate(updated)}
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-[var(--space-section-default)]">
        <div className="grid gap-14 lg:grid-cols-[16rem_1fr] lg:gap-16">
          {/* Contents */}
          <aside>
            <div className="lg:sticky lg:top-24">
              <h2 className="eyebrow text-ink">
                Contents
              </h2>
              <nav aria-label="Section contents" className="mt-4">
                <ol className="space-y-2.5 border-l border-line">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="-ml-px block border-l border-transparent pl-4 text-sm leading-snug text-muted transition-colors hover:border-accent hover:text-accent"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          {/* Body */}
          <div className="max-w-[46rem] min-w-0">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 border-b border-line pb-10 pt-10 first:pt-0 last:border-0"
              >
                <h2 className="text-h3 font-semibold text-ink">
                  {section.heading}
                </h2>

                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="mt-4 text-[0.9375rem] leading-[1.6] text-muted"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.list ? (
                  <ul className="mt-5 space-y-3">
                    {section.list.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span className="text-[0.9375rem] leading-[1.6] text-muted">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            {/* Contact block */}
            <div className="mt-[var(--space-block)] rounded-[var(--radius-card)] border border-line bg-surface p-[var(--space-card-feature)]">
              <h2 className="font-semibold text-ink">Contact us about this</h2>
              <p className="mt-3 text-[0.9375rem] leading-[1.6] text-muted">
                Questions about this document, or a request relating to your
                personal information, can go to the address below and we will
                respond within the period required by applicable law.
              </p>
              <address className="mt-5 space-y-1.5 not-italic text-[0.9375rem] text-muted">
                <p className="font-medium text-ink">{site.legalName}</p>
                <p>{site.address.street}</p>
                <p>
                  {site.address.city}, {site.address.region}{' '}
                  {site.address.postalCode}
                </p>
                <p>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="rounded font-medium text-accent underline-offset-4 hover:underline"
                  >
                    {site.contact.email}
                  </a>
                </p>
              </address>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-accent hover:text-accent-700"
              >
                Go to the contact page
                <Icon name="arrow-right" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </>
  )
}
