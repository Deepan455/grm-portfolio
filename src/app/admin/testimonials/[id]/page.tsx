import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ManagedContentForm } from '@/components/admin/ManagedContentForm';
import { getManagedContentById } from '@/lib/managed-content';

export const dynamic = 'force-dynamic';

export default async function EditTestimonialPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const testimonial = getManagedContentById('testimonials', id);
    if (!testimonial) notFound();

    return (
        <div className="min-h-screen bg-slate-50 p-8 pt-24 dark:bg-zinc-950">
            <div className="mx-auto max-w-5xl">
                <Link href="/admin/testimonials" className="mb-3 inline-block text-sm font-medium text-blue-600 hover:underline">← Manage testimonials</Link>
                <h1 className="mb-8 text-3xl font-bold text-slate-900 dark:text-white">Edit testimonial</h1>
                <ManagedContentForm kind="testimonials" initialData={testimonial} />
            </div>
        </div>
    );
}
