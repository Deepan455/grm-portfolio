'use client';

import { Section, SectionHeader } from '@/components/ui/Section';
import { Badge } from '@/components/ui/Badge';

const processSteps = [
  {
    number: '01',
    name: 'Discover & Diagnose',
    description: 'Deep-dive into your business, audience, products, and the actual constraints — not just the stated goals.',
    details: [
      'Business model audit: revenue streams, margins, unit economics',
      'Audience analysis: size, engagement, monetization efficiency',
      'Product portfolio review: performance, gaps, cannibalization',
      'Competitive positioning: differentiation, moats, threats',
    ],
  },
  {
    number: '02',
    name: 'Strategy & Architecture',
    description: 'Design the right solution, business model, and execution plan with clear trade-offs documented.',
    details: [
      'Revenue stack design: sponsorships, affiliates, products, services',
      'Product ladder architecture: free → entry → core → premium',
      'Growth loop engineering: viral, content, paid, partnership',
      'Resource allocation: time, capital, team, tooling priorities',
    ],
  },
  {
    number: '03',
    name: 'Build & Systematize',
    description: 'Create the assets, funnels, and operational systems with iterative feedback and quality gates.',
    details: [
      'Asset production: lead magnets, courses, templates, tools',
      'Funnel implementation: capture, nurture, convert, retain',
      'Content system: calendar, batching, repurposing, distribution',
      'Automation architecture: email, social, CRM, analytics',
    ],
  },
  {
    number: '04',
    name: 'Launch & Accelerate',
    description: 'Execute launch sequences, activate growth loops, and optimize based on real-time data.',
    details: [
      'Launch orchestration: pre-launch, launch week, post-launch',
      'Growth channel activation: organic, paid, referral, partnership',
      'Conversion optimization: landing pages, email sequences, offers',
      'Performance monitoring: dashboards, alerts, weekly reviews',
    ],
  },
  {
    number: '05',
    name: 'Scale & Compound',
    description: 'Measure what matters, double down on winners, and build the team/systems for sustainable growth.',
    details: [
      'Unit economics optimization: CAC, LTV, payback period, margins',
      'Team building: contractors → employees → leaders',
      'Portfolio expansion: new products, channels, audiences',
      'Strategic optionality: partnerships, M&A, fundraise, exit',
    ],
  },
];

export function Process() {
  return (
    <Section size="xl" background="default" aria-labelledby="process-heading">
      <SectionHeader
        label="Methodology"
        title="How I build and grow digital businesses"
        description="Five phases, zero fluff. This framework scales from first product to portfolio of ventures — the principles remain the same."
        aligned="center"
      />

      <div className="relative">
        {/* Connecting line */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" aria-hidden="true" />

        <div className="space-y-16 lg:space-y-20">
          {processSteps.map((step, index) => (
            <article
              key={step.number}
              className={`relative lg:flex gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
            >
              {/* Step number */}
              <div className="absolute lg:left-1/2 top-0 -translate-x-1/2 w-12 h-12 rounded-full bg-brand-primary text-text-inverse flex items-center justify-center text-lg font-bold z-10 lg:order-1">
                {step.number}
              </div>

              {/* Content */}
              <div className="lg:w-1/2 lg:order-2 lg:pr-12 lg:pl-0 lg:text-right lg:pl-16 lg:pr-0">
                <div className="lg:pl-16 lg:pr-0">
                  <Badge variant="brand" size="sm" className="mb-4 inline-block">
                    Phase {step.number}
                  </Badge>
                  <h3 className="text-heading-lg font-bold text-text-primary mb-3">{step.name}</h3>
                  <p className="text-body-lg text-text-secondary mb-6">{step.description}</p>
                  <ul className="space-y-3 text-body-md text-text-secondary">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Visual placeholder */}
              <div className="lg:w-1/2 lg:order-0 lg:pl-12 lg:pr-0 hidden lg:block">
                <div className="aspect-square bg-surface border border-border rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-brand-accent/5" />
                  <svg className="w-24 h-24 text-brand-primary/20 relative" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d={`M${10 + index} ${10 + index}h4M${10 + index} ${14 + index}h4M${10 + index} ${18 + index}h4`} />
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Mobile version - stacked cards */}
      <div className="lg:hidden mt-12 space-y-6">
        {processSteps.map((step) => (
          <article key={step.number} className="group">
            <div className="bg-surface border border-border rounded-2xl p-6 hover:border-brand-primary transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-primary text-text-inverse flex items-center justify-center text-lg font-bold flex-shrink-0">
                  {step.number}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="brand" size="sm">Phase {step.number}</Badge>
                    <h3 className="text-heading-md font-bold text-text-primary">{step.name}</h3>
                  </div>
                  <p className="text-body-md text-text-secondary mb-4">{step.description}</p>
                  <ul className="space-y-2 text-body-sm text-text-secondary">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}