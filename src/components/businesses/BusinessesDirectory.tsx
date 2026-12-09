'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { DemoBusinessLogo } from '@/components/businesses/DemoBusinessLogo';
import { formatUsd, type SharkTankBusiness } from '@/lib/data/shark-tank';

type AmountRaisedBand = 'all' | 'under-100k' | '100k-250k' | '250k-plus' | 'none';
type OutcomeFilter = 'all' | SharkTankBusiness['outcome'];
type ViewMode = 'grid' | 'table';

const businessOutcomes: SharkTankBusiness['outcome'][] = ['Deal', 'Walked away', 'No offer'];

function matchesAmountRaisedBand(business: SharkTankBusiness, band: AmountRaisedBand) {
  const amountRaised = business.finalInvestmentAmountUsd;

  if (band === 'all') return true;
  if (band === 'none') return amountRaised === null;
  if (amountRaised === null) return false;
  if (band === 'under-100k') return amountRaised < 100_000;
  if (band === '100k-250k') return amountRaised >= 100_000 && amountRaised < 250_000;
  return amountRaised >= 250_000;
}

export function BusinessesDirectory({ businesses }: { businesses: SharkTankBusiness[] }) {
  const [country, setCountry] = useState('all');
  const [category, setCategory] = useState('all');
  const [show, setShow] = useState('all');
  const [amountRaisedBand, setAmountRaisedBand] = useState<AmountRaisedBand>('all');
  const [season, setSeason] = useState('all');
  const [investor, setInvestor] = useState('all');
  const [outcome, setOutcome] = useState<OutcomeFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const countries = useMemo(
    () => [...new Set(businesses.map((business) => business.country))].sort(),
    [businesses],
  );
  const categories = useMemo(
    () => [...new Set(businesses.map((business) => business.businessCategory))].sort(),
    [businesses],
  );
  const shows = useMemo(
    () => [...new Set(businesses.map((business) => business.showName))].sort(),
    [businesses],
  );
  const seasons = useMemo(
    () => [...new Set(businesses.map((business) => business.season))].sort((a, b) => a - b),
    [businesses],
  );
  const investors = useMemo(
    () => [...new Set(businesses.flatMap((business) => business.investorSharkNames))].sort(),
    [businesses],
  );
  const filteredBusinesses = businesses.filter((business) => (
    (country === 'all' || business.country === country)
    && (category === 'all' || business.businessCategory === category)
    && (show === 'all' || business.showName === show)
    && matchesAmountRaisedBand(business, amountRaisedBand)
    && (season === 'all' || business.season === Number(season))
    && (
      investor === 'all'
      || (investor === 'none' ? business.investorSharkNames.length === 0 : business.investorSharkNames.includes(investor))
    )
    && (outcome === 'all' || business.outcome === outcome)
  ));

  function resetFilters() {
    setCountry('all');
    setCategory('all');
    setShow('all');
    setAmountRaisedBand('all');
    setSeason('all');
    setInvestor('all');
    setOutcome('all');
  }

  return (
    <>


      <div className="grid items-start gap-5 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="rounded-2xl border border-border bg-surface p-4 lg:sticky lg:top-24" aria-labelledby="filters-heading">
          <h2 id="filters-heading" className="mb-4 text-base font-semibold text-text-primary">Filter businesses</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <label className="grid gap-1.5 text-sm font-medium text-text-primary">
              Country
              <select
                value={country}
                onChange={(event) => setCountry(event.target.value)}
                className="min-h-10 rounded-lg border border-border bg-background px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                <option value="all">All countries</option>
                {countries.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-text-primary">
              Category
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="min-h-10 rounded-lg border border-border bg-background px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                <option value="all">All categories</option>
                {categories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-text-primary">
              Show
              <select
                value={show}
                onChange={(event) => setShow(event.target.value)}
                className="min-h-10 rounded-lg border border-border bg-background px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                <option value="all">All shows</option>
                {shows.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-text-primary">
              Amount raised (USD)
              <select
                value={amountRaisedBand}
                onChange={(event) => setAmountRaisedBand(event.target.value as AmountRaisedBand)}
                className="min-h-10 rounded-lg border border-border bg-background px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                <option value="all">Any amount</option>
                <option value="under-100k">Under $100K</option>
                <option value="100k-250k">$100K–$249K</option>
                <option value="250k-plus">$250K and above</option>
                <option value="none">No amount raised</option>
              </select>
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-text-primary">
              Season
              <select
                value={season}
                onChange={(event) => setSeason(event.target.value)}
                className="min-h-10 rounded-lg border border-border bg-background px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                <option value="all">All seasons</option>
                {seasons.map((item) => <option key={item} value={item}>Season {item}</option>)}
              </select>
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-text-primary">
              Investor
              <select
                value={investor}
                onChange={(event) => setInvestor(event.target.value)}
                className="min-h-10 rounded-lg border border-border bg-background px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                <option value="all">All investors</option>
                <option value="none">No investor</option>
                {investors.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-text-primary sm:col-span-2 lg:col-span-1">
              Outcome
              <select
                value={outcome}
                onChange={(event) => setOutcome(event.target.value as OutcomeFilter)}
                className="min-h-10 rounded-lg border border-border bg-background px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                <option value="all">All outcomes</option>
                {businessOutcomes.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 min-h-10 w-full rounded-lg border border-border px-4 text-sm font-semibold text-text-secondary transition-colors hover:bg-background hover:text-text-primary"
          >
            Reset filters
          </button>
        </aside>

        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-text-secondary" aria-live="polite">
              Showing <span className="font-semibold text-text-primary">{filteredBusinesses.length}</span> of {businesses.length} businesses
            </p>
            <div role="group" aria-label="Business display mode" className="inline-flex rounded-lg border border-border bg-surface p-1">
              {(['grid', 'table'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={viewMode === mode}
                  onClick={() => setViewMode(mode)}
                  className={`min-h-8 rounded-md px-3 text-sm font-medium capitalize transition-colors ${
                    viewMode === mode
                      ? 'bg-brand-primary text-text-inverse'
                      : 'text-text-secondary hover:bg-background hover:text-text-primary'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {filteredBusinesses.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-surface/50 px-6 py-12 text-center">
              <h2 className="mb-2 text-heading-md font-bold text-text-primary">No businesses match these filters</h2>
              <p className="mb-4 text-body-md text-text-secondary">Try changing your country, category, show, amount raised, season, investor, or outcome filters.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-text-inverse transition-colors hover:bg-brand-primary-hover"
              >
                Clear filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {filteredBusinesses.map((business) => (
                <article key={business.slug} className="flex min-w-0 flex-col rounded-xl border border-border bg-surface p-4 shadow-sm">
                  <div className="mb-3">
                    <div className="mb-3 flex items-center gap-3">
                      <DemoBusinessLogo companyName={business.companyName} logo={business.logo} size="sm" />
                      <div className="min-w-0">
                        <h2 className="truncate text-base font-bold text-text-primary">{business.companyName}</h2>
                        <p className="truncate text-xs text-text-muted">{business.industry} · {business.country}</p>
                      </div>
                    </div>
                    <div className="mb-2">
                      <Badge variant="brand" size="sm">{business.businessCategory}</Badge>
                    </div>
                    <p className="line-clamp-2 text-sm leading-5 text-text-secondary">{business.companyDescription}</p>
                  </div>
                  <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-3">
                    <div className="min-w-0">
                      <p className="text-xs text-text-muted">Amount Raised</p>
                      <p className="truncate text-sm font-semibold text-text-primary">
                        {business.finalInvestmentAmountUsd === null ? 'No deal' : formatUsd(business.finalInvestmentAmountUsd)}
                      </p>
                    </div>
                    <Link
                      href={`/businesses/${business.slug}`}
                      className="shrink-0 rounded-lg bg-brand-primary px-3 py-2 text-xs font-semibold text-text-inverse transition-colors hover:bg-brand-primary-hover"
                    >
                      Details
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[64rem] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Filtered business profiles with pitch, investment, outcome, and investor details
                </caption>
                <thead className="bg-surface text-xs uppercase tracking-wide text-text-muted">
                  <tr>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Business</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Show / season</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Country</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Category</th>
                    <th scope="col" className="whitespace-nowrap px-3 py-2.5 font-semibold">Initial ask</th>
                    <th scope="col" className="whitespace-nowrap px-3 py-2.5 font-semibold">Amount raised</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Outcome</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Investor(s)</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredBusinesses.map((business) => (
                    <tr key={business.slug} className="bg-background/40 align-middle hover:bg-surface">
                      <td className="px-3 py-2.5">
                        <p className="whitespace-nowrap font-semibold text-text-primary">{business.companyName}</p>
                        <p className="whitespace-nowrap text-xs text-text-muted">{business.industry}</p>
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5">
                        <p className="text-text-primary">{business.showName}</p>
                        <p className="text-xs text-text-muted">Season {business.season}</p>
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-text-secondary">{business.country}</td>
                      <td className="px-3 py-2.5 text-text-secondary">{business.businessCategory}</td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-text-secondary">{formatUsd(business.initialAskAmountUsd)}</td>
                      <td className="whitespace-nowrap px-3 py-2.5 font-medium text-text-primary">
                        {business.finalInvestmentAmountUsd === null ? '—' : formatUsd(business.finalInvestmentAmountUsd)}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-text-secondary">{business.outcome}</td>
                      <td className="px-3 py-2.5 text-text-secondary">{business.investorSharkNames.join(', ') || '—'}</td>
                      <td className="px-3 py-2.5">
                        <Link
                          href={`/businesses/${business.slug}`}
                          className="font-semibold text-brand-primary hover:underline"
                        >
                          Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
