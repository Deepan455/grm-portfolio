'use server';

import {
    createBusiness,
    deleteBusiness,
    getBusinessBySlug,
    setBusinessesPageDescription,
    updateBusiness,
} from '@/lib/businesses';
import type { SharkTankBusiness } from '@/lib/data/shark-tank';
import { parseImageField } from '@/lib/form-images';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export interface BusinessFormState {
    error?: string;
    success?: string;
}

async function parseBusiness(formData: FormData): Promise<SharkTankBusiness | BusinessFormState> {
    const text = (name: string) => String(formData.get(name) ?? '').trim();
    const nullableText = (name: string) => text(name) || null;
    const isHttpUrl = (value: string) => {
        try {
            return ['http:', 'https:'].includes(new URL(value).protocol);
        } catch {
            return false;
        }
    };
    const requiredNumbers = [
        ['foundedYear', 'Founded year'],
        ['season', 'Season'],
        ['episodeNumber', 'Episode number'],
        ['initialAskAmountUsd', 'Initial ask amount'],
        ['initialEquityOfferedPercent', 'Initial equity offered'],
        ['initialValuationUsd', 'Initial valuation'],
    ] as const;
    const nullableNumbers = [
        ['finalInvestmentAmountUsd', 'Final investment amount'],
        ['finalEquityPercent', 'Final equity'],
        ['finalCompanyValuationUsd', 'Final company valuation'],
        ['annualRevenueUsd', 'Annual revenue'],
        ['monthlySalesUsd', 'Monthly sales'],
        ['grossMarginPercent', 'Gross margin'],
    ] as const;
    const integerFields = new Set(['foundedYear', 'season', 'episodeNumber']);

    const numbers: Record<string, number | null> = {};
    for (const [name, label] of requiredNumbers) {
        const value = Number(text(name));
        if (!text(name) || !Number.isFinite(value) || value < 0) {
            return { error: `${label} must be a non-negative number.` };
        }
        if (integerFields.has(name) && !Number.isInteger(value)) {
            return { error: `${label} must be a whole number.` };
        }
        numbers[name] = value;
    }

    for (const [name, label] of nullableNumbers) {
        const rawValue = text(name);
        const value = rawValue ? Number(rawValue) : null;
        if (value !== null && (!Number.isFinite(value) || value < 0)) {
            return { error: `${label} must be a non-negative number.` };
        }
        numbers[name] = value;
    }

    if (numbers.initialEquityOfferedPercent! > 100
        || (numbers.finalEquityPercent !== null && numbers.finalEquityPercent > 100)
        || (numbers.grossMarginPercent !== null && numbers.grossMarginPercent > 100)) {
        return { error: 'Equity and gross margin percentages must be between 0 and 100.' };
    }

    const slug = text('slug').toLowerCase();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        return { error: 'Slug must use lowercase letters, numbers, and hyphens only.' };
    }

    const requiredFields = [
        ['companyName', 'Company name'],
        ['industry', 'Industry'],
        ['businessCategory', 'Business category'],
        ['companyDescription', 'Company description'],
        ['headquartersLocation', 'Headquarters'],
        ['showName', 'Show'],
        ['founder1', 'Founder 1'],
        ['country', 'Country'],
        ['airDate', 'Air date'],
        ['researchDate', 'Research date'],
        ['sourceUrl', 'Source URL'],
    ] as const;
    for (const [name, label] of requiredFields) {
        if (!text(name)) return { error: `${label} is required.` };
    }

    const outcome = text('outcome');
    if (!['Deal', 'Walked away', 'No offer'].includes(outcome)) {
        return { error: 'Choose a valid outcome.' };
    }

    const videoId = text('videoId');
    const videoTitle = text('videoTitle');
    const videoChannel = text('videoChannel');
    const videoUrl = text('videoUrl');
    const hasVideoInfo = Boolean(videoId || videoTitle || videoChannel || videoUrl);
    if (hasVideoInfo && (!/^[A-Za-z0-9_-]{11}$/.test(videoId) || !videoTitle || !videoChannel || !isHttpUrl(videoUrl))) {
        return { error: 'Provide a valid YouTube ID, title, channel, and URL, or clear all video fields.' };
    }

    const relatedLinks = text('relatedLinks')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
            const separator = line.indexOf('|');
            return separator < 0
                ? null
                : { label: line.slice(0, separator).trim(), href: line.slice(separator + 1).trim() };
        });
    if (relatedLinks.some((link) => !link || !link.label || !link.href)) {
        return { error: 'Related links must use one "Label | URL" entry per line.' };
    }
    if (!isHttpUrl(text('sourceUrl'))
        || (text('website') && !isHttpUrl(text('website')))
        || (text('companyLinkedIn') && !isHttpUrl(text('companyLinkedIn')))
        || relatedLinks.some((link) => link !== null && !isHttpUrl(link.href))) {
        return { error: 'Website, source, LinkedIn, video, and related links must use valid HTTP or HTTPS URLs.' };
    }

    if (text('contactEmail') && !/^\S+@\S+\.\S+$/.test(text('contactEmail'))) {
        return { error: 'Enter a valid contact email address.' };
    }

    const logo = await parseImageField(formData, 'logo');
    if ('error' in logo) return logo;

    const video = videoId ? { id: videoId, title: videoTitle, channel: videoChannel, url: videoUrl } : null;

    return {
        slug,
        companyName: text('companyName'),
        logo: logo.values[0] ?? null,
        website: text('website'),
        industry: text('industry'),
        businessCategory: text('businessCategory'),
        companyDescription: text('companyDescription'),
        headquartersLocation: text('headquartersLocation'),
        foundedYear: numbers.foundedYear!,
        showName: text('showName'),
        season: numbers.season!,
        episodeNumber: numbers.episodeNumber!,
        airDate: text('airDate'),
        founder1: text('founder1'),
        founder2: nullableText('founder2'),
        founder3: nullableText('founder3'),
        founder4: nullableText('founder4'),
        initialAskAmountUsd: numbers.initialAskAmountUsd!,
        initialEquityOfferedPercent: numbers.initialEquityOfferedPercent!,
        initialValuationUsd: numbers.initialValuationUsd!,
        outcome: outcome as SharkTankBusiness['outcome'],
        finalInvestmentAmountUsd: numbers.finalInvestmentAmountUsd,
        finalEquityPercent: numbers.finalEquityPercent,
        finalCompanyValuationUsd: numbers.finalCompanyValuationUsd,
        investorSharkNames: text('investorSharkNames').split('\n').map((name) => name.trim()).filter(Boolean),
        annualRevenueUsd: numbers.annualRevenueUsd,
        monthlySalesUsd: numbers.monthlySalesUsd,
        grossMarginPercent: numbers.grossMarginPercent,
        companyLinkedIn: nullableText('companyLinkedIn'),
        contactEmail: nullableText('contactEmail'),
        contactNumber: nullableText('contactNumber'),
        sourceUrl: text('sourceUrl'),
        researchDate: text('researchDate'),
        country: text('country'),
        review: text('review'),
        verdict: text('verdict'),
        youtubeVideo: video,
        demo: formData.get('demo') === 'on',
        relatedLinks: relatedLinks.filter((link): link is NonNullable<typeof link> => link !== null),
    };
}

