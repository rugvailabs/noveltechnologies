import type { Metadata } from 'next'

import { LegalPage } from '@/components/sections/LegalPage'
import { BreadcrumbSchema } from '@/components/seo/JsonLd'
import { legalUpdated, privacySections } from '@/content/legal'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Novel Technologies collects, uses, shares and protects personal information — including specific commitments about candidate and training participant data.',
  alternates: { canonical: '/privacy' },
  robots: { index: true, follow: true },
}

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Privacy Policy', href: '/privacy' },
]

export default function PrivacyPage() {
  return (
    <>
      <LegalPage
        title="Privacy Policy"
        intro="What we collect, why we collect it, and the choices you have. We collect the minimum needed to deliver a service or answer an enquiry, and we do not sell personal information."
        sections={privacySections}
        updated={legalUpdated}
        crumbs={crumbs}
      />
      <BreadcrumbSchema items={crumbs} />
    </>
  )
}
