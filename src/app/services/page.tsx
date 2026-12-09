import { Metadata } from 'next';
import Link from 'next/link';
import { SectionHeader, Container } from '@/components/ui/Section';
import { Button, ArrowRightIcon } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { getManagedContent } from '@/lib/managed-content';
import { brand } from '@/lib/brand';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Strategic consulting and advisory for creators, brands, and investors in the creator economy. Digital product strategy, audience growth, newsletter business building, and partnership programs.',
  openGraph: {
    title: 'Services | Shekhar Khadka',
    description: 'Strategic consulting for digital product businesses and creator economy ventures.',
    type: 'website',
  },
};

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

export default function ServicesPage() {
  const allServices = getManagedContent('services');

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
              Strategic Services
            </Badge>
            <h1 className="text-display-lg font-extrabold text-text-primary tracking-tight mb-6">
              Services & Advisory
            </h1>
            <p className="text-body-lg text-text-secondary mb-10">
              Not generic consulting — operator-level strategy for digital product businesses, creator economy ventures, and audience-driven companies. Each engagement is tailored to your stage, goals, and constraints.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-text-muted">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background border border-border">
                <svg className="w-4 h-4 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Fixed Price
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background border border-border">
                <svg className="w-4 h-4 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Retainer
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background border border-border">
                <svg className="w-4 h-4 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Equity Advisory
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {allServices.map((service) => (
              <article key={service.slug} className="group">
                <div className="block h-full rounded-2xl focus-within:ring-2 focus-within:ring-brand-primary focus-within:ring-offset-2">
                  <div className="bg-surface border border-border rounded-2xl p-6 lg:p-8 h-full hover:border-brand-primary transition-colors flex flex-col">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-14 h-14 rounded-xl bg-brand-primary-light dark:bg-brand-primary-light text-brand-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        {serviceIcons[service.category as keyof typeof serviceIcons] || serviceIcons['Business Strategy']}
                      </div>
                      <div>
                        <Badge variant="brand" size="sm" className="mb-2 inline-block">
                          {service.category}
                        </Badge>
                        <h3 className="text-heading-lg font-bold text-text-primary group-hover:text-brand-primary transition-colors">
                          <Link href={service.ctaHref} className="focus-visible:outline-none focus-visible:underline">
                            {service.name}
                          </Link>
                        </h3>
                      </div>
                    </div>

                    {/* Tagline */}
                    <p className="text-body-lg text-text-secondary mb-6 flex-1">
                      {service.tagline}
                    </p>

                    {/* Business Problem */}
                    <div className="mb-6 p-4 rounded-xl bg-background border border-border">
                      <h4 className="text-label text-brand-primary mb-2">The Problem</h4>
                      <p className="text-body-sm text-text-secondary">{service.businessProblem}</p>
                    </div>

                    {/* What I Deliver */}
                    <div className="mb-6 flex-1">
                      <h4 className="text-label text-text-primary mb-3">What I Deliver</h4>
                      <ul className="space-y-2">
                        {service.whatIDeliver.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-body-sm text-text-secondary">
                            <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Ideal For */}
                    <div className="mb-6 p-4 rounded-xl bg-brand-primary-light/50 dark:bg-brand-primary-light/10 border border-brand-primary/10">
                      <h4 className="text-label text-brand-primary mb-2">Ideal For</h4>
                      <ul className="flex flex-wrap gap-2">
                        {service.idealFor.map((item, i) => (
                          <li key={i} className="text-body-sm text-text-secondary px-3 py-1.5 rounded-full bg-surface border border-border">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Engagement Info */}
                    <div className="mb-6 flex flex-wrap gap-2">
                      {service.engagementModels.map((model, i) => (
                        <Badge key={i} variant="outline" size="sm">{model}</Badge>
                      ))}
                      <Badge variant="subtle" size="sm">{service.typicalTimeline}</Badge>
                      {service.typicalBudget && (
                        <Badge variant="subtle" size="sm">{service.typicalBudget}</Badge>
                      )}
                    </div>

                    {/* CTA */}
                    <Button variant="primary" size="md" className="w-full justify-center mt-auto" asChild>
                      <Link href={service.ctaHref}>{service.ctaText}</Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Process Section */}
      <section className="py-16 lg:py-24 bg-surface border-y border-border">
        <Container size="lg">
          <SectionHeader
            label="Methodology"
            title="How we work together"
            description="A transparent, iterative approach that reduces risk and ensures alignment at every stage."
            aligned="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mt-12">
            {[
              { step: '01', name: 'Discover', desc: 'Audit your business, audience, products, and constraints.' },
              { step: '02', name: 'Strategize', desc: 'Design revenue stack, product ladder, growth loops, and plan.' },
              { step: '03', name: 'Build', desc: 'Create assets, funnels, systems with weekly check-ins.' },
              { step: '04', name: 'Launch', desc: 'Execute launch, activate channels, optimize in real-time.' },
              { step: '05', name: 'Scale', desc: 'Measure, double down, build team, expand portfolio.' },
            ].map((item) => (
              <div key={item.step} className="text-center p-6">
                <div className="text-5xl font-extrabold text-brand-primary/10 mb-4">{item.step}</div>
                <h4 className="text-heading-sm font-bold text-text-primary mb-2">{item.name}</h4>
                <p className="text-body-sm text-text-secondary">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24">
        <Container size="lg">
          <SectionHeader
            label="FAQ"
            title="Common questions"
            description="Straight answers to the questions I hear most often about working together."
            aligned="center"
          />

          <div className="max-w-3xl mx-auto mt-12 space-y-4">
            {[
              { q: 'How do you price engagements?', a: 'I offer fixed-price for well-defined scopes (Strategy Sprints, Build Sprints), monthly retainers for ongoing advisory, and selective equity advisory for high-potential ventures. We\'ll discuss what fits your situation best.' },
              { q: 'What\'s a Strategy Sprint?', a: 'A 2-4 week intensive where we audit your business, validate ideas, design the strategy, and deliver a 90-day execution plan. You get a comprehensive strategy document + follow-up session. Fixed price, clear deliverables.' },
              { q: 'Do you work with non-technical founders?', a: 'Yes, exclusively. My clients are creators, experts, and business builders — not engineers. I translate strategy into executable plans and connect you with the right technical partners if needed.' },
              { q: 'What if I already have a team?', a: 'I can advise leadership, design systems for your team to execute, or fill specific gaps (growth, product, partnerships). Retainer engagements work well for this.' },
              { q: 'How do you handle communication?', a: 'Weekly sync calls (30-60 min), shared Notion workspace for async work, Slack/email for quick questions, monthly business reviews. You\'ll always know status and next steps.' },
              { q: 'What happens after the engagement?', a: 'You own all deliverables and systems. 30 days of post-engagement support included. Many clients continue on retainer for ongoing optimization, new initiatives, or board-level advisory.' },
            ].map((faq, i) => (
              <details key={i} className="group bg-surface border border-border rounded-xl overflow-hidden">
                <summary className="p-6 flex items-center justify-between cursor-pointer list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2">
                  <h4 className="text-heading-sm font-bold text-text-primary pr-4">{faq.q}</h4>
                  <svg className="w-5 h-5 flex-shrink-0 text-text-muted group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 border-t border-border">
                  <p className="text-body-md text-text-secondary">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-surface border-t border-border">
        <Container size="sm" className="text-center">
          <h2 className="text-heading-lg font-bold text-text-primary mb-4">Ready to start?</h2>
          <p className="text-body-lg text-text-secondary mb-8">
            Let&apos;s discuss your business, goals, and constraints. No pressure &mdash; just an honest conversation about what&apos;s possible.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" icon={<ArrowRightIcon />} iconPosition="right" asChild>
              <Link href="/contact">{brand.cta.primary}</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/work">See My Ventures</Link>
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}