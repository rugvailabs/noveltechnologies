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
    'Novel Technologies builds technical capability two ways: instructor-led training for individuals entering tech, and consulting, cloud, software and AI services for enterprises modernising their business.',
  founded: 2014,

  contact: {
    email: 'hello@noveltechnologies.com',
    trainingEmail: 'admissions@noveltechnologies.com',
    enterpriseEmail: 'solutions@noveltechnologies.com',
    careersEmail: 'careers@noveltechnologies.com',
    // Real number, supplied by the client. `phoneHref` is the E.164 form the
    // tel: scheme expects — digits and a leading +, no punctuation — and it
    // must stay in step with the display form above it.
    phone: '(469) 927-5454',
    phoneHref: '+14699275454',
    // ET, not CT: the registered office is in Dover, Delaware.
    hours: 'Monday–Friday, 8:00 AM – 6:00 PM ET',
  },

  // Single source of truth for the postal address. The footer, the contact
  // page and the Organization JSON-LD all read from here, so this is the only
  // place it is written down.
  address: {
    street: '8 The Green, Ste A',
    city: 'Dover',
    region: 'DE',
    postalCode: '19901',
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
 * Default social-share card image.
 *
 * Exported rather than only set in the root layout because Next replaces the
 * whole `openGraph` object when a page defines its own — it does not merge
 * `images` in. Any page that sets `openGraph` must spread this in explicitly
 * or it ships without an og:image.
 *
 * INTERIM: 410×320, below the 1200×630 that LinkedIn, Slack and X expect.
 */
export const socialImage = {
  url: '/novel-tech-lockup.png',
  width: 410,
  height: 320,
  alt: `${site.name} logo`,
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
  { value: '3,400+', label: 'Professionals trained' },
  { value: '18', label: 'Maximum cohort size' },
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
      { label: 'IT Training', href: '/services/it-training' },
      { label: 'AI & GenAI Training', href: '/services/ai-genai-training' },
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
