'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { Icon } from '@/components/ui/Icon'
import { LinkedInMark } from '@/components/ui/LinkedInMark'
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

/**
 * Shared so Home and the rest of the top-level links stay identical.
 *
 * `h-11` (44px) rather than `py-2` (39px measured): these are standalone
 * controls, and the site claims accessibility on several pages. 44×44 is the
 * AAA target size — AA only asks for 24×24, which the old padding already
 * cleared — but it costs nothing here because the header row is 80px tall.
 * The hover wash makes the enlarged hit area visible rather than invisible.
 */
const navLinkClass = (active: boolean) =>
  cn(
    'inline-flex h-11 items-center rounded-lg px-3 text-[0.9375rem] font-medium',
    'transition-colors duration-[var(--duration-hover)] ease-[var(--ease-out-quint)]',
    active ? 'text-accent' : 'text-ink hover:bg-accent-50 hover:text-accent',
  )

export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const servicesRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const panelRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const wasMenuOpen = useRef(false)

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

  /*
   * Focus management for the mobile drawer.
   *
   * The panel is a modal dialog: it covers the page and locks scroll, so focus
   * has to go into it on open, come back to the trigger on close, and stay
   * inside while it is open. Without this, tabbing walks straight out of the
   * open drawer into the page behind it, which a screen-reader or keyboard
   * user cannot see.
   */
  useEffect(() => {
    if (!menuOpen) return
    const panel = panelRef.current
    if (!panel) return

    // The panel takes focus rather than its first link, so the dialog's
    // accessible name is announced before its contents.
    panel.focus()

    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Tab' || !panel) return
      const items = Array.from(
        panel.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((el) => el.offsetParent !== null)
      if (items.length === 0) return

      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement

      if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    panel.addEventListener('keydown', onKeyDown)
    return () => panel.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  // Return focus to the trigger when the drawer closes — but only if it was
  // actually open, so this never steals focus on first render.
  useEffect(() => {
    if (wasMenuOpen.current && !menuOpen) menuButtonRef.current?.focus()
    wasMenuOpen.current = menuOpen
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
    // resolve its `top-20 bottom-0` against the 80px header instead of the
    // viewport, collapsing it to ~1px tall and silently breaking mobile nav.
    <>
      <header
        className={cn(
          'sticky top-0 z-50 border-b bg-base/85 backdrop-blur-md transition-[border-color,box-shadow]',
          // The resting rung of the elevation ladder rather than a fourth
          // hand-written shadow: once the header is over content it is a
          // surface sitting on the page, which is what `subtle` describes.
          scrolled
            ? 'border-line shadow-[var(--shadow-subtle)]'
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
        <div className="mx-auto flex h-20 w-full max-w-[76rem] items-center justify-between gap-6 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* The full lockup, which is why this row is 80px rather than the
              64px it used to be.

              The lockup is a STACKED logo — mark above the words, 410×320 —
              so height is the only lever on legibility and it buys very
              little. At 44px in the old row "NOVEL" was marginal and
              "TECHNOLOGIES INC" was a grey smear. 52px in an 80px row is where
              the wordmark reads; the sub-line is present but small, and the
              footer still carries it at 88px where both lines resolve.

              52 rather than 56: clear space is 0.25 × the rendered height, so
              a 52px logo needs 13px on every side. An 80px row leaves exactly
              14px above and below, and the row's `gap-6` gives 24px across to
              the nav. At 56px the vertical clearance drops to 12px and breaks
              the rule this component enforces everywhere else. */}
          <div className="flex min-w-0 items-center lg:justify-self-start">
            <Link
              href="/"
              className="inline-flex shrink-0 items-center rounded-md"
              aria-label={`${site.name} — home`}
            >
              <Logo variant="lockup" height={52} priority />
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
                'inline-flex h-11 items-center gap-1.5 rounded-lg px-3 text-[0.9375rem] font-medium',
                'transition-colors duration-[var(--duration-hover)] ease-[var(--ease-out-quint)]',
                isActive('/services')
                  ? 'text-accent'
                  : 'text-ink hover:bg-accent-50 hover:text-accent',
              )}
            >
              Services
              <Icon
                name="chevron-down"
                className={cn(
                  'size-4 transition-transform duration-[var(--duration-hover)] ease-[var(--ease-out-quint)]',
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
                {/* `elev-floating` — the top rung of the ladder, which only
                    menus and the mobile drawer are allowed to use. */}
                <div className="elev-floating animate-rise overflow-hidden rounded-[var(--radius-card)] bg-base">
                  <div className="grid grid-cols-3 gap-px bg-line">
                    {serviceCategories.map((category) => (
                      <div key={category.id} className="bg-base p-[var(--space-card)]">
                        <div className="flex items-center gap-2">
                          <Icon
                            name={category.icon}
                            className="size-4 text-accent"
                          />
                          <p className="eyebrow text-accent">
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
                                className="group flex gap-3 rounded-lg p-2.5 transition-colors duration-[var(--duration-hover)] ease-[var(--ease-out-quint)] hover:bg-accent-50"
                              >
                                <Icon
                                  name={service.icon}
                                  className="mt-0.5 size-[1.125rem] text-muted transition-colors duration-[var(--duration-hover)] group-hover:text-accent"
                                />
                                <span>
                                  <span className="block text-sm font-medium text-ink group-hover:text-accent">
                                    {service.title}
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

              {/* LinkedIn lives in the nav track, not the actions track, and
                  that is load-bearing. The actions rail is a 1fr column in the
                  `1fr auto 1fr` grid above: at the 1216px container it gets
                  ~305px, and the phone, an icon and the CTA come to 332px. A
                  1fr track cannot shrink below its content, so the rail grew,
                  the opposite rail shrank to 278px, and the nav stopped being
                  centred on the header — the exact failure that grid was
                  chosen to prevent.

                  The nav track is `auto`, so it absorbs the icon and both
                  rails stay equal. Icon-only, so the accessible name carries
                  the destination and the fact that it leaves the site. */}
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.name} on LinkedIn (opens in a new tab)`}
                // No hover colour change: the mark carries its own brand
                // colours and cannot inherit `currentColor`. The affordance is
                // the wash behind it and a slight lift instead.
                className="ml-1 inline-flex size-11 items-center justify-center rounded-lg transition-[background-color,transform] duration-[var(--duration-hover)] ease-[var(--ease-out-quint)] hover:bg-accent-50 hover:-translate-y-px"
              >
                <LinkedInMark className="size-[1.375rem]" />
              </a>
          </nav>

          {/* Actions. The phone number is hidden below xl so the nav never
              has to compete with it for width at 1024–1279px. */}
          <div className="hidden shrink-0 items-center gap-4 lg:flex lg:justify-self-end">
            <a
              href={`tel:${site.contact.phoneHref}`}
              // No horizontal padding, and never wraps. The actions rail is a
              // 1fr track in a `1fr auto 1fr` grid, so it is capped at whatever
              // is left after the centred nav — 305px at 1366. Adding the
              // LinkedIn icon took the contents to 306px, and both this number
              // and the CTA broke onto two lines. Dropping the redundant px-2
              // on a text link buys 16px and puts the row back inside the rail.
              className="hidden h-11 items-center whitespace-nowrap rounded-lg text-sm font-medium text-muted transition-colors duration-[var(--duration-hover)] ease-[var(--ease-out-quint)] hover:text-accent xl:inline-flex"
            >
              {site.contact.phone}
            </a>
            <Link
              href="/contact"
              className="brand-gradient-cta cta-sweep group relative isolate inline-flex h-11 items-center gap-2 overflow-hidden whitespace-nowrap rounded-lg px-4 text-sm font-semibold text-white after:absolute after:inset-0 after:-z-10 after:bg-deep after:opacity-0 after:transition-opacity after:duration-[var(--duration-hover)] hover:after:opacity-25"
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
            ref={menuButtonRef}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-line text-ink transition-colors duration-[var(--duration-hover)] ease-[var(--ease-out-quint)] hover:border-line-strong hover:bg-surface lg:hidden"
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
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          // Focusable so focus can be moved onto the dialog itself on open,
          // which is what makes the name announce before the contents.
          tabIndex={-1}
          className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto overscroll-contain border-t border-line bg-base outline-none lg:hidden"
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
                <p className="eyebrow mb-1 text-accent">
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
                        className="flex min-h-11 items-center gap-3 rounded-md text-[0.9375rem] text-ink"
                      >
                        <Icon
                          name={service.icon}
                          className="size-[1.125rem] text-muted"
                        />
                        {service.title}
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
                  className="flex min-h-11 items-center text-base font-medium text-ink"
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
                      'flex min-h-11 items-center text-base font-medium',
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
              {/* The desktop header shows LinkedIn as an icon; at this width
                  there is room for the label, and an unlabelled icon in a
                  stacked drawer reads as decoration. */}
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center justify-center gap-2 rounded-lg border border-line-strong text-[0.9375rem] font-semibold text-ink"
              >
                <LinkedInMark className="size-5" />
                LinkedIn
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  )
}
