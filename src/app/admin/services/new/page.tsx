import Link from 'next/link';
import { ManagedContentForm } from '@/components/admin/ManagedContentForm';

export default function NewServicePage() {
    return (
        <div className="min-h-screen bg-slate-50 p-8 pt-24 dark:bg-zinc-950">
            <div className="mx-auto max-w-5xl">
                <Link href="/admin/services" className="mb-3 inline-block text-sm font-medium text-blue-600 hover:underline">← Manage services</Link>
                <h1 className="mb-8 text-3xl font-bold text-slate-900 dark:text-white">Add service</h1>
                <ManagedContentForm kind="services" />
            </div>
        </div>
    );
}
