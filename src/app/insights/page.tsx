import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Section';
import { Button, ExternalLinkIcon } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { allInsights, featuredInsights } from '@/lib/data/insights';
import { brand } from '@/lib/brand';

export const metadata: Metadata = {
  title: 'Insights',
  description: 'Essays and frameworks on digital entrepreneurship, creator economy, audience growth, and product strategy. Written for creators, founders, and builders.',
  openGraph: {
    title: 'Insights | Shekhar Khadka',
    description: 'Essays and frameworks on digital entrepreneurship, creator economy, and product strategy.',
    type: 'website',
  },
};

const categories = ['Entrepreneurship', 'Marketing', 'Creator Economy', 'Product Strategy', 'Audience Growth', 'Business', 'Case Study'] as const;

export default function InsightsPage() {
  return (
    <div className="bg-background text-text-primary min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 bg-surface border-b border-border overflow-hidden">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-3xl" />
        </div>

        <Container size="lg">
          <div className="max-w-3xl text-center">
            <Badge variant="accent" size="md" className="mb-6 inline-block">
              Writing
            </Badge>
            <h1 className="text-display-lg font-extrabold text-text-primary tracking-tight mb-6">
              Insights & Frameworks
            </h1>
            <p className="text-body-lg text-text-secondary">
              Essays and battle-tested frameworks on building digital businesses, growing audiences, creating products, and navigating the creator economy. Written for creators, founders, and builders who care about craft.
            </p>
          </div>
        </Container>
      </section>

      {/* Filter */}
      <section className="py-8 bg-background border-b border-border sticky top-16 z-40">
        <Container size="lg">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              className="px-4 py-2 rounded-full text-sm font-medium bg-brand-accent text-text-inverse"
              aria-pressed="true"
            >
              All Articles
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 rounded-full text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface border border-border transition-colors"
                aria-pressed="false"
              >
                {cat}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Article */}
      {featuredInsights.length > 0 && (
        <section className="py-16 lg:py-24 bg-surface border-b border-border">
          <Container size="lg">
            <h2 className="text-heading-md font-bold text-text-primary mb-8">Featured</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredInsights.slice(0, 2).map((insight) => (
                <article key={insight.slug} className="group">
                  <Link
                    href={insight.externalUrl || `/insights/${insight.slug}`}
                    className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl overflow-hidden"
                  >
                    <div className="relative h-64 lg:h-72 overflow-hidden">
                      {insight.coverImage ? (
                        <Image
                          src={insight.coverImage}
                          alt=""
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full w-full bg-surface text-text-muted">
                          <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v2m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                          </svg>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <Badge variant="accent" size="sm">{insight.category}</Badge>
                        {insight.series && <Badge variant="brand" size="sm">{insight.series}</Badge>}
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge variant="subtle" size="sm">{insight.readTime}</Badge>
                      </div>
                    </div>

                    <div className="p-6 pt-5 space-y-4">
                      <div className="flex items-center gap-2 text-sm text-text-muted">
                        <time dateTime={insight.publishedAt}>{new Date(insight.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                        <span aria-hidden="true">·</span>
                        <span>{insight.author}</span>
                      </div>

                      <h3 className="text-heading-md font-bold text-text-primary group-hover:text-brand-primary transition-colors line-clamp-2">
                        {insight.title}
                      </h3>

                      <p className="text-body-md text-text-secondary line-clamp-3">
                        {insight.excerpt}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="text-sm font-medium text-text-secondary">
                          {insight.externalUrl ? 'External' : 'Read Article'}
                        </span>
                        <div className="flex items-center gap-2 text-brand-primary font-medium text-sm group-hover:gap-3 transition-all">
                          <span>Read more</span>
                          <ExternalLinkIcon className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* All Articles */}
      <section className="py-16 lg:py-24">
        <Container size="lg">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-heading-lg font-bold text-text-primary">All Articles</h2>
            {allInsights.length > 0 && (
              <span className="text-body-sm text-text-muted">{allInsights.length} articles</span>
            )}
          </div>

          {allInsights.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-24 h-24 rounded-full bg-surface border border-border flex items-center justify-center mx-auto mb-8">
                <svg className="w-12 h-12 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v2m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <h2 className="text-heading-lg font-bold text-text-primary mb-4">No articles yet</h2>
              <p className="text-body-lg text-text-secondary mb-8 max-w-md mx-auto">
                Add your real articles to <code className="bg-surface px-2 py-1 rounded text-brand-primary">src/lib/data/insights.ts</code>. Each article supports markdown content, categories, tags, series, and cross-platform publishing.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {allInsights.map((insight) => (
                <article key={insight.slug} className="group">
                  <Link
                    href={insight.externalUrl || `/insights/${insight.slug}`}
                    className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl overflow-hidden"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      {insight.coverImage ? (
                        <Image
                          src={insight.coverImage}
                          alt=""
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full w-full bg-surface text-text-muted">
                          <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v2m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                          </svg>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <Badge variant="accent" size="sm">{insight.category}</Badge>
                        {insight.series && <Badge variant="brand" size="sm">{insight.series}</Badge>}
                      </div>

                      <div className="absolute top-4 right-4">
                        <Badge variant="subtle" size="sm">{insight.readTime}</Badge>
                      </div>
                    </div>

                    <div className="p-5 pt-4 space-y-3">
                      <div className="flex items-center gap-2 text-sm text-text-muted">
                        <time dateTime={insight.publishedAt}>{new Date(insight.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                        <span aria-hidden="true">·</span>
                        <span>{insight.author}</span>
                      </div>

                      <h3 className="text-heading-sm font-bold text-text-primary group-hover:text-brand-primary transition-colors line-clamp-2">
                        {insight.title}
                      </h3>

                      <p className="text-body-sm text-text-secondary line-clamp-2">
                        {insight.excerpt}
                      </p>

                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        <div className="flex flex-wrap gap-1.5">
                          {insight.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="subtle" size="sm">{tag}</Badge>
                          ))}
                          {insight.tags.length > 3 && (
                            <Badge variant="outline" size="sm">+{insight.tags.length - 3}</Badge>
                          )}
                        </div>
                        {insight.externalUrl && (
                          <a
                            href={insight.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-surface hover:bg-surface-elevated text-text-secondary hover:text-brand-primary transition-colors"
                            aria-label="Read on external site"
                          >
                            <ExternalLinkIcon className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-surface border-t border-border">
        <Container size="sm" className="text-center">
          <h2 className="text-heading-lg font-bold text-text-primary mb-4">Want more insights?</h2>
          <p className="text-body-lg text-text-secondary mb-8 max-w-md mx-auto">
            Get new frameworks and essays delivered directly to your inbox. No spam, just actionable thinking for builders.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="#newsletter">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 focus:ring-2 focus:ring-brand-primary outline-none transition-all text-text-primary placeholder:text-text-muted"
              required
            />
            <Button type="submit" size="md" className="whitespace-nowrap">Subscribe</Button>
          </form>
          <p className="mt-4 text-body-sm text-text-muted">Or follow on <a href={brand.contact.twitter} target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">Twitter</a> and <a href={brand.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">LinkedIn</a>.</p>
        </Container>
      </section>
    </div>
  );
}