import Link from 'next/link'

import { Icon, type IconName } from '@/components/ui/Icon'
import { footerNav, legalNav, site } from '@/lib/site'

import { Logo } from './Logo'

const socials: { href: string; icon: IconName; label: string }[] = [
  { href: site.social.linkedin, icon: 'linkedin', label: 'LinkedIn' },
  { href: site.social.x, icon: 'x', label: 'X' },
  { href: site.social.github, icon: 'github', label: 'GitHub' },
  { href: site.social.youtube, icon: 'youtube', label: 'YouTube' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-surface">
      {/* The default section rhythm, not a hardcoded py-16 — the footer is a
          band like any other and should breathe with the rest of the page. */}
      <div className="mx-auto w-full max-w-[76rem] px-5 py-[var(--space-section-default)] sm:px-8">
        {/* The link area carries four columns now, so it takes more of the
            width than it did with three. */}
        <div className="grid gap-12 lg:grid-cols-[0.95fr_2.55fr]">
          {/* Identity */}
          <div>
            {/* Full lockup here: the footer has the vertical room the header
                does not, and at 88px the wordmark resolves — comfortably above
                the 72px floor the Logo component now enforces. Clear space is
                0.25 × 88px = 22px, so the paragraph below sits at mt-6 (24px)
                rather than the mt-5 it used to. */}
            <Link href="/" className="inline-block rounded-md">
              <Logo variant="lockup" height={88} />
            </Link>
            <p className="measure-prose mt-6 text-[0.9375rem] leading-[1.6] text-muted">
              {site.tagline} We train people into technology careers and help
              organisations modernise the systems they run on — held to the
              same engineering standard.
            </p>

            <ul className="mt-7 flex items-center gap-2">
              {socials.map((social) => (
                <li key={social.label}>
                  {/* The name goes on the anchor, not on the SVG inside it.
                      An aria-label on a nested <svg role="img"> is honoured
                      inconsistently, and automated checks read the link as
                      unnamed. With the anchor labelled, the icon reverts to
                      decorative so nothing is announced twice. */}
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${social.label}`}
                    // size-11 (44px), up from size-9 (36px). A standalone icon
                    // control with no text label has nothing else to aim at.
                    className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-base text-muted transition-colors duration-[var(--duration-hover)] ease-[var(--ease-out-quint)] hover:border-accent hover:bg-accent-50 hover:text-accent"
                  >
                    <Icon name={social.icon} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns, plus Contact as a peer column. The address used to
              sit under the identity paragraph, where it read as a caption on
              the logo rather than as a way to reach anyone. */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {footerNav.map((group) => (
              <nav key={group.title} aria-labelledby={`footer-${group.title}`}>
                {/* Not a heading. These were <h2>, the same rank as the page's
                    own sections, so the document outline read footer navigation
                    as peer content. The nav still gets its accessible name from
                    aria-labelledby, so nothing is lost by dropping the rank. */}
                <p
                  id={`footer-${group.title}`}
                  className="eyebrow text-ink"
                >
                  {group.title}
                </p>
                <ul className="mt-4">
                  {group.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="flex min-h-11 items-center rounded-md text-sm text-muted transition-colors duration-[var(--duration-hover)] ease-[var(--ease-out-quint)] hover:text-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <p
                id="footer-contact"
                className="eyebrow text-ink"
              >
                Contact
              </p>
              <address
                aria-labelledby="footer-contact"
                className="mt-4 space-y-3 not-italic text-sm text-muted"
              >
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex min-h-11 items-start gap-2.5 rounded-md transition-colors duration-[var(--duration-hover)] ease-[var(--ease-out-quint)] hover:text-accent"
                >
                  <Icon
                    name="mail"
                    className="mt-0.5 size-4 shrink-0 text-accent"
                  />
                  {/* break-words, not break-all: the address should wrap at
                      the @ rather than mid-word.

                      min-w-0 is what makes that work. As a flex item the span
                      defaults to `min-width: auto`, which floors it at
                      max-content — so it sized to the full address and pushed
                      65px past the footer at 1024px, where this column is at
                      its narrowest. Without the floor removed, overflow-wrap
                      is never consulted. */}
                  <span className="min-w-0 break-words">
                    {site.contact.email}
                  </span>
                </a>
                <a
                  href={`tel:${site.contact.phoneHref}`}
                  className="flex min-h-11 items-start gap-2.5 rounded-md transition-colors duration-[var(--duration-hover)] ease-[var(--ease-out-quint)] hover:text-accent"
                >
                  <Icon
                    name="phone"
                    className="mt-0.5 size-4 shrink-0 text-accent"
                  />
                  {site.contact.phone}
                </a>
                <p className="flex items-start gap-2.5">
                  <Icon
                    name="map-pin"
                    className="mt-0.5 size-4 shrink-0 text-accent"
                  />
                  <span>
                    {site.address.street}
                    <br />
                    {site.address.city}, {site.address.region}{' '}
                    {site.address.postalCode}
                  </span>
                </p>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            © {year} {site.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-11 items-center rounded-md text-sm text-muted transition-colors duration-[var(--duration-hover)] ease-[var(--ease-out-quint)] hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="rounded-md text-sm text-muted transition-colors hover:text-accent"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
