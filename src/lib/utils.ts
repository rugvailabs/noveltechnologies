/**
 * Minimal class-name joiner. The component surface here is small and fully
 * owned, so a full clsx/tailwind-merge dependency isn't warranted — variant
 * maps below never emit conflicting utilities for the same property.
 */
export function cn(
  ...values: Array<string | false | null | undefined>
): string {
  return values.filter(Boolean).join(' ')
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
