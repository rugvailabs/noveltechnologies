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
      <div className="mx-auto w-full max-w-[76rem] px-5 py-16 sm:px-8">
        {/* The link area carries four columns now, so it takes more of the
            width than it did with three. */}
        <div className="grid gap-12 lg:grid-cols-[0.95fr_2.55fr]">
          {/* Identity */}
          <div>
            {/* Full lockup here: the footer has the vertical room the header
                does not, and at 88px the wordmark actually resolves. */}
            <Link href="/" className="inline-block rounded-md">
              <Logo variant="lockup" height={88} />
            </Link>
            <p className="mt-5 max-w-sm text-[0.9375rem] leading-relaxed text-muted">
              {site.tagline} We train people into technology careers and help
              organisations modernise the systems they run on — held to the
              same engineering standard.
            </p>

            <ul className="mt-7 flex items-center gap-2">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-9 items-center justify-center rounded-lg border border-line bg-base text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon
                      name={social.icon}
                      className="size-4"
                      label={`${site.name} on ${social.label}`}
                    />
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
                <h2
                  id={`footer-${group.title}`}
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-ink"
                >
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="rounded-md text-sm text-muted transition-colors hover:text-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <h2
                id="footer-contact"
                className="text-xs font-semibold uppercase tracking-[0.12em] text-ink"
              >
                Contact
              </h2>
              <address
                aria-labelledby="footer-contact"
                className="mt-4 space-y-3 not-italic text-sm text-muted"
              >
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex items-start gap-2.5 rounded-md transition-colors hover:text-accent"
                >
                  <Icon
                    name="mail"
                    className="mt-0.5 size-4 shrink-0 text-accent"
                  />
                  {/* break-words, not break-all: the address should wrap at
                      the @ rather than mid-word. */}
                  <span className="break-words">{site.contact.email}</span>
                </a>
                <a
                  href={`tel:${site.contact.phoneHref}`}
                  className="flex items-start gap-2.5 rounded-md transition-colors hover:text-accent"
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
                  className="rounded-md text-sm text-muted transition-colors hover:text-accent"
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
