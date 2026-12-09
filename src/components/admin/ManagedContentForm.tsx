'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';
import { saveManagedContentAction, type ManagedContentFormState } from '@/actions/managed-content';
import type { ManagedContentKind } from '@/lib/managed-content';
import type { Product } from '@/lib/data/products';
import type { Service } from '@/lib/data/services';
import type { Testimonial } from '@/lib/data/testimonials';
import { ImageUploadField } from '@/components/admin/ImageUploadField';

type Props =
    | { kind: 'products'; initialData?: Product }
    | { kind: 'services'; initialData?: Service }
    | { kind: 'testimonials'; initialData?: Testimonial };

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
    placeholder,
}: {
    name: string;
    label: string;
    value?: string | number;
    type?: string;
    required?: boolean;
    placeholder?: string;
}) {
    return (
        <label className="grid gap-1 text-sm font-medium text-slate-700 dark:text-zinc-300">
            {label}
            <input
                name={name}
                type={type}
                required={required}
                placeholder={placeholder}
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
    required = false,
    help,
}: {
    name: string;
    label: string;
    value?: string;
    rows?: number;
    required?: boolean;
    help?: string;
}) {
    return (
        <label className="grid gap-1 text-sm font-medium text-slate-700 dark:text-zinc-300">
            {label}
            <textarea
                name={name}
                rows={rows}
                required={required}
                defaultValue={value ?? ''}
                className="min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
            />
            {help && <span className="text-xs font-normal text-slate-500 dark:text-zinc-400">{help}</span>}
        </label>
    );
}

function SelectField({
    name,
    label,
    value,
    options,
    required = true,
}: {
    name: string;
    label: string;
    value?: string;
    options: readonly string[];
    required?: boolean;
}) {
    return (
        <label className="grid gap-1 text-sm font-medium text-slate-700 dark:text-zinc-300">
            {label}
            <select
                name={name}
                required={required}
                defaultValue={value ?? options[0]}
                className="rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
            >
                {options.map((option) => <option key={option}>{option}</option>)}
            </select>
        </label>
    );
}

function CheckField({ name, label, checked = false }: { name: string; label: string; checked?: boolean }) {
    return (
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-zinc-300">
            <input type="checkbox" name={name} defaultChecked={checked} className="h-4 w-4 rounded border-slate-300" />
            {label}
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

function ProductFields({ product }: { product?: Product }) {
    return (
        <>
            <FieldGroup title="Product details">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <TextField name="name" label="Name" value={product?.name} required />
                    <TextField name="slug" label="URL slug" value={product?.slug} required />
                    <TextField name="tagline" label="Tagline" value={product?.tagline} required />
                    <SelectField name="category" label="Category" value={product?.category} options={['Course', 'Template', 'Tool', 'Community', 'Bundle', 'Coaching', 'Other']} />
                    <SelectField name="status" label="Status" value={product?.status} options={['Live', 'Beta', 'In Development', 'Sunset', 'Private Alpha']} />
                    <TextField name="launchDate" label="Launch date" type="month" value={product?.launchDate} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <ImageUploadField name="logo" label="Product logo" value={product?.logo} />
                    <ImageUploadField name="screenshot" label="Product screenshot" value={product?.screenshot} />
                </div>
                <TextAreaField name="description" label="Short description" value={product?.description} required />
                <TextAreaField name="longDescription" label="Full description" value={product?.longDescription} rows={8} required />
                <div className="grid gap-4 sm:grid-cols-2">
                    <TextAreaField name="targetAudience" label="Target audience" value={product?.targetAudience} required />
                    <TextAreaField name="problemSolved" label="Problem solved" value={product?.problemSolved} required />
                </div>
            </FieldGroup>

            <FieldGroup title="Capabilities and media">
                <div className="grid gap-4 sm:grid-cols-2">
                    <TextAreaField name="keyCapabilities" label="Key capabilities (one per line)" value={product?.keyCapabilities.join('\n')} rows={6} />
                    <TextAreaField name="techStack" label="Technology / tools (one per line)" value={product?.techStack.join('\n')} rows={6} />
                    <ImageUploadField name="gallery" label="Gallery images" value={product?.gallery} multiple />
                </div>
            </FieldGroup>

            <FieldGroup title="Pricing and links">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <SelectField name="pricingModel" label="Pricing model" value={product?.pricingModel} options={['Free', 'Freemium', 'One-time', 'Subscription', 'Cohort-based']} />
                    <TextField name="pricingDetails" label="Pricing details" value={product?.pricingDetails} />
                    <TextField name="websiteUrl" label="Website URL" type="url" value={product?.websiteUrl} />
                    <TextField name="docsUrl" label="Documentation URL" type="url" value={product?.docsUrl} />
                    <TextField name="githubUrl" label="GitHub URL" type="url" value={product?.githubUrl} />
                    <TextField name="customers" label="Customer metric" value={product?.metrics?.customers} />
                    <TextField name="revenue" label="Revenue metric" value={product?.metrics?.revenue} />
                    <TextField name="rating" label="Rating metric" value={product?.metrics?.rating} />
                </div>
                <CheckField name="featured" label="Feature on the homepage" checked={product?.featured} />
            </FieldGroup>
        </>
    );
}

function ServiceFields({ service }: { service?: Service }) {
    const process = service?.process.map((step) => `${step.name} | ${step.description}`).join('\n');

    return (
        <>
            <FieldGroup title="Service details">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <TextField name="name" label="Name" value={service?.name} required />
                    <TextField name="slug" label="URL slug" value={service?.slug} required />
                    <TextField name="tagline" label="Tagline" value={service?.tagline} required />
                    <TextField name="icon" label="Icon name" value={service?.icon} />
                    <SelectField name="category" label="Category" value={service?.category} options={['Business Strategy', 'Marketing Consulting', 'Product Strategy', 'Growth Advisory', 'Partnerships']} />
                    <TextField name="typicalTimeline" label="Typical timeline" value={service?.typicalTimeline} required />
                    <TextField name="typicalBudget" label="Typical budget" value={service?.typicalBudget} />
                </div>
                <TextAreaField name="description" label="Short description" value={service?.description} required />
                <TextAreaField name="longDescription" label="Full description" value={service?.longDescription} rows={8} required />
                <TextAreaField name="businessProblem" label="Business problem" value={service?.businessProblem} rows={4} required />
            </FieldGroup>

            <FieldGroup title="Deliverables and process">
                <div className="grid gap-4 sm:grid-cols-2">
                    <TextAreaField name="whatIDeliver" label="What I deliver (one per line)" value={service?.whatIDeliver.join('\n')} rows={6} />
                    <TextAreaField name="idealFor" label="Ideal for (one per line)" value={service?.idealFor.join('\n')} rows={6} />
                    <TextAreaField name="engagementModels" label="Engagement models (one per line)" value={service?.engagementModels.join('\n')} rows={5} />
                    <TextAreaField name="deliverables" label="Deliverables (one per line)" value={service?.deliverables.join('\n')} rows={5} />
                </div>
                <TextAreaField name="process" label="Process steps (Name | Description, one per line)" value={process} rows={6} />
            </FieldGroup>

            <FieldGroup title="Call to action">
                <div className="grid gap-4 sm:grid-cols-2">
                    <TextField name="ctaText" label="Button text" value={service?.ctaText} required />
                    <TextField name="ctaHref" label="Button link (site path or URL)" value={service?.ctaHref} required />
                </div>
                <CheckField name="featured" label="Feature on the homepage" checked={service?.featured} />
            </FieldGroup>
        </>
    );
}

function TestimonialFields({ testimonial }: { testimonial?: Testimonial }) {
    return (
        <>
            <FieldGroup title="Testimonial">
                <p className="text-sm text-amber-700 dark:text-amber-300">
                    Publish only genuine feedback from people who gave permission to share it.
                </p>
                <TextAreaField name="quote" label="Quote" value={testimonial?.quote} rows={8} required />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <TextField name="authorName" label="Author name" value={testimonial?.author.name} required />
                    <TextField name="authorRole" label="Author role" value={testimonial?.author.role} required />
                    <TextField name="authorCompany" label="Company" value={testimonial?.author.company} required />
                    <TextField name="linkedin" label="LinkedIn URL" type="url" value={testimonial?.author.linkedin} />
                    <SelectField name="type" label="Relationship" value={testimonial?.type} options={['client', 'student', 'partner', 'collaborator']} />
                    <TextField name="date" label="Date" type="date" value={testimonial?.date} required />
                </div>
                <ImageUploadField name="avatar" label="Author avatar" value={testimonial?.author.avatar} />
            </FieldGroup>

            <FieldGroup title="Project reference">
                <div className="grid gap-4 sm:grid-cols-2">
                    <TextField name="projectName" label="Project name" value={testimonial?.project?.name} />
                    <TextField name="projectSlug" label="Project slug" value={testimonial?.project?.slug} />
                </div>
                <CheckField name="featured" label="Feature on the homepage" checked={testimonial?.featured} />
            </FieldGroup>
        </>
    );
}

export function ManagedContentForm(props: Props) {
    const action = saveManagedContentAction.bind(null, props.kind, props.initialData?.id ?? null);
    const [state, formAction] = useActionState<ManagedContentFormState | undefined, FormData>(action, undefined);
    const labels: Record<ManagedContentKind, string> = {
        products: 'Product',
        services: 'Service',
        testimonials: 'Testimonial',
    };

    return (
        <form action={formAction} className="space-y-5">
            {props.kind === 'products' && <ProductFields product={props.initialData} />}
            {props.kind === 'services' && <ServiceFields service={props.initialData} />}
            {props.kind === 'testimonials' && <TestimonialFields testimonial={props.initialData} />}

            {state?.error && (
                <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-400">
                    {state.error}
                </p>
            )}

            <div className="flex justify-end gap-3">
                <Link href={`/admin/${props.kind}`} className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
                    Cancel
                </Link>
                <SubmitButton label={`Save ${labels[props.kind]}`} />
            </div>
        </form>
    );
}
