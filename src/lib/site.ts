/**
 * Single source of truth for company identity, contact details and nav.
 *
 * Phone and postal address are real, supplied by the client.
 *
 * STILL PLACEHOLDER: the email addresses and every social handle below are
 * invented for the build and have not been verified. They are referenced by
 * the header, footer, contact page and the Organization JSON-LD `sameAs`, so
 * a wrong one is wrong in several places at once.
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
    // Real number, supplied by the client.
    //
    // The display form carries the +1 country code so the number is dialable
    // as written from outside the US — the site is read by people who are not
    // in North America, and "(469) 927-5454" alone is not enough to dial.
    // The `+` belongs in front of the country code, never in front of the area
    // code: "+(469)" would claim 469 is a country code, which it is not.
    //
    // `phoneHref` is the E.164 form the tel: scheme expects — digits and a
    // leading +, no punctuation — and it must stay in step with the display
    // form above it. Both now begin +1.
    phone: '+1 (469) 927-5454',
    phoneHref: '+14699275454',
    // ET, not CT: the mailing address is in Atlanta, Georgia.
    hours: 'Monday–Friday, 8:00 AM – 6:00 PM ET',
  },

  // Single source of truth for the postal address. The footer, the contact
  // page and the Organization JSON-LD all read from here, so this is the only
  // place it is written down.
  address: {
    street: '1870 The Exchange SE, Ste 220 #255212',
    city: 'Atlanta',
    region: 'GA',
    postalCode: '30339',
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
/**
 * WhatsApp deep link for the floating contact button.
 *
 * Derived from `phoneHref` rather than written out again, so the two cannot
 * drift apart. wa.me wants E.164 with the leading '+' stripped.
 *
 * UNVERIFIED ASSUMPTION: this presumes the office line is reachable on
 * WhatsApp. If it is a landline, or a number with no WhatsApp account, the
 * button opens a conversation that never gets read — which is worse than not
 * offering the channel. Point it at the correct number if that is the case.
 */
export const whatsappHref = `https://wa.me/${site.contact.phoneHref.replace(/\D/g, '')}`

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
