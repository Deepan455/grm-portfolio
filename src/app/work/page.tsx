import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Section';
import { Button, ExternalLinkIcon } from '@/components/ui/Button';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { allProjects } from '@/lib/data/projects';
import { brand } from '@/lib/brand';

export const metadata: Metadata = {
  title: 'Ventures',
  description: 'Business ventures, digital products, marketing campaigns, and initiatives I\'ve built. Real businesses with real customers and revenue.',
  openGraph: {
    title: 'Ventures | Shekhar Khadka',
    description: 'Business ventures, digital products, and initiatives I\'ve built.',
    type: 'website',
  },
};

const categories = ['Digital Product', 'Online Course', 'SaaS', 'Content Platform', 'Marketing Campaign', 'Community', 'Consulting', 'Other'] as const;

export default function WorkPage() {
  return (
    <div className="bg-background text-text-primary min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 bg-surface border-b border-border overflow-hidden">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/5 rounded-full blur-3xl" />
        </div>

        <Container size="lg">
          <div className="max-w-3xl text-center">
            <Badge variant="brand" size="md" className="mb-6 inline-block">
              Business Ventures
            </Badge>
            <h1 className="text-display-lg font-extrabold text-text-primary tracking-tight mb-6">
              Ventures & Initiatives
            </h1>
            <p className="text-body-lg text-text-secondary">
              A curated collection of digital products, courses, platforms, and campaigns I&apos;ve built and grown. Each represents a real business with real customers — not portfolio pieces or hypothetical exercises.
            </p>
          </div>
        </Container>
      </section>

      {/* Filter */}
      <section className="py-8 bg-background border-b border-border sticky top-16 z-40">
        <Container size="lg">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              className="px-4 py-2 rounded-full text-sm font-medium bg-brand-primary text-text-inverse"
              aria-pressed="true"
            >
              All Ventures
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

      {/* Projects Grid */}
      <section className="py-16 lg:py-24">
        <Container size="lg">
          {allProjects.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-24 h-24 rounded-full bg-surface border border-border flex items-center justify-center mx-auto mb-8">
                <svg className="w-12 h-12 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h2 className="text-heading-lg font-bold text-text-primary mb-4">No ventures yet</h2>
              <p className="text-body-lg text-text-secondary mb-8 max-w-md mx-auto">
                Add your real ventures to <code className="bg-surface px-2 py-1 rounded text-brand-primary">src/lib/data/projects.ts</code>. Each venture should include the problem solved, your role, outcomes, and visual assets.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {allProjects.map((project) => (
                  <article key={project.slug}>
                    <Link
                      href={project.caseStudyUrl || `/work/${project.slug}`}
                      className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl overflow-hidden group"
                      aria-label={`View case study: ${project.name}`}
                    >
                      <div className="relative aspect-video overflow-hidden rounded-xl bg-surface">
                        {project.thumbnail ? (
                          <Image
                            src={project.thumbnail}
                            alt=""
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            loading="lazy"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full w-full text-text-muted">
                            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                        )}

                        <div className="absolute top-4 left-4">
                          <StatusBadge status={project.status} size="sm" />
                        </div>

                        <div className="absolute top-4 right-4">
                          <Badge variant="brand" size="sm">{project.category}</Badge>
                        </div>

                        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>

                      <div className="p-5 pt-4 space-y-3">
                        <div className="flex items-center gap-2 text-sm text-text-muted">
                          <span className="text-label tracking-wider">{project.clientType || 'Independent'}</span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={project.startDate}>{project.startDate}</time>
                        </div>

                        <h3 className="text-heading-sm font-bold text-text-primary group-hover:text-brand-primary transition-colors">
                          {project.name}
                        </h3>

                        <p className="text-body-sm text-text-secondary line-clamp-2">
                          {project.tagline}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {project.outcomes.slice(0, 3).map((outcome, i) => (
                            <Badge key={i} variant="subtle" size="sm" className="line-clamp-1 max-w-[140px]">
                              {outcome}
                            </Badge>
                          ))}
                          {project.outcomes.length > 3 && (
                            <Badge variant="outline" size="sm">+{project.outcomes.length - 3} more</Badge>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-border">
                          <span className="text-sm font-medium text-text-secondary">
                            {project.liveUrl ? 'Live Business' : 'Case Study'}
                          </span>
                          <div className="flex items-center gap-2">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-surface hover:bg-surface-elevated text-text-secondary hover:text-brand-primary transition-colors"
                                aria-label={`Visit ${project.name}`}
                              >
                                <ExternalLinkIcon className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </>
          )}
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-surface border-t border-border">
        <Container size="sm" className="text-center">
          <h2 className="text-heading-lg font-bold text-text-primary mb-4">Want to go deeper?</h2>
          <p className="text-body-lg text-text-secondary mb-8">
            I have additional ventures under NDA or in stealth. Let&apos;s talk about what I&apos;m building next.
          </p>
          <Button size="lg" icon={<ExternalLinkIcon />} iconPosition="right" asChild>
            <Link href="/contact">{brand.cta.contact}</Link>
          </Button>
        </Container>
      </section>
    </div>
  );
}