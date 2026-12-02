/**
 * Skills & Expertise Data
 * Business, marketing, and entrepreneurial capabilities
 * Update this file to add/modify skills
 */

export interface Skill {
  name: string;
  level: 'Expert' | 'Advanced' | 'Proficient' | 'Learning';
  yearsExperience?: number;
  description?: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Digital Marketing',
    description: 'Growth strategies, funnel architecture, and channel expertise for creator businesses',
    skills: [
      { name: 'Email Marketing & Newsletter Growth', level: 'Expert', yearsExperience: 6, description: 'ConvertKit, Beehiiv, list growth, monetization, deliverability, automation' },
      { name: 'Content Strategy & Systems', level: 'Expert', yearsExperience: 5, description: 'Pillar content, atomic repurposing, editorial calendars, cross-platform distribution' },
      { name: 'Audience Building', level: 'Expert', yearsExperience: 5, description: 'Platform strategy (Twitter, LinkedIn, YouTube), growth loops, referral programs, lead magnets' },
      { name: 'Marketing Funnels & Automation', level: 'Advanced', yearsExperience: 5, description: 'Lead capture, nurture sequences, launch funnels, evergreen systems, ConvertKit/Make/Zapier' },
      { name: 'Sponsorship & Partnership Sales', level: 'Advanced', yearsExperience: 4, description: 'Media kits, outreach, negotiation, contract structures, sponsor retention, CPM optimization' },
      { name: 'Paid Acquisition', level: 'Proficient', yearsExperience: 3, description: 'Meta ads, newsletter sponsorships, creator co-ops, lookalike audiences, ROAS optimization' },
      { name: 'SEO & Organic Growth', level: 'Proficient', yearsExperience: 4, description: 'Content SEO, newsletter SEO, programmatic pages, keyword strategy, topical authority' },
    ],
  },
  {
    category: 'Product Strategy',
    description: 'Building, launching, and scaling digital products that generate revenue',
    skills: [
      { name: 'Digital Product Development', level: 'Expert', yearsExperience: 5, description: 'Courses, templates, tools, communities, memberships — from ideation to launch' },
      { name: 'Product Validation Frameworks', level: 'Expert', yearsExperience: 5, description: 'Scorecard validation, problem interviews, pre-sales, coming-soon pages, MVP scoping' },
      { name: 'Pricing Strategy & Psychology', level: 'Expert', yearsExperience: 4, description: 'Value-based pricing, price ladders, payment plans, bundling, psychological triggers' },
      { name: 'Launch Mechanics', level: 'Expert', yearsExperience: 5, description: 'Pre-launch, launch week, post-launch, scarcity, social proof, affiliate recruitment' },
      { name: 'Product Ladder Design', level: 'Advanced', yearsExperience: 4, description: 'Free → entry → core → premium tiers, upsell/cross-sell, lifetime value optimization' },
      { name: 'Course & Curriculum Design', level: 'Advanced', yearsExperience: 4, description: 'Learning objectives, module structure, engagement mechanics, completion optimization' },
      { name: 'Community Building', level: 'Advanced', yearsExperience: 3, description: 'Discord/Circle/Skool, engagement systems, moderation, retention, member-led growth' },
    ],
  },
  {
    category: 'Business & Entrepreneurship',
    description: 'Strategic thinking, business models, and operator-level execution',
    skills: [
      { name: 'Business Model Design', level: 'Expert', yearsExperience: 5, description: 'Revenue stacks, unit economics, CAC/LTV, margin optimization, scalable models' },
      { name: 'Creator Economy Strategy', level: 'Expert', yearsExperience: 4, description: 'Platform dynamics, monetization trends, tool landscape, investor perspective' },
      { name: 'Strategic Advisory & Consulting', level: 'Advanced', yearsExperience: 4, description: 'Growth audits, strategy sprints, board advisory, due diligence, team capability building' },
      { name: 'Financial Modeling for Creators', level: 'Advanced', yearsExperience: 4, description: 'Revenue forecasting, pricing models, investment decisions, cash flow management' },
      { name: 'Operations & Systems Design', level: 'Advanced', yearsExperience: 4, description: 'SOPs, team hiring, contractor management, tool stacks, automation architecture' },
      { name: 'Negotiation & Deal Structure', level: 'Advanced', yearsExperience: 4, description: 'Sponsorship contracts, partnership agreements, equity deals, service contracts' },
      { name: 'Personal Brand & Thought Leadership', level: 'Expert', yearsExperience: 5, description: 'Positioning, content authority, speaking, media, network effects, category creation' },
    ],
  },
  {
    category: 'Technical Foundations',
    description: 'Technical literacy for building and operating digital businesses',
    skills: [
      { name: 'No-Code/Low-Code Platforms', level: 'Expert', yearsExperience: 4, description: 'Notion, Webflow, Zapier/Make, Airtable, Softr, Bubble — rapid prototyping' },
      { name: 'Email & Marketing Automation', level: 'Expert', yearsExperience: 5, description: 'ConvertKit, Beehiiv, ActiveCampaign, segmentation, sequences, deliverability' },
      { name: 'Analytics & Data', level: 'Advanced', yearsExperience: 4, description: 'Google Analytics, Mixpanel, ConvertKit metrics, Stripe dashboards, cohort analysis' },
      { name: 'Payment & Commerce Systems', level: 'Advanced', yearsExperience: 4, description: 'Stripe, Paddle, Lemon Squeezy, ThriveCart, subscriptions, affiliates, tax compliance' },
      { name: 'Web Fundamentals', level: 'Proficient', yearsExperience: 6, description: 'HTML/CSS, DNS, hosting, performance, security basics, landing page optimization' },
      { name: 'AI Integration for Workflows', level: 'Proficient', yearsExperience: 2, description: 'ChatGPT/Claude for content, coding assistants, automation, evaluation frameworks' },
    ],
  },
];

// Flattened list for easy iteration
export const allSkills = skillCategories.flatMap((cat) =>
  cat.skills.map((skill) => ({ ...skill, category: cat.category }))
);

// Get skills by level
export const getSkillsByLevel = (level: Skill['level']) =>
  allSkills.filter((s) => s.level === level);

// Get expert skills for highlight
export const expertSkills = allSkills.filter((s) => s.level === 'Expert');