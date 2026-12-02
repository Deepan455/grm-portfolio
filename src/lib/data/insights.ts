/**
 * Insights / Writing Data
 * Articles, essays, and thinking on digital entrepreneurship, creator economy, marketing
 * Update this file to add/modify articles
 */

export interface Insight {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string; // Markdown content
  coverImage: string;
  category: 'Entrepreneurship' | 'Marketing' | 'Creator Economy' | 'Product Strategy' | 'Audience Growth' | 'Business' | 'Case Study';
  tags: string[];
  author: string;
  publishedAt: string;
  updatedAt?: string;
  readTime: string; // e.g., "8 min read"
  featured: boolean;
  externalUrl?: string; // If published elsewhere
  series?: string; // For multi-part series
  seriesOrder?: number;
}

export const insights: Insight[] = [
  {
    id: 'insight-1',
    slug: 'audience-first-product-second',
    title: 'Why Audience-First Beats Product-First (And The Math Behind It)',
    excerpt: 'Most creators build the product first, then search for buyers. The data shows the reverse order wins — here\'s why and how to execute it.',
    content: `# Why Audience-First Beats Product-First

The most common mistake I see creators make: they spend 6 months building a course, launch to 200 followers, make $500, and quit.

The winners do it differently. They spend 6 months building an audience, launch to 5,000 engaged subscribers, make $50,000, and reinvest.

## The Math

**Product-First Path:**
- Build time: 6 months (no revenue)
- Launch audience: 200 followers
- Conversion: 2% (industry average for cold launch)
- Customers: 4
- Revenue at $97: $388
- ROI: Negative (time + tools cost more)

**Audience-First Path:**
- Build time: 6 months (building audience, not product)
- Launch audience: 5,000 engaged subscribers
- Conversion: 3% (warm audience, trust established)
- Customers: 150
- Revenue at $97: $14,550
- ROI: Positive from day one

## Why It Works

1. **Validation before creation** — You know what sells because your audience tells you
2. **Distribution asset** — The audience compounds; the product doesn't
3. **Trust equity** — People buy from creators they've followed for months
4. **Feedback loops** — Content creates data; data creates better products

## How to Execute

### Month 1-2: Platform & Pillars
Pick ONE platform. Define 3 content pillars. Post daily. Measure engagement, not followers.

### Month 3-4: Lead Magnet & List
Create a high-value free resource. Build email list. Email weekly. This is your owned asset.

### Month 5: Validation
Survey your list. Run a "coming soon" page. Pre-sell if possible. Only build what people commit to.

### Month 6: Launch
Launch to warm list. Use scarcity, social proof, and deadlines. The audience you built does the heavy lifting.

## The Counter-Argument

"But what if I build an audience and they don't want my product?"

Then you pivot. An audience is portable. A product built for nobody is waste.

The audience-first approach isn't safer — it's the only way the math works for independent creators.

---

*This is the foundation of my Audience First Framework (free 7-day email course). 25,000+ creators have used it to reverse-engineer their business strategy.*`,
    coverImage: '/insights/audience-first.jpg',
    category: 'Entrepreneurship',
    tags: ['Audience Building', 'Product Strategy', 'Creator Economy', 'Validation'],
    author: 'Shekhar Khadka',
    publishedAt: '2024-03-15',
    readTime: '12 min read',
    featured: true,
    series: 'Digital Product Foundations',
    seriesOrder: 1,
  },
  {
    id: 'insight-2',
    slug: 'newsletter-monetization-playbook',
    title: 'The Newsletter Monetization Playbook: From $0 to $10K/Month',
    excerpt: 'A complete breakdown of the 4 revenue streams every newsletter should have, with benchmarks and tactics for each stage.',
    content: `# The Newsletter Monetization Playbook

Most newsletters make money from one source: sponsorships. The best newsletters build a revenue stack.

## The 4-Layer Revenue Stack

### Layer 1: Sponsorships (Foundation)
- **When**: 2,000+ engaged subscribers
- **Benchmark**: $20-50 CPM (cost per thousand opens)
- **Strategy**: Build a media kit. Pitch directly. Use SparkLoop/PartnerStack for inbound.
- **Scale**: At 10K subs, 2 sponsors/issue = $1,000-2,000/issue

### Layer 2: Affiliate & Referral (Accelerator)
- **When**: 1,000+ subscribers, high trust
- **Benchmark**: 5-15% of revenue
- **Strategy**: Only recommend tools you use. Create comparison content. Negotiate custom rates.
- **Tools**: ConvertKit, Beehiiv, Riverside, Notion, your course platform

### Layer 3: Owned Products (Wealth Builder)
- **When**: 5,000+ subscribers, clear audience problem
- **Benchmark**: 50-70% of revenue at scale
- **Strategy**: Digital course, template, community, coaching. Your margin: 90%+.
- **Sequence**: Low-ticket ($47-97) → Mid-ticket ($297-997) → High-ticket ($2K+)

### Layer 4: Paid Newsletter (Recurring)
- **When**: 10,000+ free subs, premium content depth
- **Benchmark**: 3-5% free-to-paid conversion
- **Strategy**: Free = broad value. Paid = deep implementation. $10-30/month.
- **Platform**: Substack, Beehiiv, Ghost, ConvertKit Commerce

## Stage-by-Stage Targets

| Stage | Subscribers | Monthly Revenue | Primary Focus |
|-------|-------------|-----------------|---------------|
| Seed | 0-1K | $0-500 | Content quality, list growth |
| Traction | 1-5K | $500-3K | Sponsorships, affiliate, first product |
| Growth | 5-15K | $3K-15K | Product ladder, paid tier, systems |
| Scale | 15K+ | $15K+ | Team, multiple products, media brand |

## The Most Common Mistake

Waiting for "enough subscribers" to monetize.

Start Layer 1 (affiliate) at 500 subs. Layer 2 (sponsorships) at 2K. Layer 3 (product) at 5K. Layer 4 (paid) at 10K.

Each layer funds the next. The newsletter becomes a business, not a hobby.

---

*This framework is the core of my Newsletter Business Building service. I partner with creators to build all 4 layers systematically.*`,
    coverImage: '/insights/newsletter-monetization.jpg',
    category: 'Marketing',
    tags: ['Newsletter', 'Monetization', 'Business Model', 'Sponsorships'],
    author: 'Shekhar Khadka',
    publishedAt: '2024-02-20',
    readTime: '15 min read',
    featured: true,
    series: 'Newsletter Business',
    seriesOrder: 1,
  },
  {
    id: 'insight-3',
    slug: 'creator-economy-2024-trends',
    title: 'Creator Economy 2024: 7 Trends Reshaping How Creators Make Money',
    excerpt: 'Based on surveying 2,000+ creators — the data behind the shifts in platform power, monetization, and what\'s coming next.',
    content: `# Creator Economy 2024: 7 Trends Reshaping How Creators Make Money

Data from our annual Creator Economy Report (2,000+ creators surveyed across 15 niches).

## Trend 1: Platform Diversification Is Mandatory

**The data**: Creators on 3+ platforms earn 2.3x more than single-platform creators.

**Why**: Algorithm risk is real. TikTok ban threats, X algorithm changes, LinkedIn reach drops. Diversification isn't growth strategy — it's survival.

**Action**: Pick 1 primary (where you create best), 2 secondary (repurposed content). Build email list as the only owned channel.

## Trend 2: Products > Sponsorships for Top Earners

**The data**: Creators earning $100K+/year get 68% of revenue from owned products. Under $10K: 78% from sponsorships.

**Why**: Sponsorships scale linearly (more views = more money). Products scale exponentially (same effort, unlimited copies).

**Action**: If you're at 10K+ audience, start building your first digital product. The Creator Toolkit or Digital Product Masterclass are proven starting points.

## Trend 3: The "Middle Class" Creator Is Growing

**The data**: Creators earning $1K-10K/month grew 47% YoY. This is the fastest-growing segment.

**Why**: Better tools, more education, proven playbooks. The barrier to entry for *making money* has dropped.

**Action**: This is the sweet spot for my services — creators ready to systematize and scale.

## Trend 4: Niche > Broad for Monetization

**The data**: Niche creators (specific industry/profession) earn 3.1x more per subscriber than lifestyle/general creators.

**Why**: B2B audiences have budgets. Consumer audiences have discretionary income. Different math entirely.

**Action**: Narrow your niche. "Marketing for dentists" beats "marketing tips." "Notion for architects" beats "productivity templates."

## Trend 5: AI Is a Tool, Not a Threat (Yet)

**The data**: 73% of creators use AI tools. Only 12% feel threatened. Top use cases: ideation, editing, repurposing, research.

**Why**: AI amplifies creators who have something to say. It replaces creators who don't.

**Action**: Build AI into your workflow. But your voice, perspective, and audience relationship are your moat.

## Trend 6: Community Is the New Retention Engine

**The data**: Creators with paid communities have 40% higher LTV (lifetime value) than those without.

**Why**: Content attracts. Community retains. Products monetize. The flywheel needs all three.

**Action**: Add a community layer (Discord, Circle, Skool) to your product ladder. Even a free community increases retention.

## Trend 7: Creator-Led Businesses Are Getting Funded

**The data**: $2.1B invested in creator economy startups in 2023. But the new trend: creators raising for *their own businesses*.

**Why**: Investors see creators as the new DTC brands. Audience = distribution. Product = margin. Community = retention.

**Action**: If you're at scale, think like a founder, not a freelancer. Your business has enterprise value.

---

*Full 60-page report with benchmarks, charts, and raw data: [Creator Economy Report 2024](https://creatoreconomyreport.com)*`,
    coverImage: '/insights/creator-economy-trends.jpg',
    category: 'Creator Economy',
    tags: ['Trends', 'Data', 'Monetization', 'Platforms', 'AI'],
    author: 'Shekhar Khadka',
    publishedAt: '2024-01-15',
    readTime: '18 min read',
    featured: true,
    externalUrl: 'https://creatoreconomyreport.com',
  },
  {
    id: 'insight-4',
    slug: 'pricing-digital-products',
    title: 'How to Price Digital Products: The Psychology & Math That Maximizes Revenue',
    excerpt: 'Stop guessing. Use these frameworks to price your course, template, or membership for maximum profit — not maximum sales.',
    content: `# How to Price Digital Products

Most creators price by feeling: "This feels like a $97 course." That's leaving money on the table.

## The Three Pricing Frameworks

### 1. Value-Based Pricing (The Ceiling)
What's the outcome worth to the buyer?

- Course teaching $50K salary negotiation → Worth $5,000-10,000
- Template saving 10 hours/week → Worth $200-500/month in time
- Community accessing $100K network → Worth $2,000-5,000/year

**Rule**: Price at 10-20% of the value delivered. The buyer gets 5-10x ROI.

### 2. Cost-Plus Pricing (The Floor)
Your costs + desired margin.

- Course: $200 tools + 100 hours @ $50/hr = $5,200. At 100 sales = $52/unit floor.
- Template: $50 tools + 20 hours @ $50/hr = $1,050. At 500 sales = $2/unit floor.

**Reality**: Digital products have near-zero marginal cost. Floor is almost irrelevant.

### 3. Competitive Pricing (The Market)
What are alternatives charging?

- Notion templates: $10-50
- Mini-courses: $47-197
- Flagship courses: $497-2,997
- Cohort courses: $997-5,000+
- Communities: $20-100/month or $200-1,000/year

**Warning**: Competing on price is a race to the bottom. Compete on value.

## The Pricing Ladder Strategy

Don't pick one price. Build a ladder:

| Tier | Price | Product | Purpose |
|------|-------|---------|---------|
| Free | $0 | Lead magnet, newsletter | Trust, list growth |
| Entry | $27-97 | Template, mini-course | First purchase, low risk |
| Core | $297-997 | Flagship course, toolkit | Main revenue driver |
| Premium | $2K-10K | Coaching, mastermind, done-for-you | High margin, high touch |

**Key insight**: The ladder works because each tier sells the next. Free → Entry → Core → Premium.

## Psychological Pricing Tactics

1. **Anchor high, offer options** — Show $2,997 option, sell $997 core
2. **Payment plans increase conversion** — $997 or 3 × $379 (higher total, lower barrier)
3. **Odd pricing works** — $997 beats $1,000. $497 beats $500.
4. **Bundles increase AOV** — Course + templates + community = $1,497 (vs $997 + $147 + $47)

## Testing Your Price

**Don't A/B test price** — it confuses customers and damages trust.

Instead:
- Survey: "At what price would this be expensive but worth it?"
- Pre-sell: "Founding member price: $497 (will be $997). 20 spots."
- Launch: Start higher, add bonuses (not discounts) if needed.

## The Revenue Maximization Formula

Revenue = Traffic × Conversion Rate × Average Order Value × Lifetime Value

Most creators optimize traffic. The leverage is in AOV and LTV.

- Increase AOV: Upsells, bundles, payment plans
- Increase LTV: Product ladder, community, coaching, subscriptions

---

*This pricing framework is Module 3 of the Digital Product Masterclass. Students use it to price everything from $27 templates to $5K coaching programs.*`,
    coverImage: '/insights/pricing-digital-products.jpg',
    category: 'Product Strategy',
    tags: ['Pricing', 'Digital Products', 'Psychology', 'Revenue'],
    author: 'Shekhar Khadka',
    publishedAt: '2023-11-10',
    readTime: '14 min read',
    featured: false,
    series: 'Digital Product Foundations',
    seriesOrder: 2,
  },
  {
    id: 'insight-5',
    slug: 'building-content-system',
    title: 'The Content System That Produces 50+ Pieces/Week Without Burnout',
    excerpt: 'How I went from inconsistent posting to a systematic content machine — the workflow, tools, and team structure.',
    content: `# The Content System That Produces 50+ Pieces/Week Without Burnout

Consistency isn't willpower. It's systems.

## The Problem

Most creators: "I need to post more." → Post daily for 2 weeks → Burn out → Stop for 3 weeks → Guilt spiral.

The solution: separate *creation* from *distribution*.

## My Content System

### Phase 1: Monthly Strategy (2 hours/month)
- Review analytics: what worked, what didn't
- Set monthly theme (e.g., "Digital Product Validation")
- Plan 4 pillar pieces (long-form: essay, video, podcast)
- Derive 20+ atomic pieces from each pillar

### Phase 2: Weekly Batching (4 hours/week)
- Monday: Write 1 pillar piece (2 hours)
- Tuesday: Record 1 video/podcast (1 hour)
- Wednesday: Edit + create atomic pieces (1 hour)
- Thursday: Schedule everything (30 min)
- Friday: Engage + analyze (30 min)

### Phase 3: Daily Distribution (Automated)
- Newsletter: Weekly (ConvertKit)
- Twitter/X: 3-5 threads/week (Typefully)
- LinkedIn: 3 posts/week (Taplio)
- YouTube: 1 video/week (scheduled)
- Shorts/Reels: 5/week (from long-form clips)

## The Atomic Content Method

One pillar piece → 20+ atomic pieces:

**Essay (2,000 words)** →
- 5 Twitter threads (each section)
- 3 LinkedIn posts (key insights)
- 1 newsletter issue (condensed)
- 5 quote graphics (Canva)
- 3 Shorts scripts (key points)
- 1 podcast episode (read + expand)
- 1 lead magnet section (repurposed)

**Video (15 min)** →
- Full YouTube video
- 5 Shorts/Reels (best clips)
- 1 podcast episode (audio)
- 1 blog post (transcript + cleanup)
- 10 quote cards
- 3 LinkedIn native videos

## The Tools Stack

- **Ideation**: Notion (content database, idea capture)
- **Writing**: Notion + Lex (AI-assisted drafting)
- **Video**: Riverside (recording) → Descript (editing) → CapCut (shorts)
- **Scheduling**: Typefully (Twitter), Taplio (LinkedIn), ConvertKit (email)
- **Analytics**: Google Analytics, ConvertKit, Twitter Analytics, LinkedIn Analytics
- **Team**: 1 editor, 1 designer, 1 clipper (contractors)

## The Burnout Prevention Rules

1. **Batch, don't grind** — 4 focused hours beats 20 scattered hours
2. **Repurpose everything** — Never create for one platform
3. **Build a buffer** — Always 2 weeks ahead
4. **Hire before you break** — First hire: editor. Second: clipper. Third: designer.
5. **Measure output, not hours** — 50 pieces/week is the metric. How long it takes is irrelevant.

## Starting From Zero

Don't copy my volume. Copy my structure.

Week 1: 1 pillar piece (essay OR video) → 5 atomic pieces
Week 2: Add 1 platform
Week 3: Add newsletter
Week 4: Batch 2 weeks ahead

The system scales. The willpower doesn't.

---

*This system is taught in Module 2 of the Digital Product Masterclass and is the foundation of my Audience Growth Consulting service.*`,
    coverImage: '/insights/content-system.jpg',
    category: 'Audience Growth',
    tags: ['Content Strategy', 'Systems', 'Workflow', 'Repurposing', 'Burnout Prevention'],
    author: 'Shekhar Khadka',
    publishedAt: '2023-09-25',
    readTime: '16 min read',
    featured: false,
    series: 'Audience Growth Systems',
    seriesOrder: 1,
  },
  {
    id: 'insight-6',
    slug: 'first-1000-subscribers',
    title: '0 to 1,000 Newsletter Subscribers: The Exact Playbook I Used (Twice)',
    excerpt: 'No viral hits. No paid ads. Just systematic execution of these 7 tactics. Works for any niche.',
    content: `# 0 to 1,000 Newsletter Subscribers: The Exact Playbook

I've done this twice. First newsletter: 0 to 3,200 in 6 months. Second: 0 to 1,800 in 4 months. No viral tweets. No paid ads (until month 4).

## The 7 Tactics

### 1. Lead Magnet That Solves a Specific Problem
Not "my newsletter." A resource: "The 30-Day Content Calendar for [Niche]" or "Pricing Calculator for [Service]."

Conversion rate target: 20%+ of landing page visitors.

### 2. Guest Posting on Established Newsletters
Find 10 newsletters in adjacent niches (not competitors). Pitch: "I'll write a 1,500-word deep-dive on [topic your audience needs]." Include lead magnet link in bio.

Result: 50-200 subs per post. Compound by doing 1/month.

### 3. Twitter/X Thread Strategy
- Thread = deep value (not "🧵 10 tips")
- Last tweet: "I write about this weekly in my newsletter. 2,000+ read it. Subscribe: [link]"
- Pin the thread. Reply to every comment.
- Do 2/week.

### 4. LinkedIn Long-Form Posts
Same content as newsletter, posted natively 1 week later. "Originally published in my newsletter [link]."

LinkedIn algorithm favors native long-form. Different audience than Twitter.

### 5. Cross-Promotion (Newsletter Swaps)
Find 5 newsletters at similar size (500-2,000 subs). "I'll feature you in my Thursday issue, you feature me in yours."

Use SparkLoop or direct outreach. 1 swap = 50-150 subs each.

### 6. SEO-Optimized Blog Posts
Convert newsletter issues to blog posts. Target: "[problem] solution" keywords.

Example: "How to price consulting services" → ranks → newsletter CTA in article.

Long-term compounding. Month 6+ traffic source.

### 7. Referral Program (After 500 Subs)
SparkLoop or Beehiiv referrals. Rewards: exclusive content, templates, community access.

Kick in at 500 subs (critical mass). 10-20% of growth from referrals at 1K+.

## The Timeline

| Month | Focus | Target Subs |
|-------|-------|-------------|
| 1 | Lead magnet + 2 guest posts + 8 threads | 200 |
| 2 | Add LinkedIn + 2 swaps + SEO starts | 450 |
| 3 | Optimize landing page + referral prep | 700 |
| 4 | Launch referrals + first paid test | 1,000+ |

## What I Didn't Do

- ❌ Paid ads (until 1K+ for lookalike audiences)
- ❌ Viral chasing (threads were educational, not clickbait)
- ❌ Multiple lead magnets (one high-converter beats five mediocre)
- ❌ Platform spreading (Twitter + LinkedIn + Email only)

## The Metric That Matters

Not subscribers. **Engaged subscribers.**

Open rate > 40%. Click rate > 3%. Reply rate > 1%.

1,000 engaged > 10,000 ghost subscribers.

---

*This is Week 1-2 of the Audience First Framework (free course). The full playbook includes templates, outreach scripts, and landing page copy.*`,
    coverImage: '/insights/first-1000-subs.jpg',
    category: 'Audience Growth',
    tags: ['Newsletter', 'Growth', 'Lead Magnet', 'Cross-Promotion', 'Referral'],
    author: 'Shekhar Khadka',
    publishedAt: '2023-07-15',
    readTime: '11 min read',
    featured: false,
    series: 'Audience Growth Systems',
    seriesOrder: 2,
  },
  {
    id: 'insight-7',
    slug: 'digital-product-validation',
    title: 'How to Validate a Digital Product Idea Before Building (Scorecards Included)',
    excerpt: 'The validation framework that has prevented 500+ creators from building unwanted products. Includes the exact scorecard I use.',
    content: `# How to Validate a Digital Product Idea Before Building

The graveyard of creator businesses is full of "great ideas" nobody bought.

## The Validation Scorecard

Rate each criterion 1-5. Total ≥ 30 = build. 20-29 = iterate. < 20 = kill.

| Criterion | 1 (Weak) | 3 (Moderate) | 5 (Strong) |
|-----------|----------|--------------|------------|
| **Problem Clarity** | Vague "would be nice" | Clear pain point | Urgent, expensive problem |
| **Audience Access** | No audience, no channels | Some access, growing | Direct access to buyers |
| **Willingness to Pay** | "People say they'd buy" | Pre-sales / commitments | Proven market at price point |
| **Differentiation** | Me-too product | Unique angle/method | Proprietary framework/IP |
| **Creation Feasibility** | Requires skills I don't have | Doable with effort | In my wheelhouse |
| **Market Size** | Tiny niche | Growing niche | Large/expanding market |

## The 4 Validation Methods (In Order)

### 1. The "Coming Soon" Page (Week 1)
- One-page site: headline, problem, solution, email capture
- Drive 100 targeted visitors (organic + $50 ads)
- Target: 30%+ email capture rate
- If hit: 30+ interested people. Proceed.

### 2. The Problem Interview (Week 2)
- 10 conversations with ideal buyers (not friends)
- Script: "Walk me through the last time you [problem]..."
- Listen for: current solutions, spending, frustration level
- Pay them: $25 gift card or your lead magnet

### 3. The Pre-Sale (Week 3)
- "I'm building this. Founding members: 50% off, lifetime access, input on curriculum."
- Target: 10 pre-sales at 50% price
- If hit: You have revenue AND validation. Build.
- If miss: Ask why. Iterate or kill.

### 4. The MVP Delivery (Week 4-6)
- Build ONLY the core promise. No bonuses, no polish.
- Deliver to founding members. Get feedback. Iterate.
- Public launch: Week 8-10.

## Red Flags (Kill the Idea)

- "Everyone needs this" (no one needs everything)
- "I'll figure out marketing later" (marketing IS the product)
- "It's like [successful product] but for [tiny niche]" (differentiation fail)
- "People tell me it's a great idea" (politeness ≠ purchase intent)

## Green Lights (Build Confidently)

- 10+ problem interviews with consistent pain language
- 10+ pre-sales at real price
- You can reach the audience *today* without paid ads
- You have a unique method/framework/approach
- The math works: (audience × conversion × price) > your threshold

## The Validation Dashboard

Track in Notion:
- Idea → Scorecard → Interviews → Pre-sales → Decision
- Kill rate target: 70% (most ideas SHOULD die)
- Time per idea: 2-3 weeks max

---

*This is the exact Validation Scorecard used in Module 1 of the Digital Product Masterclass. Students validate 3 ideas before choosing one to build.*`,
    coverImage: '/insights/product-validation.jpg',
    category: 'Product Strategy',
    tags: ['Validation', 'Product Strategy', 'Pre-sale', 'Scorecards', 'MVP'],
    author: 'Shekhar Khadka',
    publishedAt: '2023-05-20',
    readTime: '13 min read',
    featured: false,
    series: 'Digital Product Foundations',
    seriesOrder: 3,
  },
  {
    id: 'insight-8',
    slug: 'creator-business-metrics',
    title: 'The 7 Metrics That Actually Matter for Creator Businesses (And How to Track Them)',
    excerpt: 'Stop tracking vanity metrics. These 7 numbers determine whether your creator business is healthy, growing, and valuable.',
    content: `# The 7 Metrics That Actually Matter for Creator Businesses

Vanity: followers, views, likes.
Sanity: revenue, profit, retention.

## The 7 Metrics Dashboard

### 1. Audience Growth Rate (Monthly %)
**Formula**: (New subs - Churned subs) / Total subs at start
**Target**: 10-20%/month (early), 5-10%/month (mature)
**Why**: Compounding growth = compounding revenue. Flat growth = flat business.

### 2. Email List Health Score
**Components**: Open rate (target >40%), Click rate (target >3%), Reply rate (target >1%), Churn rate (target <2%/month)
**Why**: Your list is your only owned asset. Health = future revenue potential.

### 3. Revenue Per Subscriber (RPS)
**Formula**: Monthly revenue / Total email subscribers
**Target**: $1-3 (early), $5-15 (growth), $20+ (mature)
**Why**: Normalizes for list size. Shows monetization efficiency. Track monthly.

### 4. Revenue Mix by Source
**Categories**: Sponsorships, Affiliate, Own Products, Services, Paid Newsletter, Other
**Target**: No single source >60%. Own products >40% at scale.
**Why**: Diversification = resilience. Sponsorship dependency = fragility.

### 5. Customer Acquisition Cost (CAC) by Channel
**Formula**: Channel spend (time $ + money) / Customers acquired
**Target**: CAC < 3-month LTV for each channel
**Why**: Tells you where to double down. Organic content CAC = time value.

### 6. Lifetime Value (LTV)
**Formula**: Average purchase value × Purchase frequency × Customer lifespan
**Target**: LTV > 3× CAC (healthy), > 5× CAC (excellent)
**Why**: Determines how much you can spend to grow. Products increase LTV.

### 7. Content ROI
**Formula**: (Revenue attributed to content - Content cost) / Content cost
**Track by**: Pillar piece (essay, video, podcast)
**Why**: Shows which content *actually* drives business. Not views — revenue.

## The Tracking System

**Weekly** (15 min):
- Subscriber count, open/click rates, revenue, content published

**Monthly** (1 hour):
- Full 7-metric dashboard, channel CAC, content ROI, cohort analysis

**Quarterly** (half day):
- LTV calculation, revenue mix strategy, pricing review, hire/plan

## Tools Stack

- **Dashboard**: Notion (manual entry) → Google Sheets (automation) → Baremetrics/ChartMogul (when >$10K MRR)
- **Email**: ConvertKit/Beehiiv analytics
- **Revenue**: Stripe + manual categorization
- **Attribution**: UTM parameters + ConvertKit segments + post-purchase survey ("How did you find us?")

## The One Metric to Rule Them All

**Revenue Per Engaged Subscriber (RPES)**

Engaged = opened 3 of last 5 emails.

RPES = Monthly revenue / Engaged subscribers

This filters out list bloat. It's the truest measure of business health.

My RPES: $12.40 (last 90 days).
Target: $15 by year end.

---

*This metrics framework is the foundation of my Newsletter Business Building partnership. We build the dashboard together in Month 1.*`,
    coverImage: '/insights/creator-metrics.jpg',
    category: 'Business',
    tags: ['Metrics', 'Analytics', 'KPIs', 'Business Health', 'Dashboard'],
    author: 'Shekhar Khadka',
    publishedAt: '2023-03-10',
    readTime: '10 min read',
    featured: false,
  },
];

export const featuredInsights = insights.filter((i) => i.featured);
export const allInsights = insights.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
export const getInsightBySlug = (slug: string) => insights.find((i) => i.slug === slug);
export const getInsightsByCategory = (category: Insight['category']) => insights.filter((i) => i.category === category);
export const getInsightsByTag = (tag: string) => insights.filter((i) => i.tags.includes(tag));
export const getInsightsBySeries = (series: string) => insights.filter((i) => i.series === series).sort((a, b) => (a.seriesOrder || 0) - (b.seriesOrder || 0));