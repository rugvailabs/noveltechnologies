'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { Icon } from '@/components/ui/Icon'
import { serviceCategories, servicesByCategory } from '@/content/services'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

import { Logo } from './Logo'

/** Sits before the Services flyout, so Home reads as the first stop. */
const homeLink = { href: '/', label: 'Home' }

/** Rendered after the Services flyout, in order. */
const simpleLinks = [
  { href: '/industries', label: 'Industries' },
  { href: '/about', label: 'About' },
  { href: '/careers', label: 'Careers' },
  { href: '/blog', label: 'Blog' },
]

/** Shared so Home and the rest of the top-level links stay identical. */
const navLinkClass = (active: boolean) =>
  cn(
    'rounded-md px-3 py-2 text-[0.9375rem] font-medium transition-colors',
    active ? 'text-accent' : 'text-ink hover:text-accent',
  )

export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const servicesRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  // Route change closes everything — otherwise the flyout survives navigation.
  // Adjusted during render rather than in an effect: React re-runs this
  // component before committing, so the menus never paint in the open state
  // on the new route. An effect here would cause a visible cascading render.
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMenuOpen(false)
    setServicesOpen(false)
  }

  // Lock background scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape closes the flyout and returns focus to its trigger.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (servicesOpen) {
        setServicesOpen(false)
        servicesRef.current?.querySelector('button')?.focus()
      }
      setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [servicesOpen])

  // Pointer leaves the flyout region: close after a short grace period so a
  // diagonal mouse path to the panel doesn't dismiss it.
  function scheduleClose() {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setServicesOpen(false), 180)
  }

  function cancelClose() {
    clearTimeout(closeTimer.current)
  }

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    // The drawer is a SIBLING of <header>, not a child. `backdrop-blur` on the
    // header sets `backdrop-filter`, which makes that element a containing
    // block for fixed-position descendants — nesting the drawer inside would
    // resolve its `top-16 bottom-0` against the 64px header instead of the
    // viewport, collapsing it to ~1px tall and silently breaking mobile nav.
    <>
      <header
        className={cn(
          'sticky top-0 z-50 border-b bg-base/85 backdrop-blur-md transition-[border-color,box-shadow] duration-300',
          scrolled
            ? 'border-line shadow-[0_1px_3px_rgba(10,21,38,0.05)]'
            : 'border-transparent',
        )}
      >
        {/* Three zones on desktop: brand | nav | actions.
            `1fr auto 1fr` rather than flex + justify-between, because the nav
            has to be centred on the HEADER, not on the space left over. With
            flex, the nav's position is a function of how wide the logo and the
            CTA happen to be — swap the logo variant or lengthen the phone
            number and the "centre" drifts. Equal 1fr rails pin it regardless.
            Below lg the nav is hidden, so it falls back to flex: logo left,
            menu button right. */}
        <div className="mx-auto flex h-16 w-full max-w-[76rem] items-center justify-between gap-6 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <div className="flex min-w-0 items-center lg:justify-self-start">
            <Link
              href="/"
              className="shrink-0 rounded-md"
              aria-label={`${site.name} — home`}
            >
              <Logo height={44} priority />
            </Link>
          </div>

          {/* ---------------- Desktop navigation ---------------- */}
          <nav
            aria-label="Main"
            className="hidden items-center justify-center gap-1 lg:flex"
          >
              <Link
                href={homeLink.href}
                aria-current={isActive(homeLink.href) ? 'page' : undefined}
                className={navLinkClass(isActive(homeLink.href))}
              >
                {homeLink.label}
              </Link>

              {/* Deliberately NOT `relative`. The flyout is ~992px wide; if it
                  anchors to this trigger it centres on the Services button and
                  runs off the left edge at 1024px (measured: -106px, clipped
                  and unreachable). With no positioned ancestor here it resolves
                  against <header> instead — which is sticky, so it is the
                  containing block — and centres on the page at every width.
                  It stays a DOM child so moving the pointer into the panel
                  never fires this element's mouseleave. */}
              <div
                ref={servicesRef}
                onMouseEnter={() => {
                  cancelClose()
                  setServicesOpen(true)
                }}
                onMouseLeave={scheduleClose}
              >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((v) => !v)}
              className={cn(
                'flex items-center gap-1.5 rounded-md px-3 py-2 text-[0.9375rem] font-medium transition-colors',
                isActive('/services')
                  ? 'text-accent'
                  : 'text-ink hover:text-accent',
              )}
            >
              Services
              <Icon
                name="chevron-down"
                className={cn(
                  'size-4 transition-transform duration-200',
                  servicesOpen && 'rotate-180',
                )}
              />
            </button>

            {servicesOpen ? (
              <div
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
                className="absolute left-1/2 top-full z-50 w-[62rem] max-w-[calc(100vw-2.5rem)] -translate-x-1/2 pt-2"
              >
                <div className="animate-rise overflow-hidden rounded-[var(--radius-card)] border border-line bg-base shadow-[var(--shadow-lift)]">
                  <div className="grid grid-cols-3 gap-px bg-line">
                    {serviceCategories.map((category) => (
                      <div key={category.id} className="bg-base p-6">
                        <div className="flex items-center gap-2">
                          <Icon
                            name={category.icon}
                            className="size-4 text-accent"
                          />
                          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                            {category.audience === 'individuals'
                              ? 'For individuals'
                              : 'For enterprises'}
                          </p>
                        </div>
                        <p className="mt-3 text-sm font-semibold text-ink">
                          {category.label}
                        </p>
                        <ul className="mt-4 space-y-1">
                          {servicesByCategory(category.id).map((service) => (
                            <li key={service.slug}>
                              <Link
                                href={`/services/${service.slug}`}
                                className="group flex gap-3 rounded-lg p-2.5 transition-colors hover:bg-surface"
                              >
                                <Icon
                                  name={service.icon}
                                  className="mt-0.5 size-[1.125rem] text-muted transition-colors group-hover:text-accent"
                                />
                                <span>
                                  <span className="block text-sm font-medium text-ink group-hover:text-accent">
                                    {service.navLabel}
                                  </span>
                                  <span className="mt-0.5 block text-xs leading-snug text-muted">
                                    {service.summary.length > 78
                                      ? `${service.summary.slice(0, 78).trimEnd()}…`
                                      : service.summary}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-line bg-surface px-6 py-3.5">
                    <p className="text-sm text-muted">
                      Not sure which side you need? Most conversations start
                      with a question, not a service.
                    </p>
                    <Link
                      href="/services"
                      className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-700"
                    >
                      All services
                      <Icon name="arrow-right" className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

              {simpleLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={navLinkClass(isActive(link.href))}
                >
                  {link.label}
                </Link>
              ))}
          </nav>

          {/* Actions. The phone number is hidden below xl so the nav never
              has to compete with it for width at 1024–1279px. */}
          <div className="hidden shrink-0 items-center gap-4 lg:flex lg:justify-self-end">
            <a
              href={`tel:${site.contact.phoneHref}`}
              className="hidden rounded-md text-sm font-medium text-muted transition-colors hover:text-accent xl:inline"
            >
              {site.contact.phone}
            </a>
            <Link
              href="/contact"
              className="brand-gradient-cta cta-sweep group relative isolate inline-flex h-10 items-center gap-2 overflow-hidden rounded-lg px-4 text-sm font-semibold text-white after:absolute after:inset-0 after:-z-10 after:bg-deep after:opacity-0 after:transition-opacity hover:after:opacity-25"
            >
              Contact us
              <Icon
                name="arrow-right"
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* ---------------- Mobile trigger ---------------- */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-line-strong hover:bg-surface lg:hidden"
          >
            <Icon
              name={menuOpen ? 'close' : 'menu'}
              className="size-5"
              label={menuOpen ? 'Close menu' : 'Open menu'}
            />
          </button>
        </div>
      </header>

      {/* ---------------- Mobile drawer ---------------- */}
      {menuOpen ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain border-t border-line bg-base lg:hidden"
        >
          <nav aria-label="Mobile" className="px-5 pb-28 pt-6 sm:px-8">
            {/* Home sits above the service groups — it is the shortest path
                back, and burying it under three category blocks would mean
                scrolling to reach the most obvious destination. */}
            <Link
              href={homeLink.href}
              aria-current={isActive(homeLink.href) ? 'page' : undefined}
              className={cn(
                'mb-6 block border-b border-line pb-5 text-base font-medium',
                isActive(homeLink.href) ? 'text-accent' : 'text-ink',
              )}
            >
              {homeLink.label}
            </Link>

            {serviceCategories.map((category) => (
              <div key={category.id} className="mb-7">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                  {category.audience === 'individuals'
                    ? 'For individuals'
                    : 'For enterprises'}
                </p>
                <p className="mb-3 text-sm font-semibold text-ink">
                  {category.label}
                </p>
                <ul className="space-y-0.5 border-l border-line pl-3">
                  {servicesByCategory(category.id).map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="flex items-center gap-3 rounded-md py-2.5 text-[0.9375rem] text-ink"
                      >
                        <Icon
                          name={service.icon}
                          className="size-[1.125rem] text-muted"
                        />
                        {service.navLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <ul className="mb-8 space-y-0.5 border-t border-line pt-5">
              <li>
                <Link
                  href="/services"
                  className="block py-2.5 text-base font-medium text-ink"
                >
                  All services
                </Link>
              </li>
              {simpleLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={cn(
                      'block py-2.5 text-base font-medium',
                      isActive(link.href) ? 'text-accent' : 'text-ink',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="space-y-3">
              <Link
                href="/contact"
                className="brand-gradient-cta flex h-12 items-center justify-center gap-2 rounded-lg text-[0.9375rem] font-semibold text-white"
              >
                Contact us
                <Icon name="arrow-right" className="size-4" />
              </Link>
              <a
                href={`tel:${site.contact.phoneHref}`}
                className="flex h-12 items-center justify-center gap-2 rounded-lg border border-line-strong text-[0.9375rem] font-semibold text-ink"
              >
                <Icon name="phone" className="size-4 text-accent" />
                {site.contact.phone}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  )
}
