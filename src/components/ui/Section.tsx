import type { ElementType, ReactNode } from 'react'

import { cn } from '@/lib/utils'

/** Page gutter + max width, shared by every section on the site. */
export function Container({
  className,
  children,
  as: Tag = 'div',
}: {
  className?: string
  children: ReactNode
  as?: ElementType
}) {
  return (
    <Tag className={cn('mx-auto w-full max-w-[76rem] px-5 sm:px-8', className)}>
      {children}
    </Tag>
  )
}

/*
 * Four tones, down from six.
 *
 * `cool` (#edf3fb) and `wash` (a two-stop gradient) have been removed. Four
 * light grounds inside a 6% luminance band do not read as four steps — they
 * read as an inconsistency, and both carried hex values that existed nowhere
 * else in the token file. The band structure now comes from alternating two
 * light tones against the dark one, which is a change the eye can actually
 * see, rather than from four near-identical whites.
 */
type Tone = 'base' | 'surface' | 'deep' | 'gradient'

const tones: Record<Tone, string> = {
  base: 'bg-base text-ink',
  surface: 'bg-surface text-ink',
  /* Gradient mesh plus grain rather than a flat fill — see `.deep-ground`.
     `isolate` is required: the grain layer sits at -1. */
  deep: 'deep-ground relative isolate text-white',
  gradient: 'brand-gradient-cta text-white',
}

/** Decorative layers. See `.section-grid` / `.section-glow` in globals.css. */
type Texture = 'grid' | 'glow'

/**
 * The site's section rhythm, for pages that render sections from a list.
 *
 * Strict alternation, so no two adjacent sections ever share a background.
 * The texture is what varies within a tone — a glow on one white band and a
 * grid on the next gives the change of surface that four near-identical
 * light fills were failing to give. Index into this with the item's position.
 */
export const SECTION_CYCLE: { tone: Tone; texture?: Texture }[] = [
  { tone: 'base', texture: 'glow' },
  { tone: 'surface', texture: 'grid' },
  { tone: 'base' },
  { tone: 'surface' },
]

const textures: Record<Texture, string> = {
  grid: 'section-grid',
  glow: 'section-glow',
}

type SectionProps = {
  tone?: Tone
  /**
   * Optional decorative layer behind the content. Rendered as its own
   * aria-hidden element rather than a background on the section, so it can
   * carry a mask without affecting the section's own background colour.
   */
  texture?: Texture
  /**
   * Vertical rhythm. Exactly three, all defined as single clamps in the theme
   * — see `--space-section-*`. Nothing on the site may declare its own.
   */
  spacing?: 'compact' | 'default' | 'spacious' | 'none'
  /** Adds a hairline top border — used to separate two same-tone bands. */
  bordered?: boolean
  className?: string
  containerClassName?: string
  id?: string
  ariaLabelledby?: string
  children: ReactNode
}

/*
 * One class each, no breakpoint variants — the clamp does the scaling, so the
 * rhythm is continuous from 360px to 1920px instead of jumping at `sm`.
 */
const spacings = {
  none: '',
  compact: 'py-[var(--space-section-compact)]',
  default: 'py-[var(--space-section-default)]',
  spacious: 'py-[var(--space-section-spacious)]',
}

export function Section({
  tone = 'base',
  texture,
  spacing = 'default',
  bordered = false,
  className,
  containerClassName,
  id,
  ariaLabelledby,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn(
        tones[tone],
        spacings[spacing],
        // `isolate` keeps the texture's stacking context local, so a negative
        // z-index cannot escape behind the section's own background.
        texture && 'relative isolate',
        bordered && 'border-t border-line',
        className,
      )}
    >
      {texture ? (
        <div
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-0 -z-10', textures[texture])}
        />
      ) : null}
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}

/**
 * Section heading block. `eyebrow` is a small uppercase label above the
 * heading — it carries the gradient rule that recurs across the site as a
 * consistent "new section" signal.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  id,
  className,
  as: Tag = 'h2',
  'data-reveal': dataReveal,
}: {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  id?: string
  className?: string
  as?: 'h1' | 'h2' | 'h3'
  /**
   * Scroll-reveal direction, forwarded to the root element. Declared
   * explicitly because this component does not spread arbitrary props — an
   * unforwarded attribute would fail silently, leaving the heading hidden
   * forever once the reveal system arms.
   */
  'data-reveal'?: 'up' | 'left' | 'right'
}) {
  const dark = tone === 'dark'
  return (
    <div
      data-reveal={dataReveal}
      className={cn(
        'flex flex-col',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            'flex items-center gap-3',
            align === 'center' && 'justify-center',
          )}
        >
          <span className="brand-rule" aria-hidden="true" />
          <span className={cn('eyebrow', dark ? 'text-bright' : 'text-accent')}>
            {eyebrow}
          </span>
        </div>
      ) : null}
      <Tag
        id={id}
        className={cn(
          'mt-4 font-semibold',
          Tag === 'h1' ? 'text-h1' : 'text-h2',
          dark ? 'text-white' : 'text-ink',
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p
          className={cn(
            // measure-lead (62ch), not max-w-2xl (42rem): a character-based cap
            // holds the same line length as the type scales, where a rem cap
            // gets longer in characters every time the font size drops.
            'measure-lead mt-4 text-lead',
            dark ? 'text-white/70' : 'text-muted',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
