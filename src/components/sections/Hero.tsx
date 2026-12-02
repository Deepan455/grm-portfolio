'use client';

import { Button, ArrowRightIcon } from '@/components/ui/Button';
import { brand } from '@/lib/brand';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Subtle atmospheric background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-primary/3 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-accent/3 rounded-full blur-3xl" />
      </div>

      {/* Fine grain texture */}
      <div className="absolute inset-0 -z-10 opacity-[0.02]" aria-hidden="true">
        <svg className="w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="none">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-12 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow / Label */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-label font-medium mb-8 animate-fade-in-up border border-brand-primary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary" />
            </span>
            {brand.tagline}
          </div>

          {/* Main Headline */}
          <h1 className="text-display-xl font-extrabold text-text-primary tracking-tight leading-[1.02] mb-8 animate-fade-in-up delay-1">
            I build and grow <br />
            <span className="text-gradient-brand">digital businesses</span>
          </h1>

          {/* Subheadline */}
          <p className="text-body-lg text-text-secondary max-w-2xl mx-auto mb-12 animate-fade-in-up delay-2">
            {brand.positioning.primary}
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-3">
            <Button size="lg" icon={<ArrowRightIcon />} iconPosition="right" className="min-w-[220px]">
              {brand.cta.secondary}
            </Button>
            <Button variant="outline" size="lg" className="min-w-[220px]">
              {brand.cta.contact}
            </Button>
          </div>

          {/* Focus areas - business oriented */}
          <div className="mt-16 animate-fade-in-up delay-4">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-sm text-text-muted">
              {brand.positioning.focusAreas.map((area, i) => (
                <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-border text-text-secondary">
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="mt-20 animate-fade-in-up delay-5">
            <div className="flex flex-col items-center gap-2 text-text-muted text-sm">
              <span className="text-label tracking-widest">Scroll to explore</span>
              <div className="w-1 h-10 bg-gradient-to-b from-brand-primary/50 to-transparent rounded-full relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-primary animate-ping" style={{ animationDuration: '2s' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}