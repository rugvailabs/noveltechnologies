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
        <details key={item.question} name={name} className="group">
          <summary
            className={cn(
              'flex cursor-pointer list-none items-start justify-between gap-6 py-5',
              'text-left font-semibold text-ink transition-colors hover:text-accent',
              '[&::-webkit-details-marker]:hidden',
            )}
          >
            <span className="text-[1.0625rem] leading-snug">
              {item.question}
            </span>
            <span
              className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-[transform,border-color,color] duration-300 group-open:rotate-45 group-open:border-accent group-open:text-accent"
              aria-hidden="true"
            >
              <Icon name="plus" className="size-3.5" strokeWidth={2} />
            </span>
          </summary>
          <div className="pb-6 pr-10 text-[0.9375rem] leading-relaxed text-muted">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  )
}
