import { Metadata } from 'next';
import { Hero, FeaturedWork, FeaturedProducts, ServicesOverview, Process, AboutPreview, CTA, TechStack, Testimonials } from '@/components/sections';
import { brand } from '@/lib/brand';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: brand.name,
  description: brand.description,
  openGraph: {
    title: `${brand.name} — ${brand.title}`,
    description: brand.description,
    type: 'website',
  },
};

export default function Home() {
  return (
    <div className="bg-background text-text-primary">
      <Hero />
      <FeaturedProducts />
      <FeaturedWork />
      <ServicesOverview />
      {/* <Process /> */}
      <AboutPreview />
      <TechStack />
      <Testimonials />
      <CTA />
    </div>
  );
}