import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * Class-name joiner with real Tailwind conflict resolution.
 *
 * This used to be `values.filter(Boolean).join(' ')`, on the assumption that
 * components never emit conflicting utilities for the same property. That
 * assumption broke: Icon renders `size-6` as its default and then appends the
 * caller's `size-4`, and since Tailwind resolves conflicts by stylesheet
 * order rather than attribute order, the default always won. Every icon on
 * the site rendered at 24px regardless of what was asked for.
 *
 * The custom font-size scale has to be declared. Out of the box, tailwind-merge
 * treats `text-h3` as a text *colour* — so `text-h3 text-ink` would silently
 * drop the size and every heading would collapse to body size. Declaring the
 * scale as a font-size group keeps size and colour in separate conflict groups.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: ['display', 'h1', 'h2', 'h3', 'lead'] }],
    },
  },
})

export function cn(...values: ClassValue[]): string {
  return twMerge(clsx(values))
}

/** "2026-02-18" → "February 18, 2026" */
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

/** Derives reading time from word count at 225 wpm. */
export function readingTime(words: number): string {
  return `${Math.max(1, Math.round(words / 225))} min read`
}

/** "Cloud & Infrastructure" → "cloud-infrastructure" */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Deterministic initials for the avatar fallbacks used in testimonials. */
export function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}
