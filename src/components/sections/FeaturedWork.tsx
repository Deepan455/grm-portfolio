'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button, ExternalLinkIcon } from '@/components/ui/Button';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { Section, SectionHeader } from '@/components/ui/Section';
import { projects, featuredProjects } from '@/lib/data/projects';

export function FeaturedWork() {
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 3);

  if (displayProjects.length === 0) {
    return null;
  }

  return (
    <Section size="xl" background="surface" aria-labelledby="featured-ventures-heading">
      <SectionHeader
        label="Business Ventures"
        title="Ventures, products, and initiatives I&apos;ve built"
        description="From digital products generating six figures to platforms in beta — each venture represents a real business with real customers, not portfolio pieces."
        aligned="left"
        action={
          <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-primary-hover transition-colors">
            View all ventures
            <ExternalLinkIcon className="w-4 h-4" />
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {displayProjects.map((project) => (
          <article key={project.slug} className="group relative">
            <Link
              href={project.caseStudyUrl || `/work/${project.slug}`}
              className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl overflow-hidden"
              aria-label={`View case study: ${project.name}`}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden rounded-xl bg-surface">
                {project.thumbnail ? (
                  <Image
                    src={project.thumbnail}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full w-full text-text-muted">
                    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                )}

                {/* Status badge overlay */}
                <div className="absolute top-4 left-4">
                  <StatusBadge status={project.status} size="sm" />
                </div>

                {/* Category badge overlay */}
                <div className="absolute top-4 right-4">
                  <Badge variant="brand" size="sm">{project.category}</Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 pt-5 space-y-4">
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

                {/* Key outcomes preview */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.outcomes.slice(0, 2).map((outcome, i) => (
                    <Badge key={i} variant="subtle" size="sm" className="line-clamp-1 max-w-[160px]">
                      {outcome}
                    </Badge>
                  ))}
                  {project.outcomes.length > 2 && (
                    <Badge variant="outline" size="sm">+{project.outcomes.length - 2} more outcomes</Badge>
                  )}
                </div>

                {/* Footer with links */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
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

      {/* View all CTA */}
      <div className="mt-12 text-center">
        <Button variant="outline" size="lg" icon={<ExternalLinkIcon />} iconPosition="right" asChild>
          <Link href="/work">Explore All Ventures</Link>
        </Button>
      </div>
    </Section>
  );
}