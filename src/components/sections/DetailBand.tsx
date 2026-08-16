import { Container } from '@/components/ui/Section'
import { cn } from '@/lib/utils'

export type DetailGroup = {
  group: string
  items: string[]
}

/**
 * The "Detail" band on a service page — the statement moment that carries the
 * technology / curriculum / capability groups.
 *
 * Extracted from services/[slug]/page.tsx because the grid needs to reason
 * about how many groups it has been given, and a page template cannot do that
 * without every page hardcoding its own column count.
 */

/**
 * Choose a grid that never leaves a row partly filled.
 *
 * This grid is gapless and bleeds to a border, so a half-empty final row is
 * not negative space — it is a hole. The band's background shows through it
 * and the wrapper's bottom border runs on underneath, which reads as broken
 * rather than deliberate. A constant column count cannot be correct for every
 * page: the eight service pages carry 4, 5 or 6 groups, and a hardcoded three
 * columns stranded seven of them.
 *
 * Two strategies, in order of preference:
 *
 *   1. If 3 or 2 divides the count exactly, use it. That resolves 2, 3, 4 and
 *      6 — seven of the eight pages. Four resolves to 2×2 rather than 3+1 on
 *      purpose: it closes the row AND gives cards carrying five to seven chips
 *      room to breathe, where at three columns several were wrapping their
 *      chip list onto four lines.
 *
 *   2. Otherwise (5, 7, 11 …) fall back to a six-column base with every card
 *      spanning 2, so three fill a row, and widen the trailing row's cards to
 *      absorb the remainder: two left span 3 each, one left spans 6.
 *
 * At `md` the grid is always two columns, so an odd count needs its last card
 * to span both. At the base width it is a single column, which is full by
 * definition.
 *
 * The function is TOTAL — every count from 1 upward returns a layout with no
 * empty cell — so there is no fallback path that can strand the border.
 */
function gridLayout(count: number) {
  const exact = [3, 2].find((columns) => count % columns === 0)
  const oddAtTwoColumns = count % 2 !== 0

  if (exact) {
    return {
      columns: exact === 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2',
      spans: false,
      trailing: 0,
      oddAtTwoColumns,
    }
  }

  return {
    columns: 'md:grid-cols-2 lg:grid-cols-6',
    spans: true,
    /** How many cards are left over on the final row of three. */
    trailing: count % 3,
    oddAtTwoColumns,
  }
}

/**
 * One class per breakpoint axis rather than several that tailwind-merge has to
 * resolve — the winner should be decided here, where the rule is legible, not
 * in a merge pass.
 */
function columnSpan(
  layout: ReturnType<typeof gridLayout>,
  fromEnd: number,
): string | undefined {
  if (!layout.spans) return undefined
  if (layout.trailing === 2 && fromEnd <= 2) return 'lg:col-span-3'
  if (layout.trailing === 1 && fromEnd === 1) return 'lg:col-span-6'
  return 'lg:col-span-2'
}

export function DetailBand({
  id,
  eyebrow = 'Detail',
  title,
  groups,
}: {
  id: string
  eyebrow?: string
  title: string
  groups: DetailGroup[]
}) {
  const layout = gridLayout(groups.length)

  return (
    <section
      aria-labelledby={id}
      className="detail-stage relative isolate overflow-hidden py-[var(--space-section-spacious)]"
    >
      {/* The 64px engineering grid that used to sit here has been removed. It
          was competing with the card grid immediately in front of it — two
          rectangular lattices at different pitches — and it was the thing that
          made a half-empty row so obviously a hole. `.detail-stage` replaces
          it with a lit ground: a broad pool behind the content and a vignette
          that lets the corners fall away.

          `.detail-stage` alone, not `.deep-ground detail-stage`: it defines
          the whole surface in one background stack on this element rather than
          adding composited layers over another class. PageHero and the CTA
          bands keep `.deep-ground` and their engineering grid. */}
      <div className="edge-rule absolute inset-x-0 top-0 h-px" aria-hidden="true" />
      <div className="edge-rule absolute inset-x-0 bottom-0 h-px" aria-hidden="true" />

      <Container className="relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <span className="brand-rule" aria-hidden="true" />
            <span className="eyebrow text-bright">{eyebrow}</span>
          </div>
          {/* The one heading on the page set above the section scale. */}
          <h2 id={id} className="mt-5 text-display font-semibold text-white">
            {title}
          </h2>
        </div>

        {/* Inside Container, so the grid shares a column with the heading above
            it and the border closes on that same column. It previously broke
            out to the viewport edge, which put the heading and the grid on two
            different layouts — and at 1920px would have set a five-chip card
            in a box nearly a thousand pixels wide. */}
        <div
          className={cn(
            'mt-[var(--space-block)] grid border border-white/10',
            layout.columns,
          )}
        >
          {groups.map((group, index) => {
            const fromEnd = groups.length - index
            const isLast = fromEnd === 1

            return (
              <div
                key={group.group}
                className={cn(
                  'bg-deep/85 p-[var(--space-card-feature)]',
                  // Hairlines are inset outlines on the cells, not a 1px gap
                  // over a lighter container: a gap only draws lines where
                  // there are cells, so it painted the container colour into
                  // any short final row. Neighbouring outlines land in the
                  // same 1px band, so shared edges stay one line thick.
                  'outline outline-1 -outline-offset-1 outline-white/10',
                  columnSpan(layout, fromEnd),
                  // An odd count still strands the last card at two columns.
                  layout.oddAtTwoColumns && isLast && 'md:col-span-2',
                  // …and on the exact-divisor path there is no lg span class
                  // to override that at three columns, so reset it explicitly.
                  layout.oddAtTwoColumns &&
                    isLast &&
                    !layout.spans &&
                    'lg:col-span-1',
                )}
              >
                <h3 className="font-semibold text-white">{group.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="chip chip-dark">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
