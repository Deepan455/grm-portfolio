import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SectionHeader, Container } from '@/components/ui/Section';
import { Card, CardContent } from '@/components/ui/Card';
import { Button, ArrowRightIcon } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { skillCategories, expertSkills } from '@/lib/data/skills';
import { brand } from '@/lib/brand';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Shekhar Khadka — entrepreneur, digital marketer, and digital product creator. Background, philosophy, and approach to building online businesses.',
  openGraph: {
    title: 'About | Shekhar Khadka',
    description: 'Entrepreneur who builds and grows digital businesses, products, and audiences.',
    type: 'website',
  },
};

const values = [
  {
    title: 'Audience First, Product Second',
    description: 'Distribution is the moat. Build the audience, understand their problems deeply, then create what they\'re already asking for. The reverse order is how you waste months.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: 'Systems Over Willpower',
    description: 'Consistency comes from systems, not motivation. I build content systems, funnel systems, operation systems — so the business runs without heroic effort.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    title: 'Ship to Learn, Not to Perfect',
    description: 'Real feedback from real customers beats perfect planning. I optimize for fast iteration cycles — get something sellable in hands quickly, then improve based on revenue data.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: 'Own the Relationship',
    description: 'Platforms rent audiences. Email owns them. Every business I build prioritizes the owned channel — the list, the community, the direct relationship.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Teach What You Do',
    description: 'The best way to master something is to teach it. My courses, frameworks, and content come from what I\'m actively building — not theory, but live experiments.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    title: 'Long-Term Thinking',
    description: 'Short-term tactics burn out. I build for compounding: audience compounds, products compound, relationships compound. The best opportunities come from playing the long game.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const timeline = [
  { year: '2022–Present', role: 'Entrepreneur & Digital Product Creator', company: 'Independent', description: 'Built portfolio of digital products (courses, templates, tools) generating $600K+ ARR. Grew email list to 25K+. Advise brands and investors on creator economy strategy.' },
  { year: '2020–2022', role: 'Growth Marketer', company: 'SaaS Startup', description: 'Led growth for B2B SaaS from $10K to $100K MRR. Built content engine, SEO strategy, referral program, and email automation. Learned what actually drives sustainable growth.' },
  { year: '2018–2020', role: 'Content & Community Manager', company: 'EdTech Company', description: 'Built community of 50K+ learners. Created content strategy, email programs, and event series. First taste of audience-building at scale.' },
  { year: '2016–2018', role: 'Marketing Coordinator', company: 'Digital Agency', description: 'Managed campaigns for DTC and B2B clients. Learned paid acquisition, email marketing, and analytics. Foundation of my marketing toolkit.' },
];

export default function AboutPage() {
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
              About
            </Badge>
            <h1 className="text-display-lg font-extrabold text-text-primary tracking-tight mb-6">
              Building Digital Businesses<br className="hidden lg:block" />
              <span className="text-gradient-brand">That Compound</span>
            </h1>
            <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
              I&apos;m Shekhar Khadka — an entrepreneur who builds and grows digital businesses. From creating and selling digital products to building audiences and helping others do the same.
            </p>
          </div>
        </Container>
      </section>

      {/* Story */}
      <section className="py-20 lg:py-24">
        <Container size="lg">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 mb-12 lg:mb-0">
              <div className="relative">
                <div className="aspect-[4/5] bg-surface border border-border rounded-2xl overflow-hidden">
                  <Image
                    src="/male_avatar.jpg"
                    alt={brand.name}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-primary/10 rounded-full blur-3xl" aria-hidden="true" />
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-accent/10 rounded-full blur-3xl" aria-hidden="true" />
              </div>
            </div>

            <div className="lg:col-span-7 lg:pt-8 space-y-8 text-body-lg text-text-secondary leading-relaxed">
              <div className="space-y-6">
                <p>
                  I started my journey as a creator trying to monetize my knowledge. Like most, I built products nobody wanted, posted content nobody saw, and wondered why the &ldquo;build it and they will come&rdquo; advice failed.
                </p>
                <p>
                  The breakthrough came when I reversed the order: audience first, product second. I built an email list of 25,000+ creators, launched a course that did $450K in revenue, created a Notion template used by 3,000+ creators, and built a newsletter growth service that&apos;s helped clients 3x their subscribers.
                </p>
                <p>
                  Today, I run a portfolio of digital products, advise brands and investors on creator economy strategy, and share everything I learn through my writing and courses. My mission: help creators turn their expertise into sustainable businesses — not hobbies.
                </p>
              </div>

              <div className="pt-8 border-t border-border">
                <h3 className="text-heading-md font-bold text-text-primary mb-4">Currently</h3>
                <ul className="space-y-3 text-body-md text-text-secondary">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-brand-primary flex-shrink-0" />
                    Running a portfolio of 6 digital products
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-brand-primary flex-shrink-0" />
                    Advising brands & investors on creator economy
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-brand-primary flex-shrink-0" />
                    Writing weekly on audience growth & product strategy
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-brand-primary flex-shrink-0" />
                    Building a marketplace for creator-brand partnerships
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-24 bg-surface border-y border-border">
        <Container size="lg">
          <SectionHeader
            label="Philosophy"
            title="How I approach building businesses"
            description="These principles guide every product, every campaign, and every strategic decision."
            aligned="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {values.map((value, index) => (
              <article key={index} className="group">
                <Card variant="interactive" padding="lg" hover className="h-full">
                  <CardContent>
                    <div className="w-12 h-12 rounded-xl bg-brand-primary-light dark:bg-brand-primary-light text-brand-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      {value.icon}
                    </div>
                    <h3 className="text-heading-sm font-bold text-text-primary mb-3">{value.title}</h3>
                    <p className="text-body-md text-text-secondary">{value.description}</p>
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-24">
        <Container size="lg">
          <SectionHeader
            label="Journey"
            title="Where I&apos;ve been"
            description="From marketing coordinator to independent entrepreneur building a portfolio of digital businesses."
            aligned="center"
          />

          <div className="relative max-w-2xl mx-auto mt-12">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" aria-hidden="true" />
            <div className="space-y-12">
              {timeline.map((item) => (
                <article key={item.year} className="relative lg:flex gap-8">
                  <div className="absolute lg:left-8 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-brand-primary border-4 border-background z-10" aria-hidden="true" />
                  <div className="lg:w-24 lg:order-1 lg:pr-8 lg:text-right lg:pt-2 flex-shrink-0">
                    <time className="text-label font-bold text-brand-primary">{item.year}</time>
                  </div>
                  <div className="lg:pl-20 lg:pr-0 lg:order-2 pt-4 lg:pt-0">
                    <h4 className="text-heading-sm font-bold text-text-primary">{item.role}</h4>
                    <p className="text-body-md text-brand-primary mb-2">{item.company}</p>
                    <p className="text-body-md text-text-secondary">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Expertise */}
      <section className="py-20 lg:py-24 bg-surface border-y border-border">
        <Container size="lg">
          <SectionHeader
            label="Expertise"
            title="Commercial capabilities, production experience"
            description="Capabilities I&apos;ve used to build six-figure product businesses, grow audiences to 25K+, and advise brands and investors in the creator economy."
            aligned="center"
          />

          <div className="space-y-10 mt-12">
            {skillCategories.map((category) => (
              <div key={category.category}>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <Badge variant="brand" size="sm">{category.category}</Badge>
                    <h3 className="text-heading-sm font-bold text-text-primary mt-2">{category.description}</h3>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill.name}
                      variant={skill.level === 'Expert' ? 'brand' : skill.level === 'Advanced' ? 'default' : 'subtle'}
                      size="sm"
                    >
                      {skill.name}
                      {skill.level === 'Expert' && <span className="ml-1.5 text-xs opacity-70">★</span>}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}

            <div className="pt-8 border-t border-border">
              <h4 className="text-heading-sm font-bold text-text-primary mb-4 text-center">
                Deepest expertise — production-proven
              </h4>
              <div className="flex flex-wrap justify-center gap-2">
                {expertSkills.map((skill) => (
                  <Badge key={skill.name} variant="brand" size="md" className="font-medium">
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-surface border-t border-border">
        <Container size="sm" className="text-center">
          <h2 className="text-heading-lg font-bold text-text-primary mb-4">Want to work together?</h2>
          <p className="text-body-lg text-text-secondary mb-8">
            I&apos;m always interested in challenging problems, great teams, and creator economy opportunities. Let&apos;s talk about what you&apos;re building.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" icon={<ArrowRightIcon />} iconPosition="right" asChild>
              <Link href="/contact">{brand.cta.primary}</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/products">See My Products</Link>
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}