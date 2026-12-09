import Link from 'next/link';
import { ManagedContentForm } from '@/components/admin/ManagedContentForm';

export default function NewTestimonialPage() {
    return (
        <div className="min-h-screen bg-slate-50 p-8 pt-24 dark:bg-zinc-950">
            <div className="mx-auto max-w-5xl">
                <Link href="/admin/testimonials" className="mb-3 inline-block text-sm font-medium text-blue-600 hover:underline">← Manage testimonials</Link>
                <h1 className="mb-8 text-3xl font-bold text-slate-900 dark:text-white">Add testimonial</h1>
                <ManagedContentForm kind="testimonials" />
            </div>
        </div>
    );
}
