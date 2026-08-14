import { CountUp } from '@/components/sections/hero/CountUp'
import { HeroVideo } from '@/components/sections/hero/HeroVideo'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'
import { stats } from '@/lib/site'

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
 * Entrance choreography: rotator 0.45s · summary 0.66s · actions 0.86s
 * · stats 1.04s.
 */

/** Order is meaningful: it is the order crawlers and no-JS readers see. */
const services = [
  'IT Training & Placement',
  'AI & Generative AI Training',
  'Cloud & Infrastructure',
  'Digital Transformation',
  'Enterprise Software Development',
  'Data, AI & Analytics',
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
            Training and consulting since 2014
          </p>

          {/* Static. Weight contrast rather than size contrast: Inter is a
              variable face, so the first sentence sits at 300 and the second
              at 650 without either changing size. */}
          <h1 className="hero-title mt-7">
            <span className="hero-title-quiet ">Build Your Tech Career.</span>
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
            Novel Technologies trains professionals to the standard our own
            delivery teams hire to, and helps enterprises modernise with
            consulting, cloud, software and AI. The same engineers do both.
          </p>

          <div
            className="hero-reveal mt-9 flex flex-wrap items-center justify-center gap-3"
            style={{ '--d': '0.86s' } as React.CSSProperties}
          >
            <ButtonLink
              href="/services/it-training-placement"
              variant="inverse"
              size="lg"
              icon="arrow-right"
            >
              Explore training
            </ButtonLink>
            <ButtonLink
              href="/services"
              size="lg"
              variant="ghost"
              className="border border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              Explore services
            </ButtonLink>
          </div>

          <dl
            className="hero-reveal mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-8 border-t border-white/15 pt-9 text-left lg:grid-cols-4"
            style={{ '--d': '1.04s' } as React.CSSProperties}
          >
            {stats.map((stat, index) => (
              // Source order stays dt → dd so assistive technology pairs them
              // correctly; flex-col-reverse puts the value above the label
              // visually. The label is rendered once — it used to appear both
              // as an sr-only dt and as a visible span, so screen readers
              // announced every figure's label twice.
              <div key={stat.label} className="flex flex-col-reverse gap-2.5">
                <dt className="text-sm leading-snug text-white/65">
                  {stat.label}
                </dt>
                <dd>
                  {/* Counting begins as the row finishes revealing (1.04s),
                      staggered by 90ms so the four do not tick in lockstep. */}
                  <CountUp
                    value={stat.value}
                    delay={1040 + index * 90}
                    className="block text-[1.75rem] font-semibold leading-none tracking-tight tabular-nums text-white sm:text-[2rem]"
                  />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  )
}
