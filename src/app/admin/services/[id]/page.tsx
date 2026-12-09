import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ManagedContentForm } from '@/components/admin/ManagedContentForm';
import { getManagedContentById } from '@/lib/managed-content';

export const dynamic = 'force-dynamic';

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const service = getManagedContentById('services', id);
    if (!service) notFound();

    return (
        <div className="min-h-screen bg-slate-50 p-8 pt-24 dark:bg-zinc-950">
            <div className="mx-auto max-w-5xl">
                <Link href="/admin/services" className="mb-3 inline-block text-sm font-medium text-blue-600 hover:underline">← Manage services</Link>
                <h1 className="mb-8 text-3xl font-bold text-slate-900 dark:text-white">Edit service</h1>
                <ManagedContentForm kind="services" initialData={service} />
            </div>
        </div>
    );
}
