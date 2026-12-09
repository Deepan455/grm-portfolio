import Image from 'next/image';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card, CardContent } from '@/components/ui/Card';
import { Button, ArrowRightIcon } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { getManagedContent } from '@/lib/managed-content';

const typeLabels: Record<string, string> = {
  client: 'Client',
  student: 'Student',
  partner: 'Partner',
  collaborator: 'Collaborator',
};

const typeVariants: Record<string, 'brand' | 'accent' | 'success' | 'default'> = {
  client: 'brand',
  student: 'accent',
  partner: 'success',
  collaborator: 'default',
};

export async function Testimonials() {
  const allTestimonials = getManagedContent('testimonials');
  const featuredTestimonials = allTestimonials.filter((testimonial) => testimonial.featured);
  const testimonials = featuredTestimonials.length > 0 ? featuredTestimonials : allTestimonials.slice(0, 3);

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <Section size="xl" background="default" aria-labelledby="testimonials-heading">
      <SectionHeader
        label="Social Proof"
        title="What clients, students, and partners say"
        description="Real feedback from people I&apos;ve worked with — course students, consulting clients, platform partners, and collaborators. No fabricated testimonials."
        aligned="center"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <article key={testimonial.id}>
            <Card variant="elevated" padding="lg" className="h-full">
              <CardContent className="flex flex-col h-full">
                {/* Type badge */}
                <div className="mb-4">
                  <Badge variant={typeVariants[testimonial.type] || 'default'} size="sm">
                    {typeLabels[testimonial.type] || testimonial.type}
                  </Badge>
                </div>

                {/* Quote */}
                <blockquote className="flex-1">
                  <div className="text-brand-primary/20 mb-4" aria-hidden="true">
                    <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.433.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.434.917-4 3.638-4 5.849h4v10h-9.996z" />
                    </svg>
                  </div>
                  <p className="text-body-lg text-text-secondary leading-relaxed mb-6">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center overflow-hidden flex-shrink-0">
                    {testimonial.author.avatar ? (
                      <Image
                        src={testimonial.author.avatar}
                        alt=""
                        width={40}
                        height={40}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-brand-primary font-bold text-lg">
                        {testimonial.author.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-text-primary truncate">{testimonial.author.name}</div>
                    <div className="text-body-sm text-text-muted truncate">{testimonial.author.role}, {testimonial.author.company}</div>
                  </div>
                </div>

                {/* Project reference */}
                {testimonial.project && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <span className="text-body-xs text-text-muted">Project: </span>
                    <span className="text-body-sm font-medium text-text-secondary">{testimonial.project.name}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </article>
        ))}
      </div>

      {allTestimonials.length > 3 && (
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" icon={<ArrowRightIcon />} iconPosition="right" asChild>
            <a href="#testimonials">Read More Testimonials</a>
          </Button>
        </div>
      )}
    </Section>
  );
}