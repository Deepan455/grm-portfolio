/**
 * Business Ventures & Projects Data
 * Real ventures, digital products, marketing campaigns, and business initiatives
 * Update this file to add/modify ventures
 */

export interface Project {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: 'Digital Product' | 'Online Course' | 'SaaS' | 'Content Platform' | 'Marketing Campaign' | 'Community' | 'Consulting' | 'Other';
  problem: string;
  role: string;
  description: string;
  technologies: string[];
  keyFeatures: string[];
  outcomes: string[];
  screenshots: string[];
  thumbnail: string;
  liveUrl?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
  status: 'Live' | 'Beta' | 'In Development' | 'Archived' | 'Sold';
  featured: boolean;
  startDate: string;
  endDate?: string;
  clientType?: 'Independent' | 'Client' | 'Partner';
}

export const projects: Project[] = [
  {
    id: 'proj-1',
    slug: 'digital-product-masterclass',
    name: 'Digital Product Masterclass',
    tagline: 'Comprehensive course teaching creators how to build, launch, and scale digital products',
    category: 'Online Course',
    problem: 'Creators and experts have valuable knowledge but struggle to package it into sellable digital products. They need a systematic approach from idea validation to launch and scaling.',
    role: 'Founder & Course Creator',
    description: 'A flagship 8-week cohort-based course that has helped 500+ creators launch their first digital product. Covers product ideation, validation, creation, marketing funnels, launch strategies, and scaling. Includes templates, swipe files, and live coaching.',
    technologies: ['Kajabi', 'ConvertKit', 'Zoom', 'Notion', 'Figma', 'Stripe'],
    keyFeatures: [
      '8-week structured curriculum with weekly live sessions',
      'Product validation framework with scorecards',
      'Complete marketing funnel templates (email sequences, sales pages)',
      'Launch playbook with day-by-day execution guide',
      'Private community with peer feedback and accountability',
      'Lifetime access to updates and future cohorts',
    ],
    outcomes: [
      '500+ students across 12 cohorts',
      '$450K+ in course revenue',
      '87% completion rate (industry avg: 15%)',
      'Students launched 200+ digital products',
      'Featured in Creator Economy newsletter',
    ],
    screenshots: [
      '/projects/dpm/curriculum.jpg',
      '/projects/dpm/community.jpg',
      '/projects/dpm/launch-dashboard.jpg',
    ],
    thumbnail: '/projects/dpm/thumb.jpg',
    liveUrl: 'https://digitalproductmasterclass.com',
    githubUrl: undefined,
    caseStudyUrl: '/work/digital-product-masterclass',
    status: 'Live',
    featured: true,
    startDate: '2022-06',
    endDate: undefined,
    clientType: 'Independent',
  },
  {
    id: 'proj-2',
    slug: 'creator-toolkit',
    name: 'Creator Toolkit',
    tagline: 'Notion-based operating system for content creators to plan, produce, and monetize',
    category: 'Digital Product',
    problem: 'Creators juggle multiple tools for content planning, production tracking, sponsor management, and revenue tracking. They need a unified workspace that actually works for their workflow.',
    role: 'Founder & Product Designer',
    description: 'A comprehensive Notion template system used by 3,000+ creators. Includes content calendar, idea capture, production pipeline, sponsor CRM, revenue dashboard, and goal tracking. Built from real creator workflows, not theoretical templates.',
    technologies: ['Notion', 'Make/Zapier', 'ConvertKit', 'Stripe', 'Google Analytics'],
    keyFeatures: [
      'Content calendar with multi-platform publishing views',
      'Idea capture and validation scoring system',
      'Production pipeline: idea → draft → edit → publish',
      'Sponsor CRM with outreach templates and deal tracking',
      'Revenue dashboard connecting Stripe, affiliates, sponsorships',
      'Quarterly planning and goal-setting framework',
      'Automation recipes for Make/Zapier integration',
    ],
    outcomes: [
      '3,000+ creators using the system',
      '$180K in template sales',
      '4.9/5 average rating from 400+ reviews',
      'Featured in Notion\'s official template gallery',
      'Expanded to 3 specialized versions (YouTube, Newsletter, Course)',
    ],
    screenshots: [
      '/projects/creator-toolkit/dashboard.jpg',
      '/projects/creator-toolkit/content-calendar.jpg',
      '/projects/creator-toolkit/revenue-tracker.jpg',
    ],
    thumbnail: '/projects/creator-toolkit/thumb.jpg',
    liveUrl: 'https://creatortoolkit.notion.site',
    githubUrl: undefined,
    caseStudyUrl: '/work/creator-toolkit',
    status: 'Live',
    featured: true,
    startDate: '2023-01',
    endDate: undefined,
    clientType: 'Independent',
  },
  {
    id: 'proj-3',
    slug: 'newsletter-growth-engine',
    name: 'Newsletter Growth Engine',
    tagline: 'Done-for-you newsletter growth service helping creators hit 10K+ subscribers',
    category: 'Consulting',
    problem: 'Creators know newsletters are valuable but struggle with consistent growth, content strategy, and monetization. They need expert execution, not just advice.',
    role: 'Founder & Growth Strategist',
    description: 'A premium growth service combining strategy, content production, and technical setup. We handle everything: lead magnet creation, landing pages, email sequences, cross-platform content repurposing, and sponsor acquisition. 3-month engagement model.',
    technologies: ['Beehiiv/ConvertKit', 'Webflow', 'Twitter/X', 'LinkedIn', 'SparkLoop', 'Stripe'],
    keyFeatures: [
      'Custom growth strategy based on niche and goals',
      'Lead magnet creation (PDF, mini-course, template)',
      'High-converting landing page design and copy',
      'Automated welcome and nurture sequences',
      'Weekly content repurposing from long-form to social',
      'Sponsor outreach and deal negotiation',
      'Monthly growth reports with actionable insights',
    ],
    outcomes: [
      '15 clients served, avg 3.2x subscriber growth',
      '3 clients hit 10K+ subs within 90 days',
      '$200K+ in sponsorship revenue generated for clients',
      'Retained 12/15 clients for ongoing management',
    ],
    screenshots: [
      '/projects/nge/case-study-1.jpg',
      '/projects/nge/case-study-2.jpg',
      '/projects/nge/growth-dashboard.jpg',
    ],
    thumbnail: '/projects/nge/thumb.jpg',
    liveUrl: undefined,
    githubUrl: undefined,
    caseStudyUrl: '/work/newsletter-growth-engine',
    status: 'Live',
    featured: true,
    startDate: '2023-09',
    endDate: undefined,
    clientType: 'Client',
  },
  {
    id: 'proj-4',
    slug: 'audience-first-framework',
    name: 'Audience First Framework',
    tagline: 'Free email course teaching the audience-first approach to building online businesses',
    category: 'Digital Product',
    problem: 'Aspiring entrepreneurs build products first, then struggle to find customers. The audience-first approach reverses this — build distribution before product.',
    role: 'Creator & Educator',
    description: 'A free 7-day email course that teaches the audience-first methodology. 25,000+ subscribers have taken the course. Serves as the top-of-funnel entry point to paid products and services. High engagement rates with 45%+ open rates.',
    technologies: ['ConvertKit', 'Notion', 'Loom', 'Twitter/X', 'LinkedIn'],
    keyFeatures: [
      '7-day email sequence with daily actionable lessons',
      'Audience building canvas (downloadable worksheet)',
      'Content strategy template for chosen platform',
      'Platform selection guide (Twitter, LinkedIn, YouTube, Newsletter)',
      'Monetization roadmap: from $0 to $10K/month',
      'Access to private Discord community',
    ],
    outcomes: [
      '25,000+ course enrollments',
      '45% average open rate across sequence',
      '12% conversion to paid products',
      'Primary lead source for masterclass and consulting',
      'Viral on Twitter with 2M+ impressions on launch thread',
    ],
    screenshots: [
      '/projects/aff/email-sequence.jpg',
      '/projects/aff/canvas.jpg',
      '/projects/aff/community.jpg',
    ],
    thumbnail: '/projects/aff/thumb.jpg',
    liveUrl: 'https://audiencefirstframework.com',
    githubUrl: undefined,
    caseStudyUrl: '/work/audience-first-framework',
    status: 'Live',
    featured: true,
    startDate: '2022-03',
    endDate: undefined,
    clientType: 'Independent',
  },
  {
    id: 'proj-5',
    slug: 'creator-economy-report',
    name: 'Creator Economy Report 2024',
    tagline: 'Annual industry report analyzing trends, earnings, and opportunities in the creator economy',
    category: 'Content Platform',
    problem: 'Creators and investors lack reliable data on the creator economy. Existing reports are either too academic or too superficial.',
    role: 'Research Lead & Publisher',
    description: 'Comprehensive 60-page annual report based on survey of 2,000+ creators and analysis of platform data. Covers revenue benchmarks, platform trends, monetization methods, tools usage, and future predictions. Free with email capture, sponsored by creator tools.',
    technologies: ['Typeform', 'Google Sheets', 'Notion', 'Canva', 'Beehiiv', 'Webflow'],
    keyFeatures: [
      '2,000+ creator survey across 15 niches',
      'Revenue benchmarks by platform and audience size',
      'Tool usage and satisfaction rankings',
      'Monetization method breakdown (products, sponsorships, ads, affiliates)',
      'Platform algorithm changes and adaptation strategies',
      'Investor and brand perspectives sections',
    ],
    outcomes: [
      '15,000+ downloads in first 30 days',
      'Cited in TechCrunch, The Verge, and 50+ newsletters',
      'Sponsorship revenue covering 3x production costs',
      'Established as go-to annual industry resource',
      'Lead to speaking invitations at 3 major conferences',
    ],
    screenshots: [
      '/projects/cer/cover.jpg',
      '/projects/cer/charts.jpg',
      '/projects/cer/landing-page.jpg',
    ],
    thumbnail: '/projects/cer/thumb.jpg',
    liveUrl: 'https://creatoreconomyreport.com',
    githubUrl: undefined,
    caseStudyUrl: '/work/creator-economy-report',
    status: 'Live',
    featured: false,
    startDate: '2024-01',
    endDate: '2024-03',
    clientType: 'Independent',
  },
  {
    id: 'proj-6',
    slug: 'brand-partnerships-marketplace',
    name: 'Brand Partnerships Marketplace',
    tagline: 'Platform connecting mid-tier creators (10K-100K) with relevant brands for sponsorships',
    category: 'SaaS',
    problem: 'Mid-tier creators have engaged audiences but struggle to find brands. Brands want authentic creators but lack discovery tools. Existing marketplaces focus on influencers, not niche creators.',
    role: 'Co-founder & Product Lead',
    description: 'Two-sided marketplace with creator profiles, audience analytics, brand campaign briefs, and automated matching. Built-in contract management, payment processing, and performance tracking. Currently in private beta with 200 creators and 50 brands.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Stripe Connect', 'Tailwind CSS', 'Vercel', 'SendGrid'],
    keyFeatures: [
      'Creator profiles with verified audience metrics',
      'Brand campaign builder with targeting criteria',
      'Algorithmic matching based on niche, audience, values',
      'Integrated contract templates and e-signature',
      'Automated payment processing with Stripe Connect',
      'Campaign performance dashboard for both sides',
      'Content approval workflow',
    ],
    outcomes: [
      '200 creators, 50 brands in private beta',
      '120+ campaigns completed',
      '$500K+ in creator earnings facilitated',
      '92% creator satisfaction score',
      'Pre-seed funding secured from angel investors',
    ],
    screenshots: [
      '/projects/bpm/creator-dashboard.jpg',
      '/projects/bpm/brand-campaign.jpg',
      '/projects/bpm/matching.jpg',
    ],
    thumbnail: '/projects/bpm/thumb.jpg',
    liveUrl: undefined,
    githubUrl: undefined,
    caseStudyUrl: '/work/brand-partnerships-marketplace',
    status: 'Beta',
    featured: false,
    startDate: '2024-06',
    endDate: undefined,
    clientType: 'Partner',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const allProjects = projects;
export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const getProjectsByCategory = (category: Project['category']) => projects.filter((p) => p.category === category);