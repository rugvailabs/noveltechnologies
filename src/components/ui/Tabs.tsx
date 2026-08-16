'use client'

import { useEffect, useId, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

import { Container } from './Section'

export type TabItem = {
  id: string
  label: string
  /** Short qualifier shown under the label on wider screens. */
  hint?: string
  content: React.ReactNode
}

/**
 * WAI-ARIA tabs with manual activation.
 *
 * Manual (rather than automatic) activation is the right call here: the
 * Careers panels are large, and moving focus through tabs shouldn't swap a
 * screenful of content on every arrow press. Arrow keys move focus, Enter or
 * Space activates.
 *
 * Every panel is rendered into the DOM and inactive ones are hidden with the
 * `hidden` attribute, rather than being conditionally mounted. That keeps all
 * panel content in the prerendered HTML — so search engines and readers
 * without JavaScript get the full page — at the cost of a slightly larger
 * document, which is the right trade for content this size.
 *
 * The tab list is wrapped in a Container but the panels are not, so panel
 * content can render its own full-bleed <Section> bands. Constraining the
 * panels is what forced Careers into a single 3,500px block.
 */
export function Tabs({
  items,
  defaultTab,
  /**
   * Query key that can preselect a tab (e.g. `?tab=placement`), applied after
   * hydration. See the effect below for why this is not read during render.
   */
  paramKey,
  className,
}: {
  items: TabItem[]
  defaultTab?: string
  paramKey?: string
  className?: string
}) {
  const baseId = useId()
  const initial =
    defaultTab && items.some((i) => i.id === defaultTab)
      ? defaultTab
      : (items[0]?.id ?? '')

  // Selection and roving-focus position are held together: they move as a
  // pair on click and on deep link, and diverge only while arrowing through
  // the tab list under manual activation.
  const [tab, setTab] = useState({ active: initial, focused: initial })
  const { active, focused } = tab
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})

  const select = (id: string) => setTab({ active: id, focused: id })

  // Deep links like /careers?tab=placement are applied after mount rather
  // than during render.
  //
  // This page is statically prerendered, so the server has no access to the
  // query string; reading it during the first render would make the client's
  // hydration output disagree with the served HTML. The URL is external state
  // that only exists on the client, which is precisely the case an effect is
  // for — so the set-state-in-effect rule is suppressed deliberately here
  // rather than worked around. It runs once, and the resulting re-render swaps
  // one `hidden` attribute; both panels are already in the DOM.
  //
  useEffect(() => {
    if (!paramKey) return
    const requested = new URLSearchParams(window.location.search).get(paramKey)
    if (requested && items.some((i) => i.id === requested)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- see above
      setTab({ active: requested, focused: requested })
    }
    // `items` is a stable literal defined in the page component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramKey])

  function focusTab(id: string) {
    setTab((current) => ({ ...current, focused: id }))
    refs.current[id]?.focus()
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    const index = items.findIndex((i) => i.id === focused)
    if (index < 0) return

    let next: number | null = null
    switch (event.key) {
      case 'ArrowRight':
        next = (index + 1) % items.length
        break
      case 'ArrowLeft':
        next = (index - 1 + items.length) % items.length
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = items.length - 1
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        select(focused)
        return
      default:
        return
    }

    event.preventDefault()
    const target = items[next]
    if (target) focusTab(target.id)
  }

  return (
    <div className={className}>
      <Container className="py-[var(--space-section-compact)]">
        <div
          role="tablist"
          aria-label="Choose an audience"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {items.map((item) => {
            const selected = item.id === active
            return (
              <button
                key={item.id}
                ref={(el) => {
                  refs.current[item.id] = el
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${item.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${item.id}`}
                tabIndex={item.id === focused ? 0 : -1}
                onClick={() => select(item.id)}
                onKeyDown={onKeyDown}
                className={cn(
                  'rounded-[var(--radius-card)] border p-[var(--space-card)] text-left transition-all duration-300 ease-[var(--ease-out-quint)]',
                  selected
                    ? 'border-accent bg-accent-50 shadow-[var(--shadow-subtle)]'
                    : 'border-line bg-base hover:border-line-strong hover:bg-surface',
                )}
              >
                <span
                  className={cn(
                    'block font-semibold',
                    selected ? 'text-accent-700' : 'text-ink',
                  )}
                >
                  {item.label}
                </span>
                {item.hint ? (
                  <span className="mt-1 block text-sm text-muted">
                    {item.hint}
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>
      </Container>

      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${baseId}-panel-${item.id}`}
          aria-labelledby={`${baseId}-tab-${item.id}`}
          hidden={item.id !== active}
          tabIndex={0}
          className="focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
        >
          {item.content}
        </div>
      ))}
    </div>
  )
}
