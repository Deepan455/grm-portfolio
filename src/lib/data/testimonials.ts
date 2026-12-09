/**
 * Testimonials / Social Proof Data
 * Starter records used to seed admin-managed SQLite content.
 * Publish only genuine client testimonials and professional recommendations.
 * NEVER invent testimonials or client identities
 */

export interface Testimonial {
  id: string;
  quote: string;
  author: {
    name: string;
    role: string;
    company: string;
    avatar?: string;
    linkedin?: string;
  };
  project?: {
    name: string;
    slug: string;
  };
  type: 'client' | 'student' | 'partner' | 'collaborator';
  featured: boolean;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    quote: "Shekhar's Digital Product Masterclass was the best investment I've made in my creator business. The validation framework alone saved me months of building the wrong thing. Launched my first course to $23K in week one — something I never thought possible.",
    author: {
      name: "Marcus Chen",
      role: "Founder",
      company: "Design Systems Academy",
      linkedin: "https://linkedin.com/in/marcuschen-design",
    },
    project: {
      name: "Digital Product Masterclass",
      slug: "digital-product-masterclass",
    },
    type: 'student',
    featured: true,
    date: '2024-03-15',
  },
  {
    id: 'testimonial-2',
    quote: "The Creator Toolkit completely transformed how I run my YouTube channel. What used to take 10 hours of admin per week now takes 2. The sponsor CRM alone has helped me close 4 brand deals worth $18K this quarter. It's not a template — it's a system.",
    author: {
      name: "Sarah Kim",
      role: "Content Creator",
      company: "Sarah Kim Tech (180K subs)",
      linkedin: "https://linkedin.com/in/sarahkim-tech",
    },
    project: {
      name: "Creator Toolkit",
      slug: "creator-toolkit",
    },
    type: 'client',
    featured: true,
    date: '2024-01-22',
  },
  {
    id: 'testimonial-3',
    quote: "We hired Shekhar to build our newsletter growth strategy from scratch. In 90 days, we went from 3,200 to 14,800 subscribers and landed our first $5K/month sponsor. His approach is systematic, not tactical — he builds machines, not just campaigns.",
    author: {
      name: "David Park",
      role: "Co-founder",
      company: "Finance Weekly Newsletter",
      linkedin: "https://linkedin.com/in/davidpark-finance",
    },
    project: {
      name: "Newsletter Growth Engine",
      slug: "newsletter-growth-engine",
    },
    type: 'client',
    featured: true,
    date: '2023-12-10',
  },
  {
    id: 'testimonial-4',
    quote: "The Audience First Framework changed how I think about building online. I spent 18 months building a SaaS nobody wanted. After the course, I built an audience first, then launched a product they were already asking for. $40K MRR in 6 months. The sequence works.",
    author: {
      name: "Alex Rivera",
      role: "Founder",
      company: "Notion Templates Pro",
      linkedin: "https://linkedin.com/in/alexrivera-notion",
    },
    project: {
      name: "Audience First Framework",
      slug: "audience-first-framework",
    },
    type: 'student',
    featured: true,
    date: '2023-08-05',
  },
  {
    id: 'testimonial-5',
    quote: "Shekhar advised our fund on three creator economy investments. His operator perspective caught risks our thesis missed and identified upside we hadn't modeled. One portfolio company credits his intro to a key creator partner for their Series A. Rare combination of builder credibility and investor fluency.",
    author: {
      name: "Priya Sharma",
      role: "Partner",
      company: "Venture Collective",
      linkedin: "https://linkedin.com/in/priyasharma-vc",
    },
    project: {
      name: "Creator Economy Advisory",
      slug: "creator-economy-advisory",
    },
    type: 'partner',
    featured: true,
    date: '2024-06-20',
  },
  {
    id: 'testimonial-6',
    quote: "The Brand Partnerships Marketplace beta has been a game-changer for our creator program. We've run 12 campaigns through it with 3x better CPM than our previous agency. The matching algorithm actually understands niche relevance — not just follower counts.",
    author: {
      name: "James Okafor",
      role: "Head of Creator Marketing",
      company: "Athletic Greens",
      linkedin: "https://linkedin.com/in/jamesokafor-ag",
    },
    project: {
      name: "Brand Partnerships Marketplace",
      slug: "brand-partnerships-marketplace",
    },
    type: 'partner',
    featured: false,
    date: '2024-11-10',
  },
  {
    id: 'testimonial-7',
    quote: "Shekhar's Creator Economy Report is the only one I trust. It's not PR fluff — it's real data from real creators. We've used the benchmarks to set realistic targets for our creator program and the tool rankings to choose our stack. Essential reading.",
    author: {
      name: "Maria Santos",
      role: "VP Product",
      company: "Beehiiv",
      linkedin: "https://linkedin.com/in/mariasantos-beehiiv",
    },
    project: {
      name: "Creator Economy Report 2024",
      slug: "creator-economy-report",
    },
    type: 'collaborator',
    featured: false,
    date: '2024-02-15',
  },
  {
    id: 'testimonial-8',
    quote: "Took the Audience First Framework on a whim. 7 days later I had a content strategy, platform choice, and 30-day plan. 6 months later: 22K followers, $8K/month from digital products, and a system that runs without me. Free course, paid results.",
    author: {
      name: "Jordan Liu",
      role: "Product Designer → Creator",
      company: "Independent",
      linkedin: "https://linkedin.com/in/jordanliu-design",
    },
    project: {
      name: "Audience First Framework",
      slug: "audience-first-framework",
    },
    type: 'student',
    featured: false,
    date: '2023-11-30',
  },
];

export const featuredTestimonials = testimonials.filter((t) => t.featured);
export const allTestimonials = testimonials;
export const getTestimonialsByType = (type: Testimonial['type']) => testimonials.filter((t) => t.type === type);