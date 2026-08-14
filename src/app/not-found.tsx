import Link from 'next/link'

import { ButtonLink } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Container } from '@/components/ui/Section'

const suggestions = [
  { href: '/services', label: 'All services', icon: 'layers' },
  { href: '/services/it-training-placement', label: 'IT Training & Placement', icon: 'cap' },
  { href: '/industries', label: 'Industries', icon: 'building' },
  { href: '/blog', label: 'Blog', icon: 'file' },
  { href: '/careers', label: 'Careers', icon: 'briefcase' },
  { href: '/contact', label: 'Contact', icon: 'mail' },
] as const

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col justify-center py-20">
      <div className="max-w-2xl">
        <p className="font-mono text-sm font-medium tracking-[0.14em] text-accent">
          ERROR 404
        </p>
        <h1 className="mt-5 text-h1 font-semibold text-ink">
          That page does not exist
        </h1>
        <p className="mt-5 text-lead text-muted">
          The link may be out of date, or the address may have a typo. Here are
          the places people usually mean.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/" icon="arrow-right">
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </div>

      <nav aria-label="Suggested pages" className="mt-14">
        <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
          Popular destinations
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {suggestions.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex items-center gap-3 rounded-lg border border-line bg-base px-4 py-3 transition-colors hover:border-accent-200 hover:bg-accent-50"
              >
                <Icon name={item.icon} className="size-5 shrink-0 text-accent" />
                <span className="text-sm font-medium text-ink group-hover:text-accent-700">
                  {item.label}
                </span>
                <Icon
                  name="arrow-right"
                  className="ml-auto size-4 text-muted transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  )
}
