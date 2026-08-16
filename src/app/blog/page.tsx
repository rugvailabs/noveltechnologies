import type { Metadata } from 'next'

import { CtaBand } from '@/components/sections/CtaBand'
import { PageHero } from '@/components/sections/PageHero'
import { CategoryNav, PostGrid } from '@/components/sections/PostGrid'
import { BreadcrumbSchema } from '@/components/seo/JsonLd'
import { Section } from '@/components/ui/Section'
import { categories, posts } from '@/content/blog'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Practical writing on technology careers, AI delivery, cloud engineering and modernisation — from the engineers and leads who do the work.',
  alternates: { canonical: '/blog' },
}

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Blog', href: '/blog' },
]

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Writing from the people doing the work"
        description="No thought leadership, no trend commentary for its own sake. Practical pieces on careers, AI delivery and cloud engineering, written by the people running those engagements."
        crumbs={crumbs}
      />

      <Section tone="base" texture="glow" spacing="default">
        <div className="flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-center sm:justify-between">
          <CategoryNav categories={categories} active="All" />
          <p className="text-sm text-muted">
            {posts.length} {posts.length === 1 ? 'article' : 'articles'}
          </p>
        </div>

        <div className="mt-[var(--space-block)]">
          <PostGrid posts={posts} featureFirst />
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
