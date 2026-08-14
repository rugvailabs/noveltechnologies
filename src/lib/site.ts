/**
 * Single source of truth for company identity, contact details and nav.
 *
 * PLACEHOLDER VALUES: phone, address, email and social handles below are
 * invented for the build. Replace them with the real details before launch —
 * they are referenced by the footer, contact page, and Organization JSON-LD.
 */

export const site = {
  name: 'Novel Technologies',
  legalName: 'Novel Technologies LLC',
  shortName: 'Novel',
  /** Used for canonical URLs, sitemap and Open Graph. Update on launch. */
  url: 'https://www.noveltechnologies.com',
  tagline: 'One standard of technical excellence. Two ways in.',
  description:
    'Novel Technologies builds technical capability two ways: mentor-led training and placement for individuals entering tech, and consulting, cloud, software and AI services for enterprises modernising their business.',
  founded: 2014,

  contact: {
    email: 'hello@noveltechnologies.com',
    trainingEmail: 'admissions@noveltechnologies.com',
    enterpriseEmail: 'solutions@noveltechnologies.com',
    careersEmail: 'careers@noveltechnologies.com',
    // Not merely invented — 555-01XX is the reserved fictional-number range,
    // so this is recognisable as fake to anyone who checks. Highest-priority
    // replacement of the placeholders in this file.
    phone: '+1 (972) 555-0180',
    phoneHref: '+19725550180',
    hours: 'Monday–Friday, 8:00 AM – 6:00 PM CT',
  },

  address: {
    street: '4514 Cole Avenue, Suite 600',
    city: 'Dallas',
    region: 'TX',
    postalCode: '75205',
    country: 'USA',
  },

  social: {
    linkedin: 'https://www.linkedin.com/company/novel-technologies',
    x: 'https://x.com/noveltech',
    github: 'https://github.com/noveltechnologies',
    youtube: 'https://www.youtube.com/@noveltechnologies',
  },
} as const

/**
 * Proof points shown on the home page and reused in About. Figures are
 * illustrative placeholders — swap for audited numbers before launch.
 *
 * The years figure is derived from `founded` rather than written out: it was
 * hardcoded as '11 yrs' and had been wrong since January. Note that these
 * pages are statically prerendered, so this resolves at BUILD time — it stays
 * correct as long as the site is rebuilt at least once a year.
 */
const yearsOperating = new Date().getFullYear() - site.founded

export const stats = [
  { value: '3,400+', label: 'Professionals trained and placed' },
  { value: '87%', label: 'Placement rate within 6 months' },
  { value: '140+', label: 'Enterprise engagements delivered' },
  { value: `${yearsOperating} yrs`, label: `Operating since ${site.founded}` },
] as const

export type NavLink = {
  label: string
  href: string
  description?: string
}

export type NavGroup = {
  label: string
  href?: string
  /** Audience this group speaks to — drives the two-column mega menu. */
  audience?: 'individuals' | 'enterprises'
  links?: NavLink[]
}

export const mainNav: NavGroup[] = [
  {
    label: 'Services',
    href: '/services',
    links: [],
  },
  { label: 'Industries', href: '/industries' },
  { label: 'About', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Blog', href: '/blog' },
]

/** Column and link order mirrors the service hierarchy in content/services.ts. */
export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: 'For enterprises',
    links: [
      { label: 'IT Consulting', href: '/services/it-consulting' },
      { label: 'Data, AI & Analytics', href: '/services/data-ai-analytics' },
      { label: 'Enterprise Software Development', href: '/services/enterprise-software-development' },
      { label: 'Cloud & Infrastructure', href: '/services/cloud-infrastructure' },
      { label: 'Digital Transformation', href: '/services/digital-transformation' },
      { label: 'Workforce Solutions', href: '/services/workforce-solutions' },
    ],
  },
  {
    title: 'For individuals',
    links: [
      { label: 'IT Training & Placement', href: '/services/it-training-placement' },
      { label: 'AI & GenAI Training', href: '/services/ai-genai-training' },
      { label: 'Placement opportunities', href: '/careers?tab=placement' },
      { label: 'Career advice', href: '/blog/category/career' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Industries', href: '/industries' },
      { label: 'Careers', href: '/careers' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

export const legalNav: NavLink[] = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
]
