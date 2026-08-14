import type { Metadata } from 'next'

import { LegalPage } from '@/components/sections/LegalPage'
import { BreadcrumbSchema } from '@/components/seo/JsonLd'
import { legalUpdated, termsSections } from '@/content/legal'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms governing use of the Novel Technologies website, including intellectual property, accuracy of published outcomes, disclaimers and governing law.',
  alternates: { canonical: '/terms' },
  robots: { index: true, follow: true },
}

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Terms & Conditions', href: '/terms' },
]

export default function TermsPage() {
  return (
    <>
      <LegalPage
        title="Terms & Conditions"
        intro="These terms govern your use of this website. Our training programmes, consulting engagements and staffing services are governed by separate written agreements, which take precedence where they conflict."
        sections={termsSections}
        updated={legalUpdated}
        crumbs={crumbs}
      />
      <BreadcrumbSchema items={crumbs} />
    </>
  )
}
