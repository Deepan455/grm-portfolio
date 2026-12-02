'use client';

import Image from 'next/image';
import { useState, type MouseEvent } from 'react';
import { Button, ArrowRightIcon } from '@/components/ui/Button';
import { brand } from '@/lib/brand';

type HeroIconId = 'computer' | 'chat' | 'whatsapp' | 'mobile' | 'zoom';
type IconOffset = { x: number; y: number };

export function Hero() {
  const [iconOffsets, setIconOffsets] = useState<Partial<Record<HeroIconId, IconOffset>>>({});

  const moveIconAway = (id: HeroIconId, event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    let x = bounds.left + bounds.width / 2 - event.clientX;
    let y = bounds.top + bounds.height / 2 - event.clientY;
    let distance = Math.hypot(x, y);

    if (distance < 1) {
      x = 0;
      y = -1;
      distance = 1;
    }

    setIconOffsets((current) => ({
      ...current,
      [id]: { x: (x / distance) * 100, y: (y / distance) * 100 },
    }));
  };

  const iconTransform = (id: HeroIconId) => {
    const offset = iconOffsets[id] ?? { x: 0, y: 0 };
    return `translate3d(${offset.x}px, ${offset.y}px, 0)`;
  };

  return (
    <section
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background"
      onMouseLeave={() => setIconOffsets({})}
    >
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

      <div className="pointer-events-none absolute inset-0 z-20 hidden xl:block" aria-hidden="true">
        <div
          className="pointer-events-auto absolute left-[3%] top-[18%] transition-transform duration-700 ease-out"
          onMouseEnter={(event) => moveIconAway('computer', event)}
          style={{ transform: iconTransform('computer') }}
        >
          <Image
            src="/3dassets/3dicons-computer-dynamic-color.png"
            alt=""
            width={512}
            height={512}
            sizes="144px"
            className="animate-hero-float h-36 w-36 opacity-80 drop-shadow-xl"
            style={{ animationDelay: '-1s' }}
          />
        </div>
        <div
          className="animate-hero-drift-left absolute left-[4%] top-[47%]"
          style={{ animationPlayState: iconOffsets.chat ? 'paused' : 'running' }}
        >
          <div
            className="pointer-events-auto transition-transform duration-700 ease-out"
            onMouseEnter={(event) => moveIconAway('chat', event)}
            style={{ transform: iconTransform('chat') }}
          >
            <Image
              src="/3dassets/3dicons-chat-bubble-dynamic-color.png"
              alt=""
              width={512}
              height={512}
              sizes="112px"
              className="animate-hero-float h-28 w-28 opacity-80 drop-shadow-xl"
              style={{ animationDelay: '-3s' }}
            />
          </div>
        </div>
        <div
          className="pointer-events-auto absolute left-[3%] bottom-[13%] transition-transform duration-700 ease-out"
          onMouseEnter={(event) => moveIconAway('whatsapp', event)}
          style={{ transform: iconTransform('whatsapp') }}
        >
          <Image
            src="/3dassets/3dicons-whatsapp-dynamic-color.png"
            alt=""
            width={512}
            height={512}
            sizes="112px"
            className="animate-hero-float h-28 w-28 opacity-80 drop-shadow-xl"
            style={{ animationDelay: '-2s' }}
          />
        </div>
        <div
          className="pointer-events-auto absolute right-[3%] top-[20%] transition-transform duration-700 ease-out"
          onMouseEnter={(event) => moveIconAway('mobile', event)}
          style={{ transform: iconTransform('mobile') }}
        >
          <Image
            src="/3dassets/3dicons-mobile-dynamic-color.png"
            alt=""
            width={512}
            height={512}
            sizes="128px"
            className="animate-hero-float h-32 w-32 opacity-80 drop-shadow-xl"
            style={{ animationDelay: '-2.5s' }}
          />
        </div>
        <div
          className="animate-hero-drift-right absolute right-[4%] top-[54%]"
          style={{ animationPlayState: iconOffsets.zoom ? 'paused' : 'running' }}
        >
          <div
            className="pointer-events-auto transition-transform duration-700 ease-out"
            onMouseEnter={(event) => moveIconAway('zoom', event)}
            style={{ transform: iconTransform('zoom') }}
          >
            <Image
              src="/3dassets/3dicons-zoom-dynamic-color.png"
              alt=""
              width={512}
              height={512}
              sizes="112px"
              className="animate-hero-float h-28 w-28 opacity-80 drop-shadow-xl"
              style={{ animationDelay: '-4s' }}
            />
          </div>
        </div>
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