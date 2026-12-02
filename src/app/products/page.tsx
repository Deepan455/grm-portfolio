import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Section';
import { Button, ExternalLinkIcon } from '@/components/ui/Button';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { allProducts, liveProducts, featuredProducts } from '@/lib/data/products';
import { brand } from '@/lib/brand';

export const metadata: Metadata = {
  title: 'Products',
  description: 'Digital products I\'ve created and sell — courses, templates, tools, and services. Real revenue, real customers, real results.',
  openGraph: {
    title: 'Products | Shekhar Khadka',
    description: 'Digital products I\'ve created and sell — courses, templates, tools, and services.',
    type: 'website',
  },
};

const categories = ['Course', 'Template', 'Tool', 'Community', 'Bundle', 'Coaching', 'Other'] as const;

export default function ProductsPage() {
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
              Digital Products
            </Badge>
            <h1 className="text-display-lg font-extrabold text-text-primary tracking-tight mb-6">
              Products I&apos;ve Built & Sell
            </h1>
            <p className="text-body-lg text-text-secondary">
              This is the core of my business — courses, templates, tools, and services that generate real revenue and serve thousands of creators. Each product is a real business, not a portfolio piece.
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
              All Products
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

      {/* Products Grid */}
      <section className="py-16 lg:py-24">
        <Container size="lg">
          {allProducts.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-24 h-24 rounded-full bg-surface border border-border flex items-center justify-center mx-auto mb-8">
                <svg className="w-12 h-12 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h2 className="text-heading-lg font-bold text-text-primary mb-4">No products yet</h2>
              <p className="text-body-lg text-text-secondary mb-8 max-w-md mx-auto">
                Add your real products to <code className="bg-surface px-2 py-1 rounded text-brand-primary">src/lib/data/products.ts</code>. Each product should include a clear value proposition, target audience, problem solved, key capabilities, pricing model, and current status.
              </p>
            </div>
          ) : (
            <>
              {/* Featured/Live products first */}
              {(featuredProducts.length > 0 || liveProducts.length > 0) && (
                <div className="mb-16">
                  <h2 className="text-heading-md font-bold text-text-primary mb-6">Featured & Live</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {[...featuredProducts, ...liveProducts.filter(p => !featuredProducts.includes(p))].map((product) => (
                      <article key={product.slug} className="group">
                        <Link
                          href={product.websiteUrl || `/products/${product.slug}`}
                          className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl overflow-hidden"
                          aria-label={`View product: ${product.name}`}
                        >
                          <div className="relative aspect-video overflow-hidden rounded-xl bg-surface">
                            {product.screenshot ? (
                              <Image
                                src={product.screenshot}
                                alt=""
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                loading="lazy"
                              />
                            ) : (
                              <div className="flex items-center justify-center h-full w-full text-text-muted">
                                <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                              </div>
                            )}

                            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="absolute top-4 left-4">
                              <StatusBadge status={product.status} size="sm" />
                            </div>

                            <div className="absolute top-4 right-4">
                              <Badge variant="accent" size="sm">{product.category}</Badge>
                            </div>

                            <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                              {product.websiteUrl && (
                                <a
                                  href={product.websiteUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex-1 px-4 py-2 text-center text-sm font-medium text-text-inverse bg-brand-primary hover:bg-brand-primary-hover rounded-lg transition-colors"
                                >
                                  View Product
                                </a>
                              )}
                              {product.docsUrl && (
                                <a
                                  href={product.docsUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex-1 px-4 py-2 text-center text-sm font-medium text-text-primary bg-surface border border-border hover:bg-surface-elevated rounded-lg transition-colors"
                                >
                                  Details
                                </a>
                              )}
                            </div>
                          </div>

                          <div className="p-5 pt-4 space-y-3">
                            <div className="flex items-center gap-3">
                              {product.logo && (
                                <div className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center overflow-hidden flex-shrink-0">
                                  <Image src={product.logo} alt="" width={40} height={40} className="object-contain" />
                                </div>
                              )}
                              <div className="min-w-0">
                                <h3 className="text-heading-sm font-bold text-text-primary group-hover:text-brand-primary transition-colors truncate">
                                  {product.name}
                                </h3>
                                <p className="text-body-sm text-text-secondary truncate">{product.tagline}</p>
                              </div>
                            </div>

                            <p className="text-body-sm text-text-secondary line-clamp-2">{product.description}</p>

                            <div className="flex flex-wrap gap-1.5">
                              {product.keyCapabilities.slice(0, 3).map((capability) => (
                                <Badge key={capability} variant="subtle" size="sm" className="max-w-[120px] truncate">
                                  {capability}
                                </Badge>
                              ))}
                              {product.keyCapabilities.length > 3 && (
                                <Badge variant="outline" size="sm">+{product.keyCapabilities.length - 3}</Badge>
                              )}
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-border">
                              <div className="flex items-center gap-2 text-sm text-text-muted">
                                {product.pricingModel && (
                                  <Badge variant="outline" size="sm">{product.pricingModel}</Badge>
                                )}
                                {product.metrics?.customers && (
                                  <span className="flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                    {product.metrics.customers}
                                  </span>
                                )}
                                {product.metrics?.revenue && (
                                  <span className="flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {product.metrics.revenue}
                                  </span>
                                )}
                              </div>
                              {product.websiteUrl && (
                                <a
                                  href={product.websiteUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-2 rounded-lg bg-surface hover:bg-surface-elevated text-text-secondary hover:text-brand-primary transition-colors"
                                  aria-label={`Launch ${product.name}`}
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
                </div>
              )}

              {/* All products */}
              <div>
                <h2 className="text-heading-md font-bold text-text-primary mb-6">All Products</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {allProducts.map((product) => (
                    <article key={product.slug} className="group">
                      <Link
                        href={product.websiteUrl || `/products/${product.slug}`}
                        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl overflow-hidden"
                        aria-label={`View product: ${product.name}`}
                      >
                        <div className="relative aspect-video overflow-hidden rounded-xl bg-surface">
                          {product.screenshot ? (
                            <Image
                              src={product.screenshot}
                              alt=""
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              loading="lazy"
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full w-full text-text-muted">
                              <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                            </div>
                          )}

                          <div className="absolute top-4 left-4">
                            <StatusBadge status={product.status} size="sm" />
                          </div>

                          <div className="absolute top-4 right-4">
                            <Badge variant="accent" size="sm">{product.category}</Badge>
                          </div>
                        </div>

                        <div className="p-5 pt-4 space-y-3">
                          <div className="flex items-center gap-3">
                            {product.logo && (
                              <div className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center overflow-hidden flex-shrink-0">
                                <Image src={product.logo} alt="" width={40} height={40} className="object-contain" />
                              </div>
                            )}
                            <div className="min-w-0">
                              <h3 className="text-heading-sm font-bold text-text-primary group-hover:text-brand-primary transition-colors truncate">
                                {product.name}
                              </h3>
                              <p className="text-body-sm text-text-secondary truncate">{product.tagline}</p>
                            </div>
                          </div>

                          <p className="text-body-sm text-text-secondary line-clamp-2">{product.description}</p>

                          <div className="flex flex-wrap gap-1.5">
                            {product.keyCapabilities.slice(0, 3).map((capability) => (
                              <Badge key={capability} variant="subtle" size="sm" className="max-w-[120px] truncate">
                                {capability}
                              </Badge>
                            ))}
                            {product.keyCapabilities.length > 3 && (
                              <Badge variant="outline" size="sm">+{product.keyCapabilities.length - 3}</Badge>
                            )}
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-border">
                            <div className="flex items-center gap-2 text-sm text-text-muted">
                              {product.pricingModel && (
                                <Badge variant="outline" size="sm">{product.pricingModel}</Badge>
                              )}
                            </div>
                            {product.websiteUrl && (
                              <a
                                href={product.websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-surface hover:bg-surface-elevated text-text-secondary hover:text-brand-primary transition-colors"
                                aria-label={`Launch ${product.name}`}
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
              </div>
            </>
          )}
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-surface border-t border-border">
        <Container size="sm" className="text-center">
          <h2 className="text-heading-lg font-bold text-text-primary mb-4">Have a product idea?</h2>
          <p className="text-body-lg text-text-secondary mb-8">
            I help creators take products from concept to launch. Let&apos;s discuss your vision.
          </p>
          <Button size="lg" icon={<ExternalLinkIcon />} iconPosition="right" asChild>
            <Link href="/contact">{brand.cta.contact}</Link>
          </Button>
        </Container>
      </section>
    </div>
  );
}