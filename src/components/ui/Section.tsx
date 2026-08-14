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

type Tone = 'base' | 'surface' | 'deep' | 'gradient'

const tones: Record<Tone, string> = {
  base: 'bg-base text-ink',
  surface: 'bg-surface text-ink',
  deep: 'bg-deep text-white',
  gradient: 'brand-gradient-cta text-white',
}

type SectionProps = {
  tone?: Tone
  /** Vertical rhythm. `tight` for stacked bands, `loose` for feature moments. */
  spacing?: 'tight' | 'normal' | 'loose' | 'none'
  /** Adds a hairline top border — used to separate two same-tone bands. */
  bordered?: boolean
  className?: string
  containerClassName?: string
  id?: string
  ariaLabelledby?: string
  children: ReactNode
}

const spacings = {
  none: '',
  tight: 'py-14 sm:py-16',
  normal: 'py-16 sm:py-24',
  loose: 'py-20 sm:py-28 lg:py-32',
}

export function Section({
  tone = 'base',
  spacing = 'normal',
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
        bordered && 'border-t border-line',
        className,
      )}
    >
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
          <span
            className={cn(
              'text-xs font-semibold uppercase tracking-[0.14em]',
              dark ? 'text-bright' : 'text-accent',
            )}
          >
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
            'mt-4 max-w-2xl text-lead',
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
