import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ManagedContentForm } from '@/components/admin/ManagedContentForm';
import { getManagedContentById } from '@/lib/managed-content';

export const dynamic = 'force-dynamic';

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = getManagedContentById('products', id);
    if (!product) notFound();

    return (
        <div className="min-h-screen bg-slate-50 p-8 pt-24 dark:bg-zinc-950">
            <div className="mx-auto max-w-5xl">
                <Link href="/admin/products" className="mb-3 inline-block text-sm font-medium text-blue-600 hover:underline">← Manage products</Link>
                <h1 className="mb-8 text-3xl font-bold text-slate-900 dark:text-white">Edit product</h1>
                <ManagedContentForm kind="products" initialData={product} />
            </div>
        </div>
    );
}
