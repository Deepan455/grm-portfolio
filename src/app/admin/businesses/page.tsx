import Link from 'next/link';
import { deleteBusinessAction } from '@/actions/business';
import { getBusinesses, getBusinessesPageDescription } from '@/lib/businesses';
import { BusinessPageDescriptionForm } from '@/components/admin/BusinessPageDescriptionForm';

export const dynamic = 'force-dynamic';

export default function AdminBusinessesPage() {
    const businesses = getBusinesses();
    const pageDescription = getBusinessesPageDescription();

    return (
        <div className="min-h-screen bg-slate-50 p-8 pt-24 dark:bg-zinc-950">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <Link href="/admin" className="mb-2 inline-block text-sm font-medium text-blue-600 hover:underline">
                            ← Admin dashboard
                        </Link>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Manage Businesses</h1>
                    </div>
                    <Link href="/admin/businesses/new" className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
                        + Add Business
                    </Link>
                </div>

                <BusinessPageDescriptionForm description={pageDescription} />

                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow dark:border-zinc-800 dark:bg-zinc-900">
                    <table className="w-full min-w-[52rem] text-left text-sm">
                        <thead className="border-b border-slate-200 bg-slate-100 dark:border-zinc-800 dark:bg-zinc-800/50">
                            <tr>
                                <th className="p-4 font-semibold text-slate-700 dark:text-zinc-300">Company</th>
                                <th className="p-4 font-semibold text-slate-700 dark:text-zinc-300">Show / Season</th>
                                <th className="p-4 font-semibold text-slate-700 dark:text-zinc-300">Outcome</th>
                                <th className="p-4 font-semibold text-slate-700 dark:text-zinc-300">Amount Raised</th>
                                <th className="p-4 text-right font-semibold text-slate-700 dark:text-zinc-300">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
                            {businesses.map((business) => (
                                <tr key={business.slug}>
                                    <td className="p-4 font-medium text-slate-900 dark:text-white">{business.companyName}</td>
                                    <td className="p-4 text-slate-600 dark:text-zinc-400">{business.showName} · {business.season}</td>
                                    <td className="p-4 text-slate-600 dark:text-zinc-400">{business.outcome}</td>
                                    <td className="p-4 text-slate-600 dark:text-zinc-400">
                                        {business.finalInvestmentAmountUsd === null ? '—' : `$${business.finalInvestmentAmountUsd.toLocaleString('en-US')}`}
                                    </td>
                                    <td className="p-4">
                                        <div className="flex justify-end gap-4">
                                            <Link href={`/admin/businesses/${business.slug}`} className="font-medium text-blue-600 hover:underline">
                                                Edit
                                            </Link>
                                            <form action={deleteBusinessAction.bind(null, business.slug)}>
                                                <button type="submit" className="font-medium text-red-600 hover:underline">
                                                    Delete
                                                </button>
                                            </form>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {businesses.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-slate-500">No businesses yet. Add one to get started.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
