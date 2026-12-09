import { updateBusinessAction } from '@/actions/business';
import { BusinessForm } from '@/components/admin/BusinessForm';
import { getBusinessBySlug } from '@/lib/businesses';
import { notFound } from 'next/navigation';

interface Props {
    params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';

export default async function EditBusinessPage({ params }: Props) {
    const { slug } = await params;
    const business = getBusinessBySlug(slug);

    if (!business) notFound();

    const action = updateBusinessAction.bind(null, slug);

    return (
        <div className="min-h-screen bg-slate-50 p-8 pt-24 dark:bg-zinc-950">
            <div className="mx-auto max-w-5xl">
                <h1 className="mb-8 text-3xl font-bold text-slate-900 dark:text-white">Edit {business.companyName}</h1>
                <BusinessForm action={action} initialData={business} submitLabel="Save Business" />
            </div>
        </div>
    );
}
