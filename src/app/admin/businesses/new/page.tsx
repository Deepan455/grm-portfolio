import { createBusinessAction } from '@/actions/business';
import { BusinessForm } from '@/components/admin/BusinessForm';

export const dynamic = 'force-dynamic';

export default function NewBusinessPage() {
    return (
        <div className="min-h-screen bg-slate-50 p-8 pt-24 dark:bg-zinc-950">
            <div className="mx-auto max-w-5xl">
                <h1 className="mb-8 text-3xl font-bold text-slate-900 dark:text-white">Add Business</h1>
                <BusinessForm action={createBusinessAction} submitLabel="Create Business" />
            </div>
        </div>
    );
}
