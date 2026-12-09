/**
 * Business Services Data
 * Consulting, partnerships, and strategic services for creators and businesses
 * Starter records used to seed admin-managed SQLite content.
 */

export interface Service {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  icon: string; // Lucide icon name or custom SVG path
  category: 'Business Strategy' | 'Marketing Consulting' | 'Product Strategy' | 'Growth Advisory' | 'Partnerships';
  businessProblem: string;
  whatIDeliver: string[];
  idealFor: string[];
  engagementModels: string[];
  typicalTimeline: string;
  typicalBudget?: string;
  deliverables: string[];
  process: {
    step: number;
    name: string;
    description: string;
  }[];
  featured: boolean;
  ctaText: string;
  ctaHref: string;
}

export const services: Service[] = [
  {
    id: 'svc-1',
    slug: 'digital-product-strategy',
    name: 'Digital Product Strategy',
    tagline: 'Validate, design, and plan your digital product business from idea to launch',
    description: 'Strategic guidance for creators and experts turning knowledge into profitable digital products.',
    longDescription: `You have expertise. You want to productize it. But the path from "I know things" to "I have a profitable product business" is littered with failed courses, unsold templates, and abandoned memberships.

I help you avoid the common traps: building without validation, overcomplicating the first version, launching to silence, and underpricing.

This is not "course creation coaching." It's product strategy applied to digital products: market positioning, pricing architecture, funnel design, launch mechanics, and scaling systems.`,
    icon: 'lightbulb',
    category: 'Product Strategy',
    businessProblem: 'Experts and creators with valuable knowledge but no systematic approach to productizing it. Risk of building unwanted products, failed launches, and wasted months.',
    whatIDeliver: [
      'Product-market fit validation using scorecard framework',
      'Product ladder design: free → low-ticket → flagship → high-ticket',
      'Pricing strategy with psychological models and tier structure',
      'Launch strategy: pre-launch, launch, post-launch phases',
      'Funnel architecture: lead magnet → nurture → sales → upsell',
      'Metrics framework: what to track at each stage',
      'Risk assessment and mitigation plan',
    ],
    idealFor: [
      'Experts/coaches/consultants creating first digital product',
      'Creators with failed launches wanting a strategic reset',
      'Agencies productizing services into scalable offerings',
      'SaaS founders adding info-products for lead generation',
    ],
    engagementModels: ['Fixed Price (Strategy Sprint)', 'Retainer (Ongoing Advisory)'],
    typicalTimeline: '2-4 weeks for Strategy Sprint; 3-6 months for retainer',
    typicalBudget: '$5,000 - $15,000 for Sprint; $3,000+/mo for retainer',
    deliverables: [
      'Product Strategy Document (15-20 pages)',
      'Validation Scorecard results',
      'Product Ladder & Pricing Architecture',
      'Launch Calendar & Funnel Map',
      '90-Day Execution Plan',
      'Follow-up session (60 min)',
    ],
    process: [
      { step: 1, name: 'Discovery', description: 'Deep-dive into expertise, audience, goals, and current assets.' },
      { step: 2, name: 'Validation', description: 'Test product ideas against market demand using scorecard framework.' },
      { step: 3, name: 'Strategy', description: 'Design product ladder, pricing, funnel, and launch mechanics.' },
      { step: 4, name: 'Plan', description: 'Create 90-day execution roadmap with milestones and resources.' },
      { step: 5, name: 'Handoff', description: 'Present strategy, answer questions, define next steps.' },
    ],
    featured: true,
    ctaText: 'Book Strategy Sprint',
    ctaHref: '/contact?service=product-strategy',
  },
  {
    id: 'svc-2',
    slug: 'audience-growth-consulting',
    name: 'Audience Growth Consulting',
    tagline: 'Build a systematic audience growth engine on your platform of choice',
    description: 'Strategic advisory for creators and businesses building owned audiences — newsletters, social, or multi-platform.',
    longDescription: `Audience growth isn't viral luck. It's a system: platform selection, content strategy, distribution mechanics, conversion optimization, and compounding loops.

Most creators copy tactics without understanding strategy. They post consistently but grow slowly. They chase trends instead of building assets.

I help you build a growth system tailored to your niche, personality, and business model. Not generic advice — a custom playbook.`,
    icon: 'trending-up',
    category: 'Marketing Consulting',
    businessProblem: 'Creators and businesses posting consistently but growing slowly. No clear strategy, platform confusion, content that doesn\'t convert, plateaued growth.',
    whatIDeliver: [
      'Platform strategy: where to focus and why (not everywhere)',
      'Content pillar framework: 3-5 themes that attract ideal audience',
      'Content system: ideation → creation → distribution → analysis',
      'Growth loops: referral, SEO, cross-platform, partnership mechanics',
      'Conversion optimization: profile, lead magnet, landing page',
      'Analytics dashboard: leading and lagging indicators',
      '90-day content calendar with themes and formats',
    ],
    idealFor: [
      'Creators at 1K-10K followers ready to scale systematically',
      'Businesses building founder-led personal brands',
      'Newsletter operators wanting faster subscriber growth',
      'Agencies offering audience growth as a service',
    ],
    engagementModels: ['Fixed Price (Growth Audit + Plan)', 'Retainer (Monthly Advisory)'],
    typicalTimeline: '3-4 weeks for Audit + Plan; ongoing for retainer',
    typicalBudget: '$4,000 - $10,000 for Audit + Plan; $2,500+/mo for retainer',
    deliverables: [
      'Growth Audit Report (current state, gaps, opportunities)',
      'Platform & Content Strategy Document',
      'Content System Playbook (templates, workflows, tools)',
      'Growth Loops Diagram & Implementation Guide',
      '90-Day Content Calendar',
      'Monthly strategy calls (retainer only)',
    ],
    process: [
      { step: 1, name: 'Audit', description: 'Analyze current presence, content, metrics, and competitive landscape.' },
      { step: 2, name: 'Strategy', description: 'Define platform focus, content pillars, growth loops, and conversion path.' },
      { step: 3, name: 'System Design', description: 'Build content workflow, distribution checklist, and analytics framework.' },
      { step: 4, name: 'Launch', description: 'Execute first 30 days together with weekly check-ins.' },
      { step: 5, name: 'Optimize', description: 'Monthly review, iterate based on data, scale what works.' },
    ],
    featured: true,
    ctaText: 'Request Growth Audit',
    ctaHref: '/contact?service=audience-growth',
  },
  {
    id: 'svc-3',
    slug: 'newsletter-business-building',
    name: 'Newsletter Business Building',
    tagline: 'Turn your newsletter into a profitable media asset — growth, monetization, operations',
    description: 'End-to-end partnership for creators serious about newsletter as a business. Strategy, content systems, sponsor acquisition, and scaling.',
    longDescription: `A newsletter can be a hobby or a business. The difference: systems.

Hobby: write when inspired, monetize accidentally, grow randomly.
Business: content calendar, growth funnels, sponsor pipeline, product ladder, team, processes.

I partner with creators to build the business infrastructure around their newsletter. This is hands-on: we set up the tech, build the funnels, create the sponsor kit, design the product ladder, and establish the operational rhythm.

Best for creators at 2K+ subscribers who want to hit 10K+ and $5K+/month revenue.`,
    icon: 'mail',
    category: 'Business Strategy',
    businessProblem: 'Newsletter creators with engaged audiences but no business model. Inconsistent growth, ad-hoc sponsorships, no product revenue, operational chaos.',
    whatIDeliver: [
      'Newsletter business model design: revenue streams, pricing, cadence',
      'Growth system: lead magnets, landing pages, referral, paid acquisition',
      'Content operations: calendar, templates, batching, repurposing workflow',
      'Sponsorship system: media kit, pricing, outreach templates, CRM',
      'Product ladder: free → paid newsletter → course → community → coaching',
      'Tech stack setup: ESP, landing pages, analytics, automation',
      'Hiring plan: when and who to hire (editor, growth, ops)',
    ],
    idealFor: [
      'Newsletter creators at 2K+ subs ready to professionalize',
      'Creators adding newsletter as primary business channel',
      'Media brands launching newsletter divisions',
      'Experts using newsletter for lead generation',
    ],
    engagementModels: ['Fixed Price (Build Sprint)', 'Retainer (Ongoing Partnership)'],
    typicalTimeline: '6-8 weeks for Build Sprint; 6-12 months for partnership',
    typicalBudget: '$8,000 - $20,000 for Build Sprint; $4,000+/mo for partnership',
    deliverables: [
      'Newsletter Business Plan (revenue model, growth targets, org design)',
      'Growth Funnel Implementation (lead magnets, pages, sequences)',
      'Sponsor Kit & Outreach System (media kit, CRM, templates)',
      'Content Operations Playbook (calendar, workflows, SOPs)',
      'Product Ladder Design & First Product Spec',
      'Tech Stack Setup & Documentation',
      'Monthly Business Reviews (partnership only)',
    ],
    process: [
      { step: 1, name: 'Business Design', description: 'Define revenue model, audience, positioning, and 12-month targets.' },
      { step: 2, name: 'Infrastructure', description: 'Set up ESP, landing pages, analytics, automation, sponsor CRM.' },
      { step: 3, name: 'Growth Systems', description: 'Build lead magnets, referral program, paid acquisition tests.' },
      { step: 4, name: 'Monetization', description: 'Create sponsor kit, launch first product, set up affiliate program.' },
      { step: 5, name: 'Operations', description: 'Document SOPs, hire support, establish review cadence.' },
    ],
    featured: true,
    ctaText: 'Explore Partnership',
    ctaHref: '/contact?service=newsletter-business',
  },
  {
    id: 'svc-4',
    slug: 'creator-economy-advisory',
    name: 'Creator Economy Advisory',
    tagline: 'Strategic guidance for brands, investors, and platforms navigating the creator economy',
    description: 'Independent advisory for organizations building for, investing in, or partnering with creators. Market intelligence, strategy, and execution support.',
    longDescription: `The creator economy is the new consumer economy. But most brands, investors, and platforms approach it with outdated models: treating creators like influencers, ignoring the business layer, missing the infrastructure opportunity.

I provide independent, creator-centric perspective. No agency conflicts. No platform bias. Just deep operator knowledge from building in this space daily.

Engagements range from one-off strategy sessions to ongoing advisory roles.`,
    icon: 'users',
    category: 'Growth Advisory',
    businessProblem: 'Organizations making creator economy decisions without operator insight. Wasted budgets, failed partnerships, missed opportunities, cultural misalignment.',
    whatIDeliver: [
      'Market landscape briefings: trends, players, opportunities, risks',
      'Creator partnership strategy: identification, outreach, negotiation, structure',
      'Investment thesis support: due diligence, market sizing, competitive analysis',
      'Product strategy for creator tools: positioning, roadmap, go-to-market',
      'Brand-creator collaboration frameworks: authentic, effective, measurable',
      'Team capability building: workshops, hiring guidance, process design',
      'Board/investor deck support: creator economy slides, data, narratives',
    ],
    idealFor: [
      'Brands building creator marketing programs',
      'Investors evaluating creator economy opportunities',
      'Platforms/tools building for creators',
      'Agencies expanding into creator services',
      'Corporate venture arms exploring the space',
    ],
    engagementModels: ['Fixed Price (Per Project)', 'Retainer (Monthly Advisory)', 'Equity Advisory (Selective)'],
    typicalTimeline: '2-6 weeks per project; ongoing for retainer',
    typicalBudget: '$10,000 - $50,000 per project; $5,000+/mo for retainer',
    deliverables: [
      'Custom to engagement: strategy decks, market analyses, due diligence memos',
      'Creator landscape maps and partnership databases',
      'Workshop materials and team training sessions',
      'Ongoing Slack/email access for questions (retainer)',
      'Quarterly market update briefings (retainer)',
    ],
    process: [
      { step: 1, name: 'Scope', description: 'Define questions, decisions needed, and success criteria.' },
      { step: 2, name: 'Research', description: 'Primary (creator interviews) + secondary (data, reports) research.' },
      { step: 3, name: 'Synthesis', description: 'Identify patterns, opportunities, risks, and strategic options.' },
      { step: 4, name: 'Recommend', description: 'Present findings with clear, actionable recommendations.' },
      { step: 5, name: 'Support', description: 'Implementation guidance, introductions, follow-up analysis.' },
    ],
    featured: false,
    ctaText: 'Discuss Advisory Needs',
    ctaHref: '/contact?service=creator-economy-advisory',
  },
  {
    id: 'svc-5',
    slug: 'brand-partnership-strategy',
    name: 'Brand Partnership Strategy',
    tagline: 'Design and execute creator partnership programs that drive real business results',
    description: 'For brands: move beyond one-off sponsorships to systematic creator partnerships. Strategy, creator identification, negotiation, and measurement.',
    longDescription: `Most brand-creator partnerships fail because they're transactional: pay, post, pray.

Effective partnerships are relational: aligned values, integrated campaigns, long-term ambassadors, measurable impact.

I help brands build partnership programs that creators actually want to join and that drive business metrics — not just vanity impressions.

This combines my creator-side experience (knowing what creators value) with business strategy (knowing what brands need).`,
    icon: 'handshake',
    category: 'Partnerships',
    businessProblem: 'Brands wasting budget on mismatched creators, one-off campaigns with no retention, creator friction, compliance risks, inability to measure ROI.',
    whatIDeliver: [
      'Partnership program design: tiers, compensation, expectations, compliance',
      'Creator identification & vetting: audience fit, values alignment, performance history',
      'Outreach & negotiation: templates, rate benchmarks, contract structures',
      'Campaign frameworks: integrated content, tracking, amplification, UGC rights',
      'Measurement dashboard: attribution, brand lift, sales impact, creator health',
      'Relationship management: communication cadence, renewal process, escalation',
      'Team training: internal workshops on creator economy fluency',
    ],
    idealFor: [
      'Brands launching or scaling creator programs',
      'Agencies offering creator marketing to clients',
      'Startups with creator-acquisition strategies',
      'DTC brands needing authentic distribution',
    ],
    engagementModels: ['Fixed Price (Program Design)', 'Retainer (Program Management)'],
    typicalTimeline: '4-8 weeks for design; 6-12 months for management',
    typicalBudget: '$15,000 - $40,000 for design; $6,000+/mo for management',
    deliverables: [
      'Creator Partnership Program Playbook',
      'Vetted Creator Database (50-100 profiles per tier)',
      'Outreach & Negotiation Toolkit (templates, scripts, rate cards)',
      'Campaign Framework Library (by objective: awareness, conversion, UGC)',
      'Measurement Dashboard Setup (UTM, affiliate, brand lift)',
      'Monthly Program Reviews (management only)',
    ],
    process: [
      { step: 1, name: 'Foundation', description: 'Define objectives, budget, brand values, and success metrics.' },
      { step: 2, name: 'Discovery', description: 'Identify and vet creators across tiers using proprietary criteria.' },
      { step: 3, name: 'Design', description: 'Build program structure, compensation models, and campaign frameworks.' },
      { step: 4, name: 'Launch', description: 'Execute pilot campaigns with select creators, measure, iterate.' },
      { step: 5, name: 'Scale', description: 'Expand creator roster, automate operations, optimize based on data.' },
    ],
    featured: false,
    ctaText: 'Build Creator Program',
    ctaHref: '/contact?service=brand-partnerships',
  },
];

export const featuredServices = services.filter((s) => s.featured);
export const allServices = services;
export const getServiceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const getServicesByCategory = (category: Service['category']) => services.filter((s) => s.category === category);