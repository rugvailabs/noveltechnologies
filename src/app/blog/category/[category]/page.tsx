import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CtaBand } from '@/components/sections/CtaBand'
import { PageHero } from '@/components/sections/PageHero'
import { CategoryNav, PostGrid } from '@/components/sections/PostGrid'
import { BreadcrumbSchema } from '@/components/seo/JsonLd'
import { Section } from '@/components/ui/Section'
import {
  categories,
  categoryFromSlug,
  categorySlug,
  postsByCategory,
} from '@/content/blog'

type Params = { params: Promise<{ category: string }> }

/** One prerendered route per category, so every filtered view is crawlable. */
export function generateStaticParams() {
  return categories
    .filter((c) => c !== 'All')
    .map((category) => ({ category: categorySlug(category) }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category: slug } = await params
  const category = categoryFromSlug(slug)
  if (!category) return {}

  return {
    title: `${category} articles`,
    description: `Articles from Novel Technologies on ${category.toLowerCase()} — written by the engineers and leads who do the work.`,
    alternates: { canonical: `/blog/category/${slug}` },
  }
}

export default async function BlogCategoryPage({ params }: Params) {
  const { category: slug } = await params
  const category = categoryFromSlug(slug)
  if (!category) notFound()

  const filtered = postsByCategory(category)

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: category, href: `/blog/category/${slug}` },
  ]

  return (
    <>
      <PageHero
        eyebrow={`${category} insights`}
        title={`Writing on ${category.toLowerCase()}`}
        description="Practical pieces from the people running these engagements — not trend commentary."
        crumbs={crumbs}
      />

      <Section tone="base" texture="glow" spacing="default">
        <div className="flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-center sm:justify-between">
          <CategoryNav categories={categories} active={category} />
          <p className="text-sm text-muted">
            {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}{' '}
            in {category}
          </p>
        </div>

        <div className="mt-[var(--space-block)]">
          {filtered.length === 0 ? (
            <p className="py-[var(--space-section-default)] text-center text-muted">
              No articles in this category yet.{' '}
              <Link
                href="/blog"
                className="font-semibold text-accent underline-offset-4 hover:underline"
              >
                View all articles
              </Link>
              .
            </p>
          ) : (
            <PostGrid posts={filtered} />
          )}
        </div>
      </Section>

      <CtaBand
        surface="gradient"
        eyebrow="Talk to us"
        title="Questions these articles did not answer"
        description="If something here is relevant to a decision you are making, we are happy to talk it through — whether or not it turns into work."
        primary={{ label: 'Contact us', href: '/contact' }}
        secondary={{ label: 'Explore services', href: '/services' }}
      />

      <BreadcrumbSchema items={crumbs} />
    </>
  )
}
