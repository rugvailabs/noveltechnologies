import { Badge } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import type { Testimonial } from '@/content/company'
import { initials } from '@/lib/utils'

/**
 * Quote grid. Avatars are initials on a tinted ground rather than stock
 * photography — an invented headshot next to an invented name would be a
 * fabricated person, and initials read as deliberate rather than missing.
 */
export function TestimonialGrid({
  items,
  reveal = false,
}: {
  items: Testimonial[]
  /**
   * Opt into scroll reveal. Off by default so any future use on a page
   * without the reveal system stays visible.
   */
  reveal?: boolean
}) {
  return (
    <ul
      className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      data-reveal-group={reveal ? '' : undefined}
    >
      {items.map((item) => (
        <li
          key={item.name}
          // min-w-0 is load-bearing: a grid item defaults to min-width:auto,
          // so without it the card refuses to shrink below its min-content
          // width and overflows the track on narrow viewports.
          className="flex min-w-0 flex-col rounded-[var(--radius-card)] border border-line bg-base p-6 shadow-[var(--shadow-subtle)]"
          data-reveal={reveal ? 'up' : undefined}
        >
          <Icon
            name="quote"
            className="size-7 text-accent-200"
            strokeWidth={1.25}
          />

          <blockquote className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">
            {item.quote}
          </blockquote>

          <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
            <span
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-50 text-sm font-semibold text-accent-700 ring-1 ring-inset ring-accent-100"
              aria-hidden="true"
            >
              {initials(item.name)}
            </span>
            {/* Wraps rather than truncating: at 375px the attribution line is
                longer than the card, and an ellipsis would cut the cohort and
                year — which is the part that makes the quote verifiable. */}
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-ink">
                {item.name}
              </span>
              <span className="block text-xs leading-snug text-muted">
                {item.role} · {item.organisation}
              </span>
            </span>
          </figcaption>

          <div className="mt-4">
            <Badge tone={item.audience}>
              {item.audience === 'individuals' ? 'Training' : 'Enterprise'}
            </Badge>
          </div>
        </li>
      ))}
    </ul>
  )
}
