import type { Metadata } from 'next'

import { ContactForm } from '@/components/sections/ContactForm'
import { PageHero } from '@/components/sections/PageHero'
import { BreadcrumbSchema, FaqSchema } from '@/components/seo/JsonLd'
import { Accordion } from '@/components/ui/Accordion'
import { Icon } from '@/components/ui/Icon'
import { Section, SectionHeading } from '@/components/ui/Section'
import { enterpriseFaqs, individualFaqs } from '@/content/faqs'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Talk to Novel Technologies. Admissions conversations for individuals considering training, and scoping conversations for organisations evaluating a delivery partner.',
  alternates: { canonical: '/contact' },
}

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Contact', href: '/contact' },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start with the question"
        description="Tell us what you are trying to do. We will route you to the right half of the business — and tell you if the answer is neither."
        crumbs={crumbs}
      />

      <Section tone="base" texture="glow" spacing="default">
        {/* min-w-0 on both columns: grid items default to min-width:auto, so
            without it the longest unbreakable content sets the track width. */}
        <div className="grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          {/* Form */}
          <div className="min-w-0">
            <SectionHeading
              eyebrow="Send a message"
              title="One form, both audiences"
              description="Your first answer routes the enquiry, so it reaches someone who can actually help rather than a general inbox."
            />
            <div className="mt-[var(--space-block)]">
              <ContactForm />
            </div>
          </div>

          {/* Direct details */}
          <aside className="min-w-0 space-y-5">
            <div className="rounded-[var(--radius-card)] border border-line bg-surface p-[var(--space-card)]">
              <h2 className="font-semibold text-ink">Prefer to go direct</h2>
              <ul className="mt-5 space-y-5">
                <ContactRow
                  icon="cap"
                  label="Training & admissions"
                  value={site.contact.trainingEmail}
                  href={`mailto:${site.contact.trainingEmail}`}
                />
                <ContactRow
                  icon="compass"
                  label="Enterprise enquiries"
                  value={site.contact.enterpriseEmail}
                  href={`mailto:${site.contact.enterpriseEmail}`}
                />
                <ContactRow
                  icon="briefcase"
                  label="Careers at Novel"
                  value={site.contact.careersEmail}
                  href={`mailto:${site.contact.careersEmail}`}
                />
                <ContactRow
                  icon="phone"
                  label="Phone"
                  value={site.contact.phone}
                  href={`tel:${site.contact.phoneHref}`}
                />
              </ul>
            </div>

            <div className="elev-flat rounded-[var(--radius-card)] bg-base p-[var(--space-card)]">
              <h2 className="font-semibold text-ink">Office</h2>
              <address className="mt-4 flex gap-3 not-italic text-[0.9375rem] leading-[1.6] text-muted">
                <Icon name="map-pin" className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.region}{' '}
                  {site.address.postalCode}
                  <br />
                  {site.address.country}
                </span>
              </address>
              <p className="mt-4 flex gap-3 text-[0.9375rem] text-muted">
                <Icon name="clock" className="mt-0.5 size-4 shrink-0 text-accent" />
                {site.contact.hours}
              </p>
            </div>

            <div className="rounded-[var(--radius-card)] border border-accent-100 bg-accent-50 p-[var(--space-card)]">
              <p className="flex items-center gap-2 text-sm font-semibold text-accent-800">
                <Icon name="clock" className="size-4" />
                Response time
              </p>
              <p className="mt-2.5 text-sm leading-[1.5] text-ink-soft">
                We reply to every enquiry within one business day. Enquiries
                arriving over a weekend are answered on Monday morning.
              </p>
            </div>
          </aside>
        </div>
      </Section>

      {/* FAQs — split by audience */}
      <Section
        tone="surface"
        texture="grid"
        spacing="default"
        ariaLabelledby="contact-faq-heading"
      >
        <SectionHeading
          id="contact-faq-heading"
          eyebrow="Before you write"
          title="Questions we are asked most"
          description="Split by audience, because the two sides of the business get asked very different things."
        />

        <div className="mt-[var(--space-block)] grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="flex items-center gap-2.5 text-h3 font-semibold text-ink">
              <Icon name="cap" className="size-5 text-accent" />
              For individuals
            </h3>
            <Accordion items={individualFaqs} name="faq-individuals" className="mt-6" />
          </div>

          <div>
            <h3 className="flex items-center gap-2.5 text-h3 font-semibold text-ink">
              <Icon name="compass" className="size-5 text-accent" />
              For organisations
            </h3>
            <Accordion items={enterpriseFaqs} name="faq-enterprise" className="mt-6" />
          </div>
        </div>
      </Section>

      <FaqSchema items={[...individualFaqs, ...enterpriseFaqs]} />
      <BreadcrumbSchema items={crumbs} />
    </>
  )
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: 'cap' | 'compass' | 'briefcase' | 'phone'
  label: string
  value: string
  href: string
}) {
  return (
    <li className="flex gap-3.5">
      <span
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-base text-accent ring-1 ring-inset ring-line"
        aria-hidden="true"
      >
        <Icon name={icon} className="size-[1.125rem]" />
      </span>
      <span className="min-w-0">
        <span className="block eyebrow text-muted">
          {label}
        </span>
        {/* These are email addresses, so truncating would hide the domain.
            `overflow-wrap: anywhere` rather than Tailwind's `break-words`
            (= break-word): only `anywhere` reduces the element's min-content
            width, which is what stops a long address forcing the grid track
            wider than the viewport. */}
        <a
          href={href}
          className="mt-0.5 block rounded text-[0.9375rem] font-medium text-ink transition-colors [overflow-wrap:anywhere] hover:text-accent"
        >
          {value}
        </a>
      </span>
    </li>
  )
}
