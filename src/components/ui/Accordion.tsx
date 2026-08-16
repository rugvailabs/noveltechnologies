import { cn } from '@/lib/utils'

import { Icon } from './Icon'

export type FaqItem = {
  question: string
  answer: string
}

/**
 * Disclosure list built on native <details>/<summary>.
 *
 * Deliberately not a client component: the browser gives us correct
 * expand/collapse semantics, keyboard handling and in-page find-on-page
 * behaviour for free, and the FAQ then costs zero JavaScript.
 */
export function Accordion({
  items,
  className,
  name,
}: {
  items: FaqItem[]
  className?: string
  /**
   * Sharing a `name` makes the group mutually exclusive (accordion), where
   * supported. Omit for independently-toggling items.
   */
  name?: string
}) {
  return (
    <div className={cn('divide-y divide-line border-y border-line', className)}>
      {items.map((item) => (
        <details key={item.question} name={name} className="faq-item group">
          {/*
            The summary is the control, so it carries the whole hit area rather
            than just the text: 18px of vertical padding around a 1.0625rem
            line puts the row well past 44px tall, and the negative inline
            margin lets the hover wash bleed to the edges of the list without
            the text losing its alignment with everything above it.
          */}
          <summary
            className={cn(
              'flex cursor-pointer list-none items-start justify-between gap-6',
              '-mx-3 rounded-lg px-3 py-[1.125rem]',
              'text-left font-semibold text-ink',
              '[&::-webkit-details-marker]:hidden',
            )}
          >
            <span className="text-[1.0625rem] leading-[1.4]">
              {item.question}
            </span>
            {/* Open state is carried by shape AND fill — a rotation alone is
                only legible next to a closed sibling to compare against. */}
            <span
              className="faq-marker mt-px inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-line text-muted"
              aria-hidden="true"
            >
              <Icon name="plus" className="size-3.5" strokeWidth={2} />
            </span>
          </summary>
          <div className="pb-6 pr-10 text-[0.9375rem] leading-[1.6] text-muted">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  )
}
