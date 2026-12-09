'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';
import type { SharkTankBusiness } from '@/lib/data/shark-tank';
import type { BusinessFormState } from '@/actions/business';
import { ImageUploadField } from '@/components/admin/ImageUploadField';

type BusinessFormAction = (
    previousState: BusinessFormState | undefined,
    formData: FormData
) => Promise<BusinessFormState>;

function SubmitButton({ label }: { label: string }) {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
            {pending ? 'Saving...' : label}
        </button>
    );
}

function TextField({
    name,
    label,
    value,
    type = 'text',
    required = false,
    step,
}: {
    name: string;
    label: string;
    value?: string | number | null;
    type?: string;
    required?: boolean;
    step?: string;
}) {
    return (
        <label className="grid gap-1 text-sm font-medium text-slate-700 dark:text-zinc-300">
            {label}
            <input
                name={name}
                type={type}
                required={required}
                step={step}
                defaultValue={value ?? ''}
                className="min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
            />
        </label>
    );
}

function TextAreaField({
    name,
    label,
    value,
    rows = 3,
}: {
    name: string;
    label: string;
    value?: string | null;
    rows?: number;
}) {
    return (
        <label className="grid gap-1 text-sm font-medium text-slate-700 dark:text-zinc-300">
            {label}
            <textarea
                name={name}
                rows={rows}
                defaultValue={value ?? ''}
                className="min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
            />
        </label>
    );
}

function FieldGroup({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h2>
            {children}
        </section>
    );
}

export function BusinessForm({
    action,
    initialData,
    submitLabel,
}: {
    action: BusinessFormAction;
    initialData?: SharkTankBusiness;
    submitLabel: string;
}) {
    const [state, formAction] = useActionState(action, undefined);
    const business = initialData;
    const video = business?.youtubeVideo;

    return (
        <form action={formAction} className="space-y-5">
            <FieldGroup title="Company profile">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <TextField name="companyName" label="Company name" value={business?.companyName} required />
                    <TextField name="slug" label="URL slug" value={business?.slug} required />
                    <TextField name="website" label="Website URL" value={business?.website} />
                    <TextField name="industry" label="Industry" value={business?.industry} required />
                    <TextField name="businessCategory" label="Business category" value={business?.businessCategory} required />
                    <TextField name="country" label="Country" value={business?.country} required />
                    <TextField name="headquartersLocation" label="Headquarters / location" value={business?.headquartersLocation} required />
                    <TextField name="foundedYear" label="Founded year" type="number" step="1" value={business?.foundedYear} required />
                    <TextField name="founder1" label="Founder 1" value={business?.founder1} required />
                    <TextField name="founder2" label="Founder 2" value={business?.founder2} />
                    <TextField name="founder3" label="Founder 3" value={business?.founder3} />
                    <TextField name="founder4" label="Founder 4" value={business?.founder4} />
                </div>
                <ImageUploadField name="logo" label="Business logo" value={business?.logo} />
                <TextAreaField name="companyDescription" label="Company description" value={business?.companyDescription} />
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-zinc-300">
                    <input type="checkbox" name="demo" defaultChecked={business?.demo ?? true} className="h-4 w-4 rounded border-slate-300" />
                    Mark as fictional demo data
                </label>
            </FieldGroup>

            <FieldGroup title="Show pitch and deal">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <TextField name="showName" label="Show" value={business?.showName} required />
                    <TextField name="season" label="Season" type="number" step="1" value={business?.season} required />
                    <TextField name="episodeNumber" label="Episode number" type="number" step="1" value={business?.episodeNumber} required />
                    <TextField name="airDate" label="Air date" type="date" value={business?.airDate} required />
                    <TextField name="initialAskAmountUsd" label="Initial ask amount (USD)" type="number" step="0.01" value={business?.initialAskAmountUsd} required />
                    <TextField name="initialEquityOfferedPercent" label="Initial equity offered (%)" type="number" step="0.01" value={business?.initialEquityOfferedPercent} required />
                    <TextField name="initialValuationUsd" label="Initial valuation (USD)" type="number" step="0.01" value={business?.initialValuationUsd} required />
                    <label className="grid gap-1 text-sm font-medium text-slate-700 dark:text-zinc-300">
                        Outcome
                        <select name="outcome" defaultValue={business?.outcome ?? 'Deal'} className="rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white">
                            <option>Deal</option>
                            <option>Walked away</option>
                            <option>No offer</option>
                        </select>
                    </label>
                    <TextField name="finalInvestmentAmountUsd" label="Final investment amount (USD)" type="number" step="0.01" value={business?.finalInvestmentAmountUsd} />
                    <TextField name="finalEquityPercent" label="Final equity (%)" type="number" step="0.01" value={business?.finalEquityPercent} />
                    <TextField name="finalCompanyValuationUsd" label="Final company valuation (USD)" type="number" step="0.01" value={business?.finalCompanyValuationUsd} />
                </div>
                <TextAreaField name="investorSharkNames" label="Investor names (one per line)" rows={2} value={business?.investorSharkNames.join('\n')} />
            </FieldGroup>

            <FieldGroup title="Business metrics and review">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <TextField name="annualRevenueUsd" label="Annual revenue (USD)" type="number" step="0.01" value={business?.annualRevenueUsd} />
                    <TextField name="monthlySalesUsd" label="Monthly sales (USD)" type="number" step="0.01" value={business?.monthlySalesUsd} />
                    <TextField name="grossMarginPercent" label="Gross margin (%)" type="number" step="0.01" value={business?.grossMarginPercent} />
                </div>
                <TextAreaField name="review" label="Review" value={business?.review} rows={4} />
                <TextAreaField name="verdict" label="Verdict" value={business?.verdict} rows={2} />
            </FieldGroup>

            <FieldGroup title="Contact, video and links">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <TextField name="companyLinkedIn" label="Company LinkedIn URL" value={business?.companyLinkedIn} />
                    <TextField name="contactEmail" label="Contact email" type="email" value={business?.contactEmail} />
                    <TextField name="contactNumber" label="Contact number" value={business?.contactNumber} />
                    <TextField name="sourceUrl" label="Source URL" value={business?.sourceUrl} required />
                    <TextField name="researchDate" label="Research date" type="date" value={business?.researchDate} required />
                    <TextField name="videoId" label="YouTube video ID" value={video?.id} />
                    <TextField name="videoTitle" label="YouTube video title" value={video?.title} />
                    <TextField name="videoChannel" label="YouTube channel" value={video?.channel} />
                    <TextField name="videoUrl" label="YouTube URL" value={video?.url} />
                </div>
                <TextAreaField
                    name="relatedLinks"
                    label="Related links (one per line, Label | URL)"
                    value={business?.relatedLinks.map((link) => `${link.label} | ${link.href}`).join('\n')}
                    rows={3}
                />
            </FieldGroup>

            {state?.error && (
                <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-400">
                    {state.error}
                </p>
            )}

            <div className="flex justify-end gap-3">
                <Link href="/admin/businesses" className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
                    Cancel
                </Link>
                <SubmitButton label={submitLabel} />
            </div>
        </form>
    );
}