function isFormError(value: SharkTankBusiness | BusinessFormState): value is BusinessFormState {
    return 'error' in value;
}

export async function updateBusinessesPageDescriptionAction(
    _previousState: BusinessFormState | undefined,
    formData: FormData,
): Promise<BusinessFormState> {
    const description = String(formData.get('description') ?? '').trim();
    if (!description) return { error: 'Description is required.' };
    if (description.length > 500) return { error: 'Description must be 500 characters or fewer.' };

    setBusinessesPageDescription(description);
    revalidatePath('/businesses');
    revalidatePath('/admin/businesses');
    return { success: 'Description saved.' };
}

export async function createBusinessAction(
    _previousState: BusinessFormState | undefined,
    formData: FormData,
): Promise<BusinessFormState> {
    const business = await parseBusiness(formData);
    if (isFormError(business)) return business;
    if (!createBusiness(business)) return { error: 'A business with this slug already exists.' };

    revalidatePath('/businesses');
    revalidatePath('/admin');
    revalidatePath('/admin/businesses');
    redirect('/admin/businesses');
}

export async function updateBusinessAction(
    originalSlug: string,
    _previousState: BusinessFormState | undefined,
    formData: FormData,
): Promise<BusinessFormState> {
    const business = await parseBusiness(formData);
    if (isFormError(business)) return business;
    if (!getBusinessBySlug(originalSlug)) return { error: 'This business no longer exists.' };
    if (!updateBusiness(originalSlug, business)) return { error: 'That slug is already in use.' };

    revalidatePath('/businesses');
    revalidatePath(`/businesses/${originalSlug}`);
    revalidatePath(`/businesses/${business.slug}`);
    revalidatePath('/admin');
    revalidatePath('/admin/businesses');
    redirect('/admin/businesses');
}

export async function deleteBusinessAction(slug: string) {
    deleteBusiness(slug);
    revalidatePath('/businesses');
    revalidatePath(`/businesses/${slug}`);
    revalidatePath('/admin');
    revalidatePath('/admin/businesses');
}
