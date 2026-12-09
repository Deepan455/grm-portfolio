'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { updateBusinessesPageDescriptionAction, type BusinessFormState } from '@/actions/business';

function SaveButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
            {pending ? 'Saving...' : 'Save description'}
        </button>
    );
}

export function BusinessPageDescriptionForm({ description }: { description: string }) {
    const [state, formAction] = useActionState<BusinessFormState | undefined, FormData>(
        updateBusinessesPageDescriptionAction,
        undefined,
    );

    return (
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-4">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Businesses page description</h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
                    This text appears below the heading on the public businesses page.
                </p>
            </div>

            <form action={formAction} className="space-y-3">
                <label htmlFor="businesses-page-description" className="sr-only">Page description</label>
                <textarea
                    id="businesses-page-description"
                    name="description"
                    rows={3}
                    maxLength={500}
                    required
                    defaultValue={description}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div aria-live="polite">
                        {state?.error && (
                            <p role="alert" className="text-sm text-red-700 dark:text-red-400">{state.error}</p>
                        )}
                        {state?.success && (
                            <p className="text-sm text-green-700 dark:text-green-400">{state.success}</p>
                        )}
                    </div>
                    <SaveButton />
                </div>
            </form>
        </section>
    );
}
