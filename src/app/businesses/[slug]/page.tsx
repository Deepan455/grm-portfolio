import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';
import { ExternalLinkIcon } from '@/components/ui/Button';
import { DemoBusinessLogo } from '@/components/businesses/DemoBusinessLogo';
import { Container } from '@/components/ui/Section';
import { formatUsd } from '@/lib/data/shark-tank';
import { getBusinessBySlug } from '@/lib/businesses';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const business = getBusinessBySlug(slug);

  if (!business) {
    return { title: 'Business Not Found' };
  }

  return {
    title: `${business.companyName} Business Profile`,
    description: business.companyDescription,
    openGraph: {
      title: `${business.companyName} Business Profile | Shekhar Khadka`,
      description: business.companyDescription,
      type: 'article',
    },
  };
}

export default async function BusinessDetailPage({ params }: Props) {
  const { slug } = await params;
  const business = getBusinessBySlug(slug);

  if (!business) {
    notFound();
  }

  const percent = (amount: number | null) => amount === null ? 'Not disclosed' : `${amount}%`;
  const video = business.youtubeVideo;
  const validVideo = video && /^[A-Za-z0-9_-]{11}$/.test(video.id);

  return (
    <article className="min-h-screen bg-background pb-16 pt-24 text-text-primary">
      <Container size="lg">
        <Link
          href="/businesses"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-brand-primary"
        >
          <span aria-hidden="true">←</span>
          Back to businesses
        </Link>

        <div className="space-y-4">
          <div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(20rem,0.95fr)]">
            <header className="min-w-0">
              <div className="mb-3 flex items-center gap-3">
                <DemoBusinessLogo companyName={business.companyName} logo={business.logo} size="md" />
                <div className="min-w-0">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wide text-text-muted">{business.industry}</p>
                  <h1 className="text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl">{business.companyName}</h1>
                  <div className="mt-2">
                    <Badge variant="brand" size="sm">{business.businessCategory}</Badge>
                  </div>
                </div>
              </div>
              <p className="mb-4 text-sm leading-6 text-text-secondary">{business.companyDescription}</p>
              <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-2">
                <DetailField label="Show / season" value={`${business.showName} · Season ${business.season}`} />
                <DetailField label="Headquarters" value={business.headquartersLocation} />
                <DetailField label="Founded" value={String(business.foundedYear)} />
                <DetailField label="Website" value={business.website} href={business.website} />
              </dl>
              {business.demo && (
                <p className="mt-4 rounded-lg border border-brand-accent/20 bg-brand-accent-light/50 p-3 text-xs leading-5 text-text-secondary">
                  Fictional profile. Any real brand logo or video is unrelated and shown only as a visual example.
                </p>
              )}

            </header>

            <section className="min-w-0" aria-labelledby="video-heading">
              <h2 id="video-heading" className="mb-3 text-base font-bold text-text-primary">
                {video ? 'Sample Shark Tank clip' : 'YouTube product video'}
              </h2>
              <div className="aspect-video overflow-hidden rounded-xl border border-border bg-background">
                {validVideo ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                    title={video.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary" aria-hidden="true">
                      <svg className="ml-1 h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5.14v13.72a1 1 0 001.5.87l11-6.86a1 1 0 000-1.7l-11-6.86A1 1 0 008 5.14z" />
                      </svg>
                    </span>
                    <p className="font-semibold text-text-primary">Product video coming soon</p>
                    <p className="max-w-md text-sm text-text-secondary">
                      Add a YouTube video ID to this profile to display its product video here.
                    </p>
                  </div>
                )}
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
                {video ? (
                  <>
                    <p>Unrelated real pitch: {video.title} · {video.channel}</p>
                    <a href={video.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-brand-primary hover:underline">
                      Watch on YouTube <ExternalLinkIcon className="h-3.5 w-3.5" />
                    </a>
                  </>
                ) : (
                  <p>Fictional demo profile — no real Shark Tank footage is represented.</p>
                )}
              </div>
            </section>
          </div>

          <section className="rounded-2xl border border-border bg-surface p-4 sm:p-5" aria-labelledby="pitch-heading">
            <h2 id="pitch-heading" className="mb-3 text-heading-md font-bold text-text-primary">Pitch &amp; deal</h2>
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
              <DetailField label="Episode number" value={String(business.episodeNumber)} />
              <DetailField label="Air date" value={business.airDate} />
              <DetailField label="Initial ask amount" value={formatUsd(business.initialAskAmountUsd)} />
              <DetailField label="Initial equity offered" value={percent(business.initialEquityOfferedPercent)} />
              <DetailField label="Initial valuation" value={formatUsd(business.initialValuationUsd)} />
              <DetailField label="Outcome" value={business.outcome} />
              <DetailField label="Final investment amount" value={formatUsd(business.finalInvestmentAmountUsd)} />
              <DetailField label="Final equity" value={percent(business.finalEquityPercent)} />
              <DetailField label="Final company valuation" value={formatUsd(business.finalCompanyValuationUsd)} />
              <DetailField label="Investor names" value={business.investorSharkNames.join(', ') || null} />
            </dl>
          </section>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(17rem,0.75fr)]">
            <section className="rounded-2xl border border-border bg-surface p-4 sm:p-5" aria-labelledby="company-heading">
              <h2 id="company-heading" className="mb-3 text-heading-md font-bold text-text-primary">Company profile</h2>
              <dl className="grid gap-x-5 gap-y-2 sm:grid-cols-2 xl:grid-cols-3">
                <DetailField label="Company name" value={business.companyName} />
                <DetailField label="Website" value={business.website} href={business.website} />
                <DetailField label="Industry" value={business.industry} />
                <DetailField label="Business category" value={business.businessCategory} />
                <DetailField className="sm:col-span-2 xl:col-span-3" label="Company description" value={business.companyDescription} />
                <DetailField label="Headquarters / location" value={business.headquartersLocation} />
                <DetailField label="Country" value={business.country} />
                <DetailField label="Founded year" value={String(business.foundedYear)} />
                <DetailField label="Founder 1" value={business.founder1} />
                <DetailField label="Founder 2" value={business.founder2} />
                <DetailField label="Founder 3" value={business.founder3} />
                <DetailField label="Founder 4" value={business.founder4} />
              </dl>
            </section>

            <section className="rounded-2xl border border-border bg-surface p-4 sm:p-5" aria-labelledby="performance-heading">
              <h2 id="performance-heading" className="mb-3 text-heading-md font-bold text-text-primary">Business at a glance</h2>
              <div className="grid gap-2">
                <MetricCard label="Annual revenue" value={formatUsd(business.annualRevenueUsd)} icon="revenue" />
                <MetricCard label="Monthly sales" value={formatUsd(business.monthlySalesUsd)} icon="sales" />
                <MetricCard label="Gross margin" value={percent(business.grossMarginPercent)} icon="margin" />
              </div>
            </section>
          </div>

          <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
              <h2 className="mb-3 text-heading-md font-bold text-text-primary">My review</h2>
              <p className="mb-4 whitespace-pre-line text-body-md leading-relaxed text-text-secondary">{business.review}</p>
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-text-muted">Verdict</h3>
              <p className="text-body-md leading-relaxed text-text-primary">{business.verdict}</p>
            </div>

            <aside className="space-y-4">
              <section className="rounded-2xl border border-border bg-surface p-4" aria-labelledby="contact-heading">
                <h2 id="contact-heading" className="mb-3 text-sm font-semibold uppercase tracking-wide text-text-muted">Contact &amp; research</h2>
                <dl className="space-y-3">
                  <DetailField label="Company LinkedIn" value={business.companyLinkedIn} href={business.companyLinkedIn ?? undefined} />
                  <DetailField label="Contact email" value={business.contactEmail} href={business.contactEmail ? `mailto:${business.contactEmail}` : undefined} />
                  <DetailField label="Contact number" value={business.contactNumber} />
                  <DetailField label="Research date" value={business.researchDate} />
                </dl>
              </section>

              <section className="rounded-2xl border border-border bg-surface p-4" aria-labelledby="links-heading">
                <h2 id="links-heading" className="mb-3 text-sm font-semibold uppercase tracking-wide text-text-muted">Related links</h2>
                <ul className="space-y-2">
                  <li>
                    <ExternalLink href={business.sourceUrl} label="Source URL" />
                  </li>
                  {business.relatedLinks.map((link) => (
                    <li key={link.href}>
                      <ExternalLink href={link.href} label={link.label} />
                    </li>
                  ))}
                </ul>
              </section>
            </aside>
          </section>
        </div>
      </Container>
    </article>
  );
}

