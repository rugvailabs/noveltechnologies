import Link from 'next/link'

import { Badge } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import type { Post } from '@/content/blog'
import { categorySlug } from '@/content/blog'
import { cn, formatDate, initials, readingTime } from '@/lib/utils'

/**
 * Category navigation.
 *
 * Real links to statically generated routes rather than client-side filter
 * state. Every filtered view is therefore prerendered, crawlable, linkable
 * and works with JavaScript disabled — which a client-side filter behind a
 * Suspense boundary is not.
 */
export function CategoryNav({
  categories,
  active,
}: {
  categories: readonly string[]
  active: string
}) {
  return (
    <nav aria-label="Filter articles by category">
      <ul className="flex flex-wrap items-center gap-2">
        {categories.map((category) => {
          const selected = category === active
          const href =
            category === 'All' ? '/blog' : `/blog/category/${categorySlug(category)}`

          return (
            <li key={category}>
              <Link
                href={href}
                aria-current={selected ? 'page' : undefined}
                className={cn(
                  'inline-block rounded-[var(--radius-pill)] px-4 py-2 text-sm font-medium transition-colors',
                  selected
                    ? 'bg-accent text-white'
                    : 'border border-line bg-base text-muted hover:border-accent-200 hover:bg-accent-50 hover:text-accent-700',
                )}
              >
                {category}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function PostGrid({
  posts,
  featureFirst = false,
}: {
  posts: Post[]
  /** Lets the lead article span both columns on the unfiltered listing. */
  featureFirst?: boolean
}) {
  return (
    <ul className="grid gap-6 lg:grid-cols-2">
      {posts.map((post, index) => {
        const wide = featureFirst && index === 0
        return (
          <li key={post.slug} className={wide ? 'lg:col-span-2' : undefined}>
            <article
              className={cn(
                'group relative flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-base p-[var(--space-card-feature)]',
                'shadow-[var(--shadow-subtle)] transition-[border-color,box-shadow,transform] duration-300',
                'hover:-translate-y-0.5 hover:border-accent-200 hover:shadow-[var(--shadow-card)]',
              )}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone="accent">{post.category}</Badge>
                {post.featured ? <Badge tone="neutral">Featured</Badge> : null}
                <span className="text-xs text-muted">
                  {formatDate(post.published)} · {readingTime(post.words)}
                </span>
              </div>

              <h2
                className={cn(
                  'mt-4 font-semibold text-ink',
                  wide ? 'text-h2 max-w-3xl' : 'text-h3',
                )}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="after:absolute after:inset-0"
                >
                  {post.title}
                </Link>
              </h2>

              <p
                className={cn(
                  'mt-3 flex-1 text-[0.9375rem] leading-[1.6] text-muted',
                  wide && 'max-w-3xl',
                )}
              >
                {wide ? post.excerpt : post.description}
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-50 text-xs font-semibold text-accent-700 ring-1 ring-inset ring-accent-100"
                  aria-hidden="true"
                >
                  {initials(post.author)}
                </span>
                <span className="text-sm">
                  <span className="block font-medium text-ink">
                    {post.author}
                  </span>
                  <span className="block text-xs text-muted">
                    {post.authorRole}
                  </span>
                </span>
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                Read article
                <Icon
                  name="arrow-right"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </article>
          </li>
        )
      })}
    </ul>
  )
}
