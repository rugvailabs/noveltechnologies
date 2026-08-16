import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { Icon, type IconName } from './Icon'

type Variant = 'primary' | 'secondary' | 'ghost' | 'inverse'
type Size = 'sm' | 'md' | 'lg'

/*
 * `duration-[var(--duration-hover)]` throughout, so every interactive surface
 * on the site responds on the same clock. Buttons previously ran at 200ms,
 * cards at 300ms, and nav links at whatever `transition-colors` defaults to —
 * three different response speeds inside one header.
 *
 * `disabled:` needs an aria-disabled sibling? No: these are real <button>
 * elements and real <a>s, so the native disabled state is what applies.
 */
const base =
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold ' +
  'transition-[background-color,border-color,color,box-shadow,transform] ' +
  'duration-[var(--duration-hover)] ' +
  'ease-[var(--ease-out-quint)] disabled:pointer-events-none disabled:opacity-55 ' +
  'active:translate-y-px whitespace-nowrap'

const variants: Record<Variant, string> = {
  /* Brand gradient, CTA variant (navy → accent). Hover darkens via an overlay
     rather than shifting the ramp, so the label's contrast floor never moves.
     The resting shadow is `--shadow-subtle`, not a one-off: a button at rest
     is on the same rung as any other resting interactive surface. */
  primary:
    'brand-gradient-cta text-white shadow-[var(--shadow-subtle)] ' +
    'relative overflow-hidden isolate ' +
    'after:absolute after:inset-0 after:-z-10 after:bg-deep after:opacity-0 ' +
    'after:transition-opacity after:duration-[var(--duration-hover)] hover:after:opacity-25 ' +
    'hover:shadow-[var(--shadow-card)]',
  secondary:
    'border border-line-strong bg-base text-ink hover:border-accent ' +
    'hover:bg-accent-50 hover:text-accent-700 active:bg-accent-100',
  ghost: 'text-accent hover:bg-accent-50 hover:text-accent-700 active:bg-accent-100',
  inverse:
    'bg-white text-deep hover:bg-accent-50 shadow-[var(--shadow-subtle)] ' +
    'hover:shadow-[var(--shadow-card)]',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-[0.9375rem]',
  lg: 'h-[3.25rem] px-7 text-base',
}

type SharedProps = {
  variant?: Variant
  size?: Size
  icon?: IconName
  /** Renders the icon before the label instead of after. */
  iconLeading?: boolean
  className?: string
  children: ReactNode
}

function content(children: ReactNode, icon?: IconName, iconLeading?: boolean) {
  if (!icon) return children
  const glyph = (
    <Icon
      name={icon}
      className={cn(
        'size-[1.125rem]',
        // Nudge the arrow on hover — a small, single affordance rather than a
        // whole-button transform.
        icon === 'arrow-right' &&
          'transition-transform duration-[var(--duration-hover)] ease-[var(--ease-out-quint)] group-hover:translate-x-0.5',
      )}
    />
  )
  return iconLeading ? (
    <>
      {glyph}
      {children}
    </>
  ) : (
    <>
      {children}
      {glyph}
    </>
  )
}

type ButtonLinkProps = SharedProps &
  Omit<ComponentProps<typeof Link>, 'className' | 'children'>

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  icon,
  iconLeading,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn('group', base, variants[variant], sizes[size], className)}
      {...props}
    >
      {content(children, icon, iconLeading)}
    </Link>
  )
}

type ButtonProps = SharedProps &
  Omit<ComponentProps<'button'>, 'className' | 'children'>

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconLeading,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn('group', base, variants[variant], sizes[size], className)}
      {...props}
    >
      {content(children, icon, iconLeading)}
    </button>
  )
}
