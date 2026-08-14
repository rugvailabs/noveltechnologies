import { AnimatedHeroBackground } from '@/components/sections/hero/AnimatedHeroBackground'
import { HeroCard } from '@/components/sections/hero/HeroCard'
import { Container } from '@/components/ui/Section'
import { stats } from '@/lib/site'

/**
 * Home hero.
 *
 * The dual mission has to be legible within a few seconds, so it is stated
 * three ways at once: in the headline, in two explicitly labelled doors, and
 * in the colour coding those doors carry through the rest of the site.
 *
 * This stays a server component — the copy ships in the initial HTML, and
 * only the reactive backdrop and the cards' cursor sheen cross the client
 * boundary. Entrance timings live in the `--d` custom property on each
 * element so the whole sequence can be read in one place:
 *
 *   background 0s · badge 0.30s · headline 0.50s / 0.72s
 *   lede 0.92s · cards 1.06s / 1.20s · stats 1.34s
 */
export function HomeHero() {
  return (
    <section className="hero-root relative isolate overflow-hidden border-b border-line bg-base">
      <AnimatedHeroBackground />

      <Container className="relative z-2 pb-16 pt-16 sm:pb-20 sm:pt-24">
        <div className="max-w-3xl">
          <p
            className="hero-reveal inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-muted"
            style={{ '--d': '0.30s' } as React.CSSProperties}
          >
            <span
              className="hero-dot size-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            Training and consulting since 2014
          </p>

          {/* Two masked groups rather than fixed lines: the type still wraps
              responsively, and the gradient clause lands a beat later. */}
          <h1 className="mt-6 text-display font-semibold text-ink">
            <span
              className="hero-line"
              style={{ '--d': '0.50s' } as React.CSSProperties}
            >
              <span>One standard of technical excellence.</span>
            </span>
            {/* Three nested spans, not two. `.hero-line > span` carries the
                mask reveal and `.hero-grad-text` carries the gradient loop —
                both set the `animation` shorthand, and the child selector
                wins on specificity. Sharing one node silently dropped the
                gradient animation, so the reveal and the loop get a node
                each rather than a specificity fight. */}
            <span
              className="hero-line"
              style={{ '--d': '0.72s' } as React.CSSProperties}
            >
              <span>
                <span className="hero-grad-text" data-text="Two ways in.">
                  Two ways in.
                </span>
              </span>
            </span>
          </h1>

          <p
            className="hero-reveal mt-6 max-w-2xl text-lead text-muted"
            style={{ '--d': '0.92s' } as React.CSSProperties}
          >
            We train people into technology careers, and we help organisations
            modernise the systems they run on. The same engineers do both —
            which is exactly why neither side drifts from what the work
            actually requires.
          </p>
        </div>

        {/* The two doors */}
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <HeroCard
            delay="1.06s"
            audience="For individuals"
            title="Build a career in technology"
            description="Mentor-led training in the skills employers are hiring for, taught by engineers who still ship client work — followed by placement support that continues until you sign an offer."
            points={[
              'Six role-aligned tracks, cohorts capped at 18',
              'Live instruction and real code review',
              'Placement support with no end date',
            ]}
            href="/services/it-training-placement"
            cta="Explore training"
            secondaryHref="/careers?tab=placement"
            secondaryCta="See placement opportunities"
          />

          <HeroCard
            delay="1.20s"
            audience="For enterprises"
            title="Modernise what your business runs on"
            description="Consulting, cloud, software and data engagements led by practitioners, not by a sales team. Small senior teams, no vendor incentives, and handover treated as the deliverable."
            points={[
              'Six enterprise services across three practices',
              'Principal-led engagements, named in the proposal',
              'Your team owns and operates the result',
            ]}
            href="/services"
            cta="Explore services"
            secondaryHref="/contact"
            secondaryCta="Start a conversation"
          />
        </div>

        {/* Proof strip */}
        <dl
          className="hero-reveal mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-10 lg:grid-cols-4"
          style={{ '--d': '1.34s' } as React.CSSProperties}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="border-l-2 border-accent/30 pl-5">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block text-[2rem] font-semibold leading-none tracking-tight text-ink tabular-nums sm:text-[2.5rem]">
                  {stat.value}
                </span>
                <span className="mt-2.5 block text-sm leading-snug text-muted">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
