import Link from 'next/link';
import Image from 'next/image';
import { Button, ExternalLinkIcon } from '@/components/ui/Button';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { Section, SectionHeader } from '@/components/ui/Section';
import { getManagedContent } from '@/lib/managed-content';

export async function FeaturedProducts() {
  const products = getManagedContent('products');
  const featuredProducts = products.filter((product) => product.featured);
  const liveProducts = products.filter((product) => product.status === 'Live');
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : liveProducts.slice(0, 3);

  if (displayProducts.length === 0) {
    return null;
  }

  return (
    <Section size="xl" background="default" aria-labelledby="featured-products-heading" className="relative">
      {/* Subtle accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-primary to-brand-accent rounded-r-full" aria-hidden="true" />

      <SectionHeader
        label="Digital Products"
        title="Products I&apos;ve created and sell"
        description="These are my commercial products — courses, templates, tools, and services. Each generates real revenue and serves thousands of creators. This is the core of my business."
        aligned="left"
        action={
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-primary-hover transition-colors">
            View all products
            <ExternalLinkIcon className="w-4 h-4" />
          </Link>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {displayProducts.map((product) => (
          <article key={product.slug} className="group relative">
            <div className="block overflow-hidden rounded-2xl">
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

                {/* Status badge */}
                <div className="absolute top-4 left-4">
                  <StatusBadge status={product.status} size="sm" />
                </div>

                {/* Category */}
                <div className="absolute top-4 right-4">
                  <Badge variant="brand" size="sm">{product.category}</Badge>
                </div>

                {/* Quick actions on hover */}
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

              <div className="p-6 pt-5 space-y-4">
                <div className="flex items-center gap-3">
                  {product.logo && (
                    <div className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center overflow-hidden flex-shrink-0">
                      <Image src={product.logo} alt="" width={40} height={40} className="object-contain" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="text-heading-sm font-bold text-text-primary truncate group-hover:text-brand-primary transition-colors">
                      <Link
                        href={product.websiteUrl || `/products/${product.slug}`}
                        className="focus-visible:outline-none focus-visible:underline"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="text-body-sm text-text-secondary truncate">{product.tagline}</p>
                  </div>
                </div>

                <p className="text-body-sm text-text-secondary line-clamp-2">{product.description}</p>

                <div className="flex flex-wrap gap-1.5">
                  {product.keyCapabilities.slice(0, 3).map((capability) => (
                    <Badge key={capability} variant="subtle" size="sm" className="max-w-[140px] truncate">
                      {capability}
                    </Badge>
                  ))}
                  {product.keyCapabilities.length > 3 && (
                    <Badge variant="outline" size="sm">+{product.keyCapabilities.length - 3} more</Badge>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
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
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button variant="outline" size="lg" icon={<ExternalLinkIcon />} iconPosition="right" asChild>
          <Link href="/products">Explore All Products</Link>
        </Button>
      </div>
    </Section>
  );
}