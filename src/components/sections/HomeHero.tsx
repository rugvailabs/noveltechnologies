import { HeroVideo } from '@/components/sections/hero/HeroVideo'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'

/**
 * Home hero.
 *
 * Centred composition over a looping background video.
 *
 * The H1 is deliberately static — no entrance animation, no rotation, no
 * JavaScript. It is complete in the served HTML, so crawlers get the full
 * heading and it can never contribute layout shift. The badge is static for
 * the same reason: together they are the largest contentful paint, and there
 * is nothing to gain from delaying them.
 *
 * Beneath it, a secondary line rotates through the service list. It is a <p>,
 * not a heading, so the document outline still has exactly one H1. Every
 * service is in the markup at all times; CSS alone decides which is visible.
 * See the rotating-service-line block in globals.css for how that avoids both
 * layout shift and a JavaScript dependency.
 *
 * Entrance choreography: rotator 0.45s · summary 0.66s · actions 0.86s.
 *
 * The hero ended on a four-figure statistics row until those figures could be
 * sourced. It was removed rather than replaced: the numbers were doing a
 * proof job, and the alternatives on offer all restated the duality the H1,
 * the summary and the two CTAs already carry. CountUp and its `.countup`
 * styles are retained for when audited figures exist.
 */

/**
 * Order is meaningful: it is the order crawlers and no-JS readers see, and it
 * follows the business hierarchy in content/services.ts — consulting and
 * applied AI first, training last.
 *
 * Six of the eight services, not all of them: the rotation timing in
 * globals.css hardcodes six nth-child delays across a 15s loop. Adding a
 * seventh means retiming that animation.
 *
 * IT Consulting was previously absent from this list entirely, which could
 * not stand once it became the lead offering.
 */
const services = [
  'IT Consulting',
  'Data, AI & Analytics',
  'Enterprise Software Development',
  'Cloud & Infrastructure',
  'Digital Transformation',
  'IT Training & Placement',
]

export function HomeHero() {
  return (
    <section className="hero-root relative isolate flex items-center overflow-hidden bg-deep text-white">
      <HeroVideo />
      {/* Scrim. Two layers: a flat wash so the footage sits back, and a
          centred pool weighted behind the type. Strength is measured, not
          chosen — peak luminance behind the text is 0.786, so 55% is the
          floor for AA and this sits at 60% (≈6.7:1). See globals.css. */}
      <div className="hero-scrim" aria-hidden="true" />

      <Container className="relative z-2 py-20 text-center sm:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm">
            <span className="hero-dot size-1.5 rounded-full bg-bright" aria-hidden="true" />
            IT consulting and AI since 2014
          </p>

          {/* Static. Weight contrast rather than size contrast: Inter is a
              variable face, so the first sentence sits at 300 and the second
              at 650 without either changing size.

              The headline names capabilities then the outcome. It used to read
              "Build Your Tech Career. / Transform Your Business.", which put a
              training promise first and made the company read as a training
              institute before a visitor reached anything else. Training is
              still present above the fold — last in the rotating line, and as
              the secondary call to action — but it no longer leads. */}
          <h1 className="hero-title mt-7">
            <span className="hero-title-quiet ">
              Consulting, Cloud and Applied AI.
            </span>
            <span className="hero-title-loud">Transform Your Business.</span>
          </h1>

          {/* white/75 rather than /70: against the worst-case scrimmed frame
              (background luminance 0.106) 70% opacity resolves to 4.28:1,
              just under the 4.5:1 body-text floor. 75% gives 4.64:1. */}
          <p
            className="hero-reveal mt-6 text-lead text-white/75"
            style={{ '--d': '0.45s' } as React.CSSProperties}
          >
            We deliver:{' '}
            {/* aria-live="off" so assistive technology does not announce each
                change. The static H1 above already carries the meaning, and
                the full list is readable in the DOM regardless. */}
            <span className="hero-rotate" aria-live="off">
              {services.map((service) => (
                <span key={service}>{service}</span>
              ))}
            </span>
          </p>

          <p
            className="hero-reveal mx-auto mt-5  leading-relaxed text-white/75"
            style={{ '--d': '0.66s' } as React.CSSProperties}
          >
            Novel Technologies is an IT consulting and applied-AI partner for
            organisations modernising what they run on — and we train the
            engineers who deliver it.
          </p>

          <div
            className="hero-reveal mt-9 flex flex-wrap items-center justify-center gap-3"
            style={{ '--d': '0.86s' } as React.CSSProperties}
          >
            {/* Enterprise enquiry is the primary action. Training keeps a
                place above the fold, but as the secondary. */}
            <ButtonLink
              href="/contact"
              variant="inverse"
              size="lg"
              icon="arrow-right"
            >
              Talk to our team
            </ButtonLink>
            <ButtonLink
              href="/services/it-training-placement"
              size="lg"
              variant="ghost"
              className="border border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              Explore training
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
