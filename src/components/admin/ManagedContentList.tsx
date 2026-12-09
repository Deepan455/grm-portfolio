import Link from 'next/link';
import { deleteManagedContentAction } from '@/actions/managed-content';
import type { ManagedContentKind, ManagedContentRecord } from '@/lib/managed-content';

const headings: Record<ManagedContentKind, string> = {
    products: 'Manage Products',
    services: 'Manage Services',
    testimonials: 'Manage Testimonials',
};

const singular: Record<ManagedContentKind, string> = {
    products: 'Product',
    services: 'Service',
    testimonials: 'Testimonial',
};

function getTitle(record: ManagedContentRecord) {
    return 'author' in record ? record.author.name : record.name;
}

function getDescription(record: ManagedContentRecord) {
    if ('author' in record) {
        return `${record.type} · ${record.date} · ${record.quote}`;
    }
    if ('process' in record) {
        return `${record.category} · ${record.typicalTimeline} · ${record.tagline}`;
    }
    return `${record.category} · ${record.status} · ${record.tagline}`;
}

export function ManagedContentList({
    kind,
    records,
}: {
    kind: ManagedContentKind;
    records: ManagedContentRecord[];
}) {
    return (
        <div className="min-h-screen bg-slate-50 p-8 pt-24 dark:bg-zinc-950">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <Link href="/admin" className="mb-2 inline-block text-sm font-medium text-blue-600 hover:underline">
                            ← Admin dashboard
                        </Link>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{headings[kind]}</h1>
                    </div>
                    <Link href={`/admin/${kind}/new`} className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
                        + Add {singular[kind]}
                    </Link>
                </div>

                <div className="space-y-3">
                    {records.map((record) => {
                        const identifier = 'slug' in record ? record.slug : record.id;
                        const editHref = `/admin/${kind}/${record.id}`;
                        return (
                            <article key={record.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
                                <div className="min-w-0 flex-1">
                                    <div className="mb-1 flex flex-wrap items-center gap-2">
                                        <h2 className="font-semibold text-slate-900 dark:text-white">{getTitle(record)}</h2>
                                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-zinc-800 dark:text-zinc-300">
                                            {record.featured ? 'Featured' : 'Not featured'}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-zinc-400">{identifier}</p>
                                    <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-zinc-400">{getDescription(record)}</p>
                                </div>
                                <div className="flex shrink-0 items-center gap-4">
                                    <Link href={editHref} className="font-medium text-blue-600 hover:underline">
                                        Edit
                                    </Link>
                                    <form action={deleteManagedContentAction.bind(null, kind, record.id)}>
                                        <button type="submit" className="font-medium text-red-600 hover:underline">
                                            Delete
                                        </button>
                                    </form>
                                </div>
                            </article>
                        );
                    })}
                    {records.length === 0 && (
                        <p className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-zinc-700 dark:text-zinc-400">
                            No {kind} yet. Add one to get started.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
