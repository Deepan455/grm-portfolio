import Link from 'next/link';
import { deleteMessageAction, setMessageReadAction } from '@/actions/message';
import { getMessages } from '@/lib/messages';

export const dynamic = 'force-dynamic';

export default function AdminMessagesPage() {
    const messages = getMessages();

    return (
        <div className="min-h-screen bg-slate-50 p-8 pt-24 dark:bg-zinc-950">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8">
                    <Link href="/admin" className="mb-2 inline-block text-sm font-medium text-blue-600 hover:underline">
                        ← Admin dashboard
                    </Link>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Contact messages</h1>
                    <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
                        {messages.filter((message) => !message.read).length} unread · {messages.length} total
                    </p>
                </div>

                <div className="space-y-4">
                    {messages.map((message) => (
                        <article
                            key={message.id}
                            className={`rounded-xl border bg-white p-5 dark:bg-zinc-900 ${
                                message.read
                                    ? 'border-slate-200 dark:border-zinc-800'
                                    : 'border-blue-300 ring-1 ring-blue-100 dark:border-blue-800 dark:ring-blue-950'
                            }`}
                        >
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h2 className="font-semibold text-slate-900 dark:text-white">
                                            {message.subject || '(No subject)'}
                                        </h2>
                                        {!message.read && (
                                            <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-950 dark:text-blue-200">
                                                Unread
                                            </span>
                                        )}
                                    </div>
                                    <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
                                        {message.firstName} {message.lastName} ·{' '}
                                        <a href={`mailto:${message.email}`} className="text-blue-600 hover:underline">
                                            {message.email}
                                        </a>
                                    </p>
                                    <time className="mt-1 block text-xs text-slate-500 dark:text-zinc-500" dateTime={message.createdAt}>
                                        {new Date(message.createdAt).toLocaleString()}
                                    </time>
                                </div>

                                <div className="flex shrink-0 items-center gap-4">
                                    <form action={setMessageReadAction.bind(null, String(message.id), !message.read)}>
                                        <button type="submit" className="text-sm font-medium text-blue-600 hover:underline">
                                            Mark {message.read ? 'unread' : 'read'}
                                        </button>
                                    </form>
                                    <form action={deleteMessageAction.bind(null, String(message.id))}>
                                        <button type="submit" className="text-sm font-medium text-red-600 hover:underline">
                                            Delete
                                        </button>
                                    </form>
                                </div>
                            </div>

                            <details className="mt-4 border-t border-slate-100 pt-4 dark:border-zinc-800">
                                <summary className="cursor-pointer text-sm font-medium text-slate-700 hover:text-blue-600 dark:text-zinc-300">
                                    View message
                                </summary>
                                <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700 dark:text-zinc-300">
                                    {message.message}
                                </p>
                            </details>
                        </article>
                    ))}
                    {messages.length === 0 && (
                        <p className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-zinc-700 dark:text-zinc-400">
                            No contact messages have been received.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
