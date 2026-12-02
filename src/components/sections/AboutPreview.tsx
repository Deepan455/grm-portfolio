'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button, ArrowRightIcon } from '@/components/ui/Button';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Badge } from '@/components/ui/Badge';
import { brand } from '@/lib/brand';

export function AboutPreview() {
  return (
    <Section size="xl" background="surface" aria-labelledby="about-heading">
      <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-start">
        {/* Visual */}
        <div className="lg:col-span-5 mb-12 lg:mb-0 lg:sticky lg:top-24">
          <div className="relative">
            <div className="aspect-[4/5] bg-surface border border-border rounded-2xl overflow-hidden relative">
              <Image
                src="/male_avatar.jpg"
                alt={brand.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
            {/* Accent corner */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-primary/10 rounded-full blur-3xl" aria-hidden="true" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-accent/10 rounded-full blur-3xl" aria-hidden="true" />
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-7 lg:pt-8">
          <SectionHeader
            label="About"
            title="Entrepreneur, marketer, product creator"
            description="I&apos;m Shekhar Khadka — I build and grow digital businesses. From creating and selling digital products to building audiences and helping others do the same, I operate at the intersection of marketing, product, and entrepreneurship."
            aligned="left"
          />

          <div className="space-y-8 text-body-lg text-text-secondary leading-relaxed">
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

          {/* Focus areas - roles */}
          <div className="flex flex-wrap gap-3">
            {brand.positioning.roles.map((role, i) => (
              <Badge key={i} variant="subtle" size="md">
                {role}
              </Badge>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-8 border-t border-border">
            <Button size="lg" icon={<ArrowRightIcon />} iconPosition="right" asChild className="min-w-[200px]">
              <Link href="/about">Read My Story</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="min-w-[200px]">
              <Link href="/contact">{brand.cta.contact}</Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}