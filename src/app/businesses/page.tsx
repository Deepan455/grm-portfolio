import type { Metadata } from 'next';
import { getBusinesses, getBusinessesPageDescription } from '@/lib/businesses';
import { BusinessesDirectory } from '@/components/businesses/BusinessesDirectory';
import { Container } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Businesses Directory',
  description: 'Explore business profiles, pitch details, revenue figures, and reviews.',
  openGraph: {
    title: 'Businesses Directory | Shekhar Khadka',
    description: 'Explore business profiles, pitch details, revenue figures, and reviews.',
    type: 'website',
  },
};

export const dynamic = 'force-dynamic';

export default function BusinessesPage() {
  const businesses = getBusinesses();
  const pageDescription = getBusinessesPageDescription();

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <section className="relative overflow-hidden border-b border-border bg-surface py-4 sm:py-6 lg:py-12">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-accent/5 blur-3xl" />
        </div>
        <Container size="lg">
          <div className="mx-auto max-w-3xl text-center mt-6">
            <h1 className="mb-4 text-display-md font-extrabold tracking-tight text-text-primary sm:text-display-lg">
              Businesses &amp; Products
            </h1>
            <p className="whitespace-pre-line text-body-md text-text-secondary sm:text-body-lg">
              {pageDescription}
            </p>
          </div>
        </Container>
      </section>

      <section className="pt-6 pb-6 lg:pt-8 lg:pb-12">
        <Container size="lg">
          <BusinessesDirectory businesses={businesses} />
        </Container>
      </section>
    </div>
  );
}
