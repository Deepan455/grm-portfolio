'use client';

import Link from 'next/link';
import { Button, ArrowRightIcon } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { brand } from '@/lib/brand';

export function CTA() {
  return (
    <Section size="lg" background="gradient" aria-labelledby="cta-heading">
      <div className="relative max-w-3xl mx-auto text-center">
        {/* Background atmosphere */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 py-8">
          <h2 id="cta-heading" className="text-display-md font-extrabold text-text-primary tracking-tight mb-6 animate-fade-in-up">
            Ready to build your digital business?
          </h2>

          <p className="text-body-lg text-text-secondary mb-10 max-w-2xl mx-auto animate-fade-in-up delay-1">
            Whether you&apos;re launching your first product, scaling your audience, or exploring creator economy partnerships — let&apos;s explore what we can build together.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-2">
            <Button size="xl" icon={<ArrowRightIcon />} iconPosition="right" className="min-w-[220px] py-5" asChild>
              <Link href="/contact">Start a Conversation</Link>
            </Button>
            <Button variant="outline" size="xl" className="min-w-[220px] py-5" asChild>
              <Link href="/products">Explore My Products</Link>
            </Button>
          </div>

          {/* Alternative contact */}
          <p className="mt-8 text-body-sm text-text-muted animate-fade-in-up delay-3">
            Prefer email? <a href={`mailto:${brand.contact.email}`} className="text-brand-primary hover:text-brand-primary-hover underline">Direct message</a> — I read every inquiry.
          </p>
        </div>
      </div>
    </Section>
  );
}