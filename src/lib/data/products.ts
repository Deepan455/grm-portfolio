/**
 * Digital Products Data
 * Core commercial offerings - courses, templates, tools, and digital assets
 * This is the primary revenue engine - showcase prominently
 * Update this file to add/modify products
 */

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  logo: string;
  screenshot: string;
  gallery: string[];
  category: 'Course' | 'Template' | 'Tool' | 'Community' | 'Bundle' | 'Coaching' | 'Other';
  targetAudience: string;
  problemSolved: string;
  keyCapabilities: string[];
  techStack: string[];
  pricingModel: 'Free' | 'Freemium' | 'One-time' | 'Subscription' | 'Cohort-based';
  pricingDetails?: string;
  status: 'Live' | 'Beta' | 'In Development' | 'Sunset' | 'Private Alpha';
  launchDate?: string;
  websiteUrl?: string;
  docsUrl?: string;
  githubUrl?: string;
  featured: boolean;
  metrics?: {
    customers?: string;
    revenue?: string;
    rating?: string;
  };
}

export const products: Product[] = [
  {
    id: 'prod-1',
    slug: 'digital-product-masterclass',
    name: 'Digital Product Masterclass',
    tagline: 'The complete system to build, launch, and scale profitable digital products',
    description: '8-week cohort-based course with live coaching, templates, and community. From idea validation to $10K+ launches.',
    longDescription: `The Digital Product Masterclass is my flagship program — an 8-week intensive that takes you from "I have an idea" to "I have a profitable product business."

Most creators fail because they build in isolation, launch to crickets, and quit. This course solves that with a proven framework, live accountability, and a community of 500+ alumni.

What makes it different: it's not just theory. Every framework has been tested across 12 cohorts. Every template has been used in real launches. The community provides real-time feedback, not empty encouragement.

The curriculum covers:
- Weeks 1-2: Idea validation & market research (so you build what sells)
- Weeks 3-4: Product creation workflows (so you actually ship)
- Weeks 5-6: Marketing funnel & launch mechanics (so people buy)
- Weeks 7-8: Scaling systems & automation (so it grows without you)

Includes: Notion workspace, email sequences, sales page templates, launch calendar, pricing calculator, and lifetime access to all future cohorts.`,
    logo: '/products/dpm/logo.svg',
    screenshot: '/products/dpm/hero.jpg',
    gallery: [
      '/products/dpm/curriculum.jpg',
      '/products/dpm/community.jpg',
      '/products/dpm/student-results.jpg',
      '/products/dpm/templates.jpg',
      '/products/dpm/launch-dashboard.jpg',
    ],
    category: 'Course',
    targetAudience: 'Creators, experts, coaches, consultants wanting to productize their knowledge',
    problemSolved: 'Eliminates the guesswork in digital product creation. Provides a step-by-step system with templates, community, and live coaching — so you launch successfully the first time.',
    keyCapabilities: [
      'Validation scorecard to test ideas before building',
      'Product creation templates (courses, templates, tools, memberships)',
      'Complete launch funnel: lead magnet → nurture → sales page → checkout',
      'Email sequences for every stage (welcome, nurture, launch, post-purchase)',
      'Pricing strategy framework with psychological pricing models',
      'Affiliate program setup for leveraged growth',
      'Metrics dashboard for tracking product health',
    ],
    techStack: ['Kajabi', 'ConvertKit', 'Notion', 'Figma', 'Stripe', 'Zoom', 'Circle'],
    pricingModel: 'Cohort-based',
    pricingDetails: '$1,497 for 8-week cohort (includes lifetime access). Payment plans available.',
    status: 'Live',
    launchDate: '2022-06',
    websiteUrl: 'https://digitalproductmasterclass.com',
    docsUrl: 'https://digitalproductmasterclass.com/curriculum',
    githubUrl: undefined,
    featured: true,
    metrics: {
      customers: '500+ students',
      revenue: '$450K+',
      rating: '4.9/5 (200+ reviews)',
    },
  },
  {
    id: 'prod-2',
    slug: 'creator-toolkit',
    name: 'Creator Toolkit',
    tagline: 'The Notion operating system for content creators — plan, produce, monetize',
    description: 'All-in-one Notion workspace with content calendar, sponsor CRM, revenue tracker, and production pipeline. 3,000+ creators use it daily.',
    longDescription: `I built this because every creator I knew was duct-taping together 5+ tools: Notion for planning, Airtable for sponsors, spreadsheets for revenue, Trello for production, Google Docs for drafts.

The Creator Toolkit unifies everything in one Notion workspace that actually matches how creators work. Not a generic template — a system built from interviewing 100+ creators and iterating for 2 years.

Three specialized versions included:
- **YouTube Edition**: Video idea pipeline, thumbnail tracker, Shorts repurposing, sponsor slots
- **Newsletter Edition**: Issue planner, growth tracker, sponsor CRM, referral system
- **Course Edition**: Curriculum builder, student tracker, launch calendar, affiliate manager

All versions share the core: content calendar, idea capture, production pipeline, revenue dashboard, quarterly planner.`,
    logo: '/products/creator-toolkit/logo.svg',
    screenshot: '/products/creator-toolkit/hero.jpg',
    gallery: [
      '/products/creator-toolkit/dashboard.jpg',
      '/products/creator-toolkit/content-calendar.jpg',
      '/products/creator-toolkit/sponsor-crm.jpg',
      '/products/creator-toolkit/revenue-tracker.jpg',
      '/products/creator-toolkit/youtube-edition.jpg',
    ],
    category: 'Template',
    targetAudience: 'Content creators on YouTube, newsletters, podcasts, social media',
    problemSolved: 'Replaces 5+ disconnected tools with one unified workspace. Saves 5+ hours/week on admin. Provides clarity on what\'s working (and what\'s not) with built-in analytics.',
    keyCapabilities: [
      'Multi-platform content calendar (YouTube, Newsletter, Twitter, LinkedIn, TikTok)',
      'Idea capture with validation scoring (virality potential, effort, alignment)',
      'Production pipeline: Idea → Research → Draft → Edit → Schedule → Publish',
      'Sponsor CRM: outreach templates, deal tracking, invoice management, renewal alerts',
      'Revenue dashboard: connects Stripe, ConvertKit, sponsorships, affiliates automatically',
      'Quarterly planner: OKRs, content themes, launch calendar, capacity planning',
      'Automation pack: Make/Zapier recipes for cross-platform publishing',
    ],
    techStack: ['Notion', 'Make', 'Zapier', 'ConvertKit', 'Stripe', 'Google Analytics', 'Beehiiv'],
    pricingModel: 'One-time',
    pricingDetails: '$147 for all 3 editions + lifetime updates. Team licenses available.',
    status: 'Live',
    launchDate: '2023-01',
    websiteUrl: 'https://creatortoolkit.notion.site',
    docsUrl: 'https://creatortoolkit.notion.site/guide',
    githubUrl: undefined,
    featured: true,
    metrics: {
      customers: '3,000+ creators',
      revenue: '$180K+',
      rating: '4.9/5 (400+ reviews)',
    },
  },
  {
    id: 'prod-3',
    slug: 'newsletter-growth-engine',
    name: 'Newsletter Growth Engine',
    tagline: 'Done-for-you newsletter growth — strategy, content, and sponsorships handled',
    description: 'Premium 3-month engagement. We build your growth system, produce content, and secure sponsors. For creators serious about newsletter as a business.',
    longDescription: `Most newsletter advice is "write consistently." That's necessary but not sufficient. Growth requires: lead magnets that convert, landing pages that sell the subscribe, nurture sequences that build trust, content that gets shared, and sponsors that pay well.

We handle all of it. You focus on your unique voice and expertise; we build the machine around it.

Engagement includes:
- Month 1: Foundation — lead magnet, landing page, welcome sequence, tech setup
- Month 2: Growth — content strategy, cross-platform repurposing, referral program, first sponsors
- Month 3: Scale — advanced segmentation, paid acquisition tests, sponsor pipeline, systems handoff

Limited to 5 clients per quarter. Application required.`,
    logo: '/products/nge/logo.svg',
    screenshot: '/products/nge/hero.jpg',
    gallery: [
      '/products/nge/client-dashboard.jpg',
      '/products/nge/content-system.jpg',
      '/products/nge/sponsor-pipeline.jpg',
    ],
    category: 'Coaching',
    targetAudience: 'Creators with 1K+ subscribers ready to scale to 10K+ and monetize',
    problemSolved: 'Removes the execution burden of newsletter growth. Expert strategy + done-for-you implementation = faster results without the learning curve.',
    keyCapabilities: [
      'Custom growth strategy document (15+ pages)',
      'High-converting lead magnet (PDF, mini-course, or template)',
      'Landing page design & copy (Webflow/Beehiiv)',
      'Automated email sequences (welcome, nurture, sales)',
      'Weekly content repurposing: 1 long-form → 10+ social assets',
      'Sponsor outreach: prospecting, pitching, negotiation, contracts',
      'Monthly growth report with cohort analysis and recommendations',
    ],
    techStack: ['Beehiiv', 'ConvertKit', 'Webflow', 'Twitter/X', 'LinkedIn', 'SparkLoop', 'Stripe', 'Notion'],
    pricingModel: 'One-time',
    pricingDetails: '$7,500 for 3-month engagement. Application required. 5 clients/quarter.',
    status: 'Live',
    launchDate: '2023-09',
    websiteUrl: 'https://newslettergrowthengine.com',
    docsUrl: undefined,
    githubUrl: undefined,
    featured: true,
    metrics: {
      customers: '15 clients served',
      revenue: '$200K+ client sponsorship revenue',
      rating: '5/5 (15 reviews)',
    },
  },
  {
    id: 'prod-4',
    slug: 'audience-first-framework',
    name: 'Audience First Framework',
    tagline: 'Free 7-day email course: build distribution before product',
    description: 'The counter-intuitive approach to online business. 25,000+ creators have learned why audience-first beats product-first every time.',
    longDescription: `The #1 mistake creators make: building a product, then trying to find buyers.

The Audience First Framework flips this. Build your distribution first. Understand your audience deeply. Then create what they're already asking for.

This free 7-day email course teaches the complete methodology:
- Day 1: Why product-first fails (and the math behind audience-first)
- Day 2: Choosing your platform (Twitter, LinkedIn, YouTube, Newsletter)
- Day 3: The Audience Building Canvas — your strategic foundation
- Day 4: Content that grows: frameworks, not formats
- Day 5: Monetization ladder: from $0 to $10K/month
- Day 6: Systems for consistency (without burnout)
- Day 7: Your 30-day action plan

Includes the Audience Building Canvas (Notion template), platform selection guide, and access to the private Discord community (2,000+ members).

This is my top-of-funnel product — the gateway to everything else. High value, zero cost, builds trust at scale.`,
    logo: '/products/aff/logo.svg',
    screenshot: '/products/aff/hero.jpg',
    gallery: [
      '/products/aff/email-sequence.jpg',
      '/products/aff/canvas.jpg',
      '/products/aff/community.jpg',
    ],
    category: 'Course',
    targetAudience: 'Aspiring creators, early-stage entrepreneurs, professionals building personal brands',
    problemSolved: 'Prevents months of wasted effort building unwanted products. Teaches the strategic foundation that makes everything else easier.',
    keyCapabilities: [
      '7-day email sequence with daily actionable lessons (15-20 min each)',
      'Audience Building Canvas (Notion template) — your strategic blueprint',
      'Platform Selection Guide: match platform to personality and niche',
      'Content Framework Library: 10 repeatable formats that grow',
      'Monetization Roadmap: 4-stage ladder from $0 to $10K+/month',
      'Private Discord community: 2,000+ members, weekly AMAs',
      'Lifetime access — refer friends, they get it free too',
    ],
    techStack: ['ConvertKit', 'Notion', 'Discord', 'Twitter/X', 'LinkedIn', 'Loom'],
    pricingModel: 'Free',
    pricingDetails: 'Free with email subscription. No upsells in the course itself.',
    status: 'Live',
    launchDate: '2022-03',
    websiteUrl: 'https://audiencefirstframework.com',
    docsUrl: undefined,
    githubUrl: undefined,
    featured: true,
    metrics: {
      customers: '25,000+ enrollments',
      revenue: 'Primary lead source for paid products',
      rating: '4.8/5 (1,200+ reviews)',
    },
  },
  {
    id: 'prod-5',
    slug: 'creator-economy-report',
    name: 'Creator Economy Report 2024',
    tagline: 'The definitive annual benchmark report — 2,000 creators surveyed',
    description: '60-page report with revenue benchmarks, platform trends, tool rankings, and monetization data. Free download, sponsored by top creator tools.',
    longDescription: `Every year I survey 2,000+ creators across 15 niches to produce the most comprehensive benchmark report in the creator economy.

Not a fluff piece — hard data on:
- Revenue by audience size and niche (finally, real numbers)
- Platform ROI: where creators actually make money
- Tool stack satisfaction: email, course, community, analytics tools ranked
- Monetization mix: % from products, sponsorships, ads, affiliates, services
- Time allocation: what successful creators actually do each week
- 2025 predictions from 50+ industry leaders

Sponsored by: ConvertKit, Beehiiv, Kajabi, Notion, Riverside, and 10+ other creator tools. Their sponsorship covers production — the report remains free and unbiased.

Used by: creators planning their year, investors evaluating opportunities, brands building creator programs, tools building for creators.`,
    logo: '/products/cer/logo.svg',
    screenshot: '/products/cer/hero.jpg',
    gallery: [
      '/products/cer/cover.jpg',
      '/products/cer/revenue-benchmarks.jpg',
      '/products/cer/platform-trends.jpg',
      '/products/cer/tool-rankings.jpg',
    ],
    category: 'Template',
    targetAudience: 'Creators, investors, brands, builder tools — anyone in the creator economy',
    problemSolved: 'Replaces guesswork with data. The only independent, creator-sourced benchmark report in the industry.',
    keyCapabilities: [
      'Revenue benchmarks by niche, platform, and audience tier',
      'Platform effectiveness rankings (growth + monetization)',
      'Tool satisfaction scores across 12 categories',
      'Monetization mix analysis: what works at each stage',
      'Time allocation study: how top 10% spend their time',
      'Investor & brand perspectives: what they\'re funding/buying',
      'Raw data access for researchers (on request)',
    ],
    techStack: ['Typeform', 'Google Sheets', 'Notion', 'Canva', 'Beehiiv', 'Webflow', 'R'],
    pricingModel: 'Free',
    pricingDetails: 'Free download with email. Sponsored by creator tools (unbiased).',
    status: 'Live',
    launchDate: '2024-01',
    websiteUrl: 'https://creatoreconomyreport.com',
    docsUrl: undefined,
    githubUrl: undefined,
    featured: false,
    metrics: {
      customers: '15,000+ downloads',
      revenue: 'Sponsorship-covered',
      rating: 'Cited in 50+ publications',
    },
  },
  {
    id: 'prod-6',
    slug: 'brand-partnerships-marketplace',
    name: 'Brand Partnerships Marketplace',
    tagline: 'The marketplace connecting niche creators with relevant brands',
    description: 'Two-sided platform for creators 10K-100K followers. Verified metrics, automated matching, built-in contracts and payments. Private beta.',
    longDescription: `The creator economy has a discovery problem. Brands want authentic niche creators. Creators want relevant sponsorships. Existing platforms: too expensive, too influencer-focused, too manual.

Brand Partnerships Marketplace solves this with:
- **For Creators**: Verified profile with real audience data, inbound brand matches, one-click media kit, automated contracts, fast payment
- **For Brands**: Campaign builder with targeting, algorithmic creator matching, performance tracking, consolidated invoicing, compliance built-in

Currently in private beta: 200 creators, 50 brands, 120+ campaigns completed, $500K+ in creator earnings.

Tech: Next.js, TypeScript, PostgreSQL, Prisma, Stripe Connect, Tailwind, Vercel.

This is my bet on the infrastructure layer of the creator economy. The product for the products.`,
    logo: '/products/bpm/logo.svg',
    screenshot: '/products/bpm/hero.jpg',
    gallery: [
      '/products/bpm/creator-dashboard.jpg',
      '/products/bpm/brand-campaign.jpg',
      '/products/bpm/matching-algorithm.jpg',
      '/products/bpm/analytics.jpg',
    ],
    category: 'Tool',
    targetAudience: 'Mid-tier creators (10K-100K) and brands targeting niche audiences',
    problemSolved: 'Eliminates the cold-email grind for creators. Gives brands access to verified niche creators they can\'t find on Instagram/TikTok marketplaces.',
    keyCapabilities: [
      'Verified creator profiles with connected platform analytics',
      'Brand campaign builder with niche, demographic, value targeting',
      'Algorithmic matching: relevance > reach',
      'Integrated contracts with customizable terms',
      'Stripe Connect for automated splits and fast payouts',
      'Campaign dashboard: deliverables, approvals, performance',
      'Content rights management and usage tracking',
    ],
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Stripe Connect', 'Tailwind CSS', 'Vercel', 'SendGrid', 'Twitter API', 'YouTube API'],
    pricingModel: 'Freemium',
    pricingDetails: 'Free for creators. Brands: $299/mo + 10% campaign fee. Enterprise custom.',
    status: 'Beta',
    launchDate: '2024-10',
    websiteUrl: 'https://brandpartnerships.io',
    docsUrl: 'https://docs.brandpartnerships.io',
    githubUrl: undefined,
    featured: false,
    metrics: {
      customers: '200 creators, 50 brands (beta)',
      revenue: '$500K+ creator earnings facilitated',
      rating: '92% creator satisfaction',
    },
  },
];

export const featuredProducts = products.filter((p) => p.featured);
export const liveProducts = products.filter((p) => p.status === 'Live');
export const allProducts = products;
export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const getProductsByCategory = (category: Product['category']) => products.filter((p) => p.category === category);