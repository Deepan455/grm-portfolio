'use server';

import {
    createManagedContent,
    createManagedContentId,
    deleteManagedContent,
    isManagedContentKind,
    updateManagedContent,
    type ManagedContentKind,
} from '@/lib/managed-content';
import type { Product } from '@/lib/data/products';
import type { Service } from '@/lib/data/services';
import type { Testimonial } from '@/lib/data/testimonials';
import { parseImageField } from '@/lib/form-images';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export interface ManagedContentFormState {
    error?: string;
}

function text(formData: FormData, name: string) {
    return String(formData.get(name) ?? '').trim();
}

function optionalText(formData: FormData, name: string) {
    return text(formData, name) || undefined;
}

function lines(formData: FormData, name: string) {
    return text(formData, name).split('\n').map((line) => line.trim()).filter(Boolean);
}

function isHttpUrl(value: string) {
    try {
        return ['http:', 'https:'].includes(new URL(value).protocol);
    } catch {
        return false;
    }
}

function validSlug(slug: string) {
    return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

async function parseProduct(formData: FormData, id: string | null): Promise<Product | ManagedContentFormState> {
    const slug = text(formData, 'slug').toLowerCase();
    const required = ['name', 'tagline', 'description', 'longDescription', 'targetAudience', 'problemSolved'];
    if (required.some((field) => !text(formData, field))) {
        return { error: 'Complete all required product fields.' };
    }
    if (!validSlug(slug)) return { error: 'Slug must use lowercase letters, numbers, and hyphens only.' };

    const category = text(formData, 'category');
    const categories: Product['category'][] = ['Course', 'Template', 'Tool', 'Community', 'Bundle', 'Coaching', 'Other'];
    const pricingModel = text(formData, 'pricingModel');
    const pricingModels: Product['pricingModel'][] = ['Free', 'Freemium', 'One-time', 'Subscription', 'Cohort-based'];
    const status = text(formData, 'status');
    const statuses: Product['status'][] = ['Live', 'Beta', 'In Development', 'Sunset', 'Private Alpha'];
    if (!categories.includes(category as Product['category'])
        || !pricingModels.includes(pricingModel as Product['pricingModel'])
        || !statuses.includes(status as Product['status'])) {
        return { error: 'Choose a valid product category, pricing model, and status.' };
    }

    const websiteUrl = optionalText(formData, 'websiteUrl');
    const docsUrl = optionalText(formData, 'docsUrl');
    const githubUrl = optionalText(formData, 'githubUrl');
    if ([websiteUrl, docsUrl, githubUrl].some((url) => url && !isHttpUrl(url))) {
        return { error: 'Product website links must be valid HTTP or HTTPS URLs.' };
    }

    const logo = await parseImageField(formData, 'logo');
    const screenshot = await parseImageField(formData, 'screenshot');
    const gallery = await parseImageField(formData, 'gallery', true);
    if ('error' in logo) return logo;
    if ('error' in screenshot) return screenshot;
    if ('error' in gallery) return gallery;

    const customers = optionalText(formData, 'customers');
    const revenue = optionalText(formData, 'revenue');
    const rating = optionalText(formData, 'rating');
    const metrics = customers || revenue || rating ? { customers, revenue, rating } : undefined;

    return {
        id: id ?? createManagedContentId('products'),
        slug,
        name: text(formData, 'name'),
        tagline: text(formData, 'tagline'),
        description: text(formData, 'description'),
        longDescription: text(formData, 'longDescription'),
        logo: logo.values[0] ?? '',
        screenshot: screenshot.values[0] ?? '',
        gallery: gallery.values,
        category: category as Product['category'],
        targetAudience: text(formData, 'targetAudience'),
        problemSolved: text(formData, 'problemSolved'),
        keyCapabilities: lines(formData, 'keyCapabilities'),
        techStack: lines(formData, 'techStack'),
        pricingModel: pricingModel as Product['pricingModel'],
        pricingDetails: optionalText(formData, 'pricingDetails'),
        status: status as Product['status'],
        launchDate: optionalText(formData, 'launchDate'),
        websiteUrl,
        docsUrl,
        githubUrl,
        featured: formData.get('featured') === 'on',
        metrics,
    };
}

function parseService(formData: FormData, id: string | null): Service | ManagedContentFormState {
    const slug = text(formData, 'slug').toLowerCase();
    const required = ['name', 'tagline', 'description', 'longDescription', 'businessProblem', 'typicalTimeline', 'ctaText', 'ctaHref'];
    if (required.some((field) => !text(formData, field))) {
        return { error: 'Complete all required service fields.' };
    }
    if (!validSlug(slug)) return { error: 'Slug must use lowercase letters, numbers, and hyphens only.' };

    const category = text(formData, 'category');
    const categories: Service['category'][] = ['Business Strategy', 'Marketing Consulting', 'Product Strategy', 'Growth Advisory', 'Partnerships'];
    if (!categories.includes(category as Service['category'])) {
        return { error: 'Choose a valid service category.' };
    }

    const ctaHref = text(formData, 'ctaHref');
    if (!(ctaHref.startsWith('/') && !ctaHref.startsWith('//')) && !isHttpUrl(ctaHref)) {
        return { error: 'CTA link must be a site path or a valid HTTP or HTTPS URL.' };
    }

    const process = lines(formData, 'process').map((line, index) => {
        const [name, ...description] = line.split('|').map((part) => part.trim());
        return name && description.length
            ? { step: index + 1, name, description: description.join('|').trim() }
            : null;
    });
    if (process.some((step) => !step || !step.description)) {
        return { error: 'Enter each process step as "Name | Description", one per line.' };
    }

    return {
        id: id ?? createManagedContentId('services'),
        slug,
        name: text(formData, 'name'),
        tagline: text(formData, 'tagline'),
        description: text(formData, 'description'),
        longDescription: text(formData, 'longDescription'),
        icon: text(formData, 'icon'),
        category: category as Service['category'],
        businessProblem: text(formData, 'businessProblem'),
        whatIDeliver: lines(formData, 'whatIDeliver'),
        idealFor: lines(formData, 'idealFor'),
        engagementModels: lines(formData, 'engagementModels'),
        typicalTimeline: text(formData, 'typicalTimeline'),
        typicalBudget: optionalText(formData, 'typicalBudget'),
        deliverables: lines(formData, 'deliverables'),
        process: process.filter((step): step is NonNullable<typeof step> => step !== null),
        featured: formData.get('featured') === 'on',
        ctaText: text(formData, 'ctaText'),
        ctaHref,
    };
}

async function parseTestimonial(formData: FormData, id: string | null): Promise<Testimonial | ManagedContentFormState> {
    const required = ['quote', 'authorName', 'authorRole', 'authorCompany', 'date'];
    if (required.some((field) => !text(formData, field))) {
        return { error: 'Complete the quote, author details, and date.' };
    }

    const type = text(formData, 'type');
    const types: Testimonial['type'][] = ['client', 'student', 'partner', 'collaborator'];
    if (!types.includes(type as Testimonial['type'])) {
        return { error: 'Choose a valid testimonial type.' };
    }

    const linkedin = optionalText(formData, 'linkedin');
    if (linkedin && !isHttpUrl(linkedin)) {
        return { error: 'LinkedIn links must be valid HTTP or HTTPS URLs.' };
    }

    const avatar = await parseImageField(formData, 'avatar');
    if ('error' in avatar) return avatar;

    const projectName = optionalText(formData, 'projectName');
    const projectSlug = optionalText(formData, 'projectSlug');
    if (Boolean(projectName) !== Boolean(projectSlug)) {
        return { error: 'Provide both project name and project slug, or leave both empty.' };
    }

    return {
        id: id ?? createManagedContentId('testimonials'),
        quote: text(formData, 'quote'),
        author: {
            name: text(formData, 'authorName'),
            role: text(formData, 'authorRole'),
            company: text(formData, 'authorCompany'),
            avatar: avatar.values[0],
            linkedin,
        },
        project: projectName && projectSlug ? { name: projectName, slug: projectSlug } : undefined,
        type: type as Testimonial['type'],
        featured: formData.get('featured') === 'on',
        date: text(formData, 'date'),
    };
}

function hasError(value: Product | Service | Testimonial | ManagedContentFormState): value is ManagedContentFormState {
    return 'error' in value;
}

function revalidateContentPages(kind: ManagedContentKind, oldSlug?: string, newSlug?: string) {
    revalidatePath('/');
    revalidatePath('/admin');
    revalidatePath(`/admin/${kind}`);
    if (kind === 'products') {
        revalidatePath('/products');
        if (oldSlug) revalidatePath(`/products/${oldSlug}`);
        if (newSlug) revalidatePath(`/products/${newSlug}`);
    } else if (kind === 'services') {
        revalidatePath('/services');
    }
}

export async function saveManagedContentAction(
    kind: ManagedContentKind,
    originalId: string | null,
    _previousState: ManagedContentFormState | undefined,
    formData: FormData,
): Promise<ManagedContentFormState> {
    if (!isManagedContentKind(kind)) return { error: 'Choose a valid content type.' };

    if (kind === 'products') {
        const record = await parseProduct(formData, originalId);
        if (hasError(record)) return record;
        const saved = originalId
            ? updateManagedContent('products', originalId, record)
            : createManagedContent('products', record);
        if (!saved) return { error: 'A product with this slug already exists, or the record was removed.' };
        revalidateContentPages(kind, undefined, record.slug);
    } else if (kind === 'services') {
        const record = parseService(formData, originalId);
        if (hasError(record)) return record;
        const saved = originalId
            ? updateManagedContent('services', originalId, record)
            : createManagedContent('services', record);
        if (!saved) return { error: 'A service with this slug already exists, or the record was removed.' };
        revalidateContentPages(kind);
    } else {
        const record = await parseTestimonial(formData, originalId);
        if (hasError(record)) return record;
        const saved = originalId
            ? updateManagedContent('testimonials', originalId, record)
            : createManagedContent('testimonials', record);
        if (!saved) return { error: 'The testimonial could not be saved because its record already exists or was removed.' };
        revalidateContentPages(kind);
    }

    redirect(`/admin/${kind}`);
}

export async function deleteManagedContentAction(kind: ManagedContentKind, id: string) {
    if (!isManagedContentKind(kind)) throw new Error('Invalid content type.');
    if (!deleteManagedContent(kind, id)) throw new Error('The content record could not be deleted because it no longer exists.');
    revalidateContentPages(kind);
}
