import { site } from '@/lib/site'

/**
 * Structured data helpers.
 *
 * Each component emits a single JSON-LD graph node. They are rendered inside
 * server components so the markup is present in the initial HTML for crawlers
 * that do not execute JavaScript.
 */

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Content is authored in this repo, not user input. JSON.stringify plus
      // the `<` escape is sufficient to keep the script tag well-formed.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}

export function OrganizationSchema() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${site.url}/#organization`,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        description: site.description,
        // `foundingDate` removed. It emitted "2014" on every page — the same
        // fabricated operating history the About timeline carried, but in the
        // form search engines actually consume. Reinstate it only with a real
        // founding date.
        email: site.contact.email,
        // E.164, not the display form. Structured data is read by machines —
        // Google, voice assistants, CRM importers — and they want an
        // unambiguous dialable string, not "(469) 927-5454".
        telephone: site.contact.phoneHref,
        address: {
          '@type': 'PostalAddress',
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        sameAs: [
          site.social.linkedin,
          site.social.x,
          site.social.github,
          site.social.youtube,
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            email: site.contact.enterpriseEmail,
            telephone: site.contact.phoneHref,
            availableLanguage: ['English'],
          },
          {
            '@type': 'ContactPoint',
            contactType: 'admissions',
            email: site.contact.trainingEmail,
            availableLanguage: ['English'],
          },
        ],
      }}
    />
  )
}

export function ServiceSchema({
  name,
  description,
  slug,
}: {
  name: string
  description: string
  slug: string
}) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        name,
        description,
        url: `${site.url}/services/${slug}`,
        provider: { '@id': `${site.url}/#organization` },
        areaServed: { '@type': 'Country', name: 'United States' },
      }}
    />
  )
}

export function ArticleSchema({
  title,
  description,
  slug,
  published,
}: {
  title: string
  description: string
  slug: string
  published: string
}) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: title,
        description,
        url: `${site.url}/blog/${slug}`,
        datePublished: published,
        dateModified: published,
        // Authorship is credited to the organisation, not a Person. Emitting
        // `Person` for a name we cannot stand behind publishes a
        // machine-readable claim that a specific individual wrote this. When
        // real named authors exist, take the name as a prop again and switch
        // this back to Person.
        author: { '@id': `${site.url}/#organization` },
        publisher: { '@id': `${site.url}/#organization` },
        mainEntityOfPage: `${site.url}/blog/${slug}`,
      }}
    />
  )
}

export function FaqSchema({
  items,
}: {
  items: { question: string; answer: string }[]
}) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      }}
    />
  )
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; href: string }[]
}) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: `${site.url}${item.href}`,
        })),
      }}
    />
  )
}