function DetailField({ label, value, href, className = '' }: { label: string; value: string | null; href?: string; className?: string }) {
  const external = href?.startsWith('http') ?? false;

  return (
    <div className={className}>
      <dt className="text-sm text-text-muted">{label}</dt>
      <dd className="mt-1 break-words text-sm font-medium text-text-primary">
        {value ? (
          href ? (
            <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="text-brand-primary hover:underline">
              {value}
            </a>
          ) : value
        ) : 'Not provided'}
      </dd>
    </div>
  );
}

function MetricCard({ label, value, icon }: { label: string; value: string; icon: 'revenue' | 'sales' | 'margin' }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-background p-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary" aria-hidden="true">
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {icon === 'revenue' && <><path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" /></>}
          {icon === 'sales' && <><path d="M3 3v18h18" /><path d="m7 14 4-4 4 3 6-7" /></>}
          {icon === 'margin' && <><path d="M19 5 5 19" /><circle cx="7" cy="7" r="2" /><circle cx="17" cy="17" r="2" /></>}
        </svg>
      </span>
      <div className="min-w-0">
        <p className="text-xs text-text-muted">{label}</p>
        <p className="truncate text-sm font-semibold text-text-primary">{value}</p>
      </div>
    </div>
  );
}

function ExternalLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-brand-primary hover:underline">
      {label}
      <ExternalLinkIcon className="h-4 w-4" />
    </a>
  );
}
