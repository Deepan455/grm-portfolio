import Link from 'next/link';
import { Button, ArrowRightIcon } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Section, SectionHeader } from '@/components/ui/Section';
import { getManagedContent } from '@/lib/managed-content';

// Icon components for services
const serviceIcons = {
  'Business Strategy': (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  'Marketing Consulting': (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  'Product Strategy': (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  'Growth Advisory': (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
  ),
  'Partnerships': (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
    </svg>
  ),
};

export async function ServicesOverview() {
  const featuredServices = getManagedContent('services').filter((service) => service.featured);
  const services = featuredServices.length > 0 ? featuredServices : [];

  if (services.length === 0) {
    return null;
  }

  return (
    <Section size="xl" background="surface" aria-labelledby="services-heading">
      <SectionHeader
        label="Strategic Services"
        title="How I help creators and businesses grow"
        description="Not generic consulting — operator-level strategy for digital product businesses, creator economy ventures, and audience-driven companies. Each engagement is tailored to your stage and goals."
        aligned="left"
        action={
          <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-primary-hover transition-colors">
            View all services
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <article key={service.slug} className="group">
            <div className="h-full rounded-2xl focus-within:ring-2 focus-within:ring-brand-primary focus-within:ring-offset-2">
              <div className="bg-surface border border-border rounded-2xl p-6 lg:p-8 h-full hover:border-brand-primary transition-colors flex flex-col">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-brand-primary-light dark:bg-brand-primary-light text-brand-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {serviceIcons[service.category as keyof typeof serviceIcons] || serviceIcons['Business Strategy']}
                </div>

                {/* Category badge */}
                <Badge variant="brand" size="sm" className="mb-4 w-fit">
                  {service.category}
                </Badge>

                {/* Title */}
                <h3 className="text-heading-sm font-bold text-text-primary mb-3 group-hover:text-brand-primary transition-colors">
                  <Link href={service.ctaHref} className="focus-visible:outline-none focus-visible:underline">
                    {service.name}
                  </Link>
                </h3>

                {/* Tagline */}
                <p className="text-body-md text-text-secondary mb-6 flex-1">
                  {service.tagline}
                </p>

                {/* What I deliver preview */}
                <ul className="space-y-2 mb-6 flex-1">
                  {service.whatIDeliver.slice(0, 4).map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-body-sm text-text-secondary">
                      <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                  {service.whatIDeliver.length > 4 && (
                    <li className="flex items-start gap-2 text-body-sm text-text-muted">
                      <span>+{service.whatIDeliver.length - 4} more deliverables</span>
                    </li>
                  )}
                </ul>

                {/* Engagement models */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.engagementModels.slice(0, 3).map((model, i) => (
                    <Badge key={i} variant="outline" size="sm">{model}</Badge>
                  ))}
                  {service.engagementModels.length > 3 && (
                    <Badge variant="subtle" size="sm">+{service.engagementModels.length - 3} more</Badge>
                  )}
                </div>

                {/* CTA */}
                <Button variant="outline" size="md" className="w-full justify-center mt-auto" asChild>
                  <Link href={service.ctaHref}>{service.ctaText}</Link>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button variant="outline" size="lg" icon={<ArrowRightIcon />} iconPosition="right" asChild>
          <Link href="/services">View All Services</Link>
        </Button>
      </div>
    </Section>
  );
}