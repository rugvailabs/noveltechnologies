import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CtaBand } from '@/components/sections/CtaBand'
import { Breadcrumbs } from '@/components/sections/PageHero'
import { ArticleSchema, BreadcrumbSchema } from '@/components/seo/JsonLd'
import { Badge, LinkCard } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { Container, Section, SectionHeading } from '@/components/ui/Section'
import { getPost, posts, type Block } from '@/content/blog'
import { socialImage } from '@/lib/site'
import { formatDate, initials, readingTime } from '@/lib/utils'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.published,
      authors: [post.author],
      // See socialImage — the parent openGraph is replaced, not merged.
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  }
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const related = post.related
    .map((s) => getPost(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: post.title, href: `/blog/${post.slug}` },
  ]

  // Section headings become the on-page contents list.
  const toc = post.body.filter(
    (block): block is Extract<Block, { type: 'h2' }> => block.type === 'h2',
  )

  return (
    <>
      {/* Article header */}
      <section className="border-b border-line bg-surface">
        <Container className="py-[var(--space-section-compact)]">
          <Breadcrumbs items={crumbs} />

          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone="accent">{post.category}</Badge>
              <span className="text-sm text-muted">
                {formatDate(post.published)} · {readingTime(post.words)}
              </span>
            </div>

            <h1 className="mt-5 text-h1 font-semibold text-ink">
              {post.title}
            </h1>

            <p className="mt-5 text-lead text-muted">{post.description}</p>

            <div className="mt-8 flex items-center gap-3.5 border-t border-line pt-6">
              <span
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-50 text-sm font-semibold text-accent-700 ring-1 ring-inset ring-accent-100"
                aria-hidden="true"
              >
                {initials(post.author)}
              </span>
              <span>
                <span className="block font-medium text-ink">
                  {post.author}
                </span>
                <span className="block text-sm text-muted">
                  {post.authorRole}
                </span>
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Body */}
      <Container className="py-[var(--space-section-default)]">
        <div className="grid gap-14 lg:grid-cols-[1fr_16rem] lg:gap-16">
          <article className="prose-article max-w-[46rem] min-w-0">
            {post.body.map((block, index) => (
              <BlockRenderer key={index} block={block} />
            ))}
          </article>

          {/* Contents */}
          <aside className="order-first lg:order-none">
            <div className="lg:sticky lg:top-24">
              <h2 className="eyebrow text-ink">
                On this page
              </h2>
              <nav aria-label="Article contents" className="mt-4">
                <ul className="space-y-2.5 border-l border-line">
                  {toc.map((heading) => (
                    <li key={heading.id}>
                      <a
                        href={`#${heading.id}`}
                        className="-ml-px block border-l border-transparent pl-4 text-sm leading-snug text-muted transition-colors hover:border-accent hover:text-accent"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8 rounded-[var(--radius-card)] border border-line bg-surface p-[var(--space-card)]">
                <p className="text-sm font-semibold text-ink">
                  {post.audience === 'individuals'
                    ? 'Considering a career change?'
                    : 'Facing this problem?'}
                </p>
                <p className="mt-2 text-sm leading-[1.5] text-muted">
                  {post.audience === 'individuals'
                    ? 'Book an admissions call for a straight answer about timing and fit.'
                    : 'A scoping conversation costs nothing and ends with a written problem statement.'}
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-accent hover:text-accent-700"
                >
                  Get in touch
                  <Icon name="arrow-right" className="size-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </Container>

      {/* Related */}
      {related.length ? (
        <Section
          tone="surface"
          texture="grid"
          spacing="default"
          ariaLabelledby="related-reading"
        >
          <SectionHeading
            id="related-reading"
            eyebrow="Keep reading"
            title="Related articles"
          />
          <ul className="mt-[var(--space-block)] grid gap-[var(--space-grid-gap)] md:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug} className="flex">
                <LinkCard
                  className="w-full"
                  href={`/blog/${item.slug}`}
                  eyebrow={item.category}
                  title={item.title}
                  description={item.description}
                  cta="Read article"
                  meta={
                    <p className="text-xs text-muted">
                      {formatDate(item.published)} · {readingTime(item.words)}
                    </p>
                  }
                />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <CtaBand
        surface="gradient"
        eyebrow="Next step"
        title={
          post.audience === 'individuals'
            ? 'Talk to an admissions advisor'
            : 'Start a scoping conversation'
        }
        description={
          post.audience === 'individuals'
            ? 'Thirty minutes to review your background, recommend a track, and give you an honest read on timing and cost.'
            : 'Ninety minutes with the people who own the problem. You leave with a written problem statement whether or not you engage us.'
        }
        primary={{ label: 'Contact us', href: '/contact' }}
        secondary={{ label: 'All articles', href: '/blog' }}
      />

      <ArticleSchema
        title={post.title}
        description={post.description}
        slug={post.slug}
        published={post.published}
      />
      <BreadcrumbSchema items={crumbs} />
    </>
  )
}

/** Maps the typed block model onto markup styled by `.prose-article`. */
function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <p>{block.text}</p>

    case 'h2':
      return <h2 id={block.id}>{block.text}</h2>

    case 'h3':
      return <h3 id={block.id}>{block.text}</h3>

    case 'ul':
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )

    case 'ol':
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      )

    case 'quote':
      return (
        <blockquote>
          {block.text}
          {block.cite ? (
            <cite className="mt-2 block text-sm not-italic text-muted">
              — {block.cite}
            </cite>
          ) : null}
        </blockquote>
      )

    case 'callout':
      return (
        <aside className="rounded-[var(--radius-card)] border border-accent-100 bg-accent-50 p-[var(--space-card)]">
          <p className="flex items-center gap-2 text-sm font-semibold text-accent-800">
            <Icon name="target" className="size-4" />
            {block.title}
          </p>
          <p className="mt-2.5 text-[0.9375rem] leading-[1.6] text-ink-soft">
            {block.text}
          </p>
        </aside>
      )
  }
}
