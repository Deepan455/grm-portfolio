'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { logout } from '@/actions/auth';

const navigation = [
    { href: '/admin', label: 'Blog posts' },
    { href: '/admin/posts/new', label: 'New post' },
    { href: '/admin/businesses', label: 'Businesses' },
    { href: '/admin/products', label: 'Products' },
    { href: '/admin/services', label: 'Services' },
    { href: '/admin/testimonials', label: 'Testimonials' },
    { href: '/admin/messages', label: 'Messages' },
];

function isActivePath(pathname: string, href: string) {
    return href === '/admin'
        ? pathname === href
        : pathname === href || pathname.startsWith(`${href}/`);
}

function NavigationLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
    return navigation.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
            <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'
                }`}
            >
                <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-blue-600 dark:bg-blue-400' : 'bg-slate-300 dark:bg-zinc-600'}`} aria-hidden="true" />
                {item.label}
            </Link>
        );
    });
}

export function AdminShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    if (pathname === '/admin/login') {
        return <>{children}</>;
    }

    return (
        <>
            <div className="md:flex md:items-stretch">
                <aside className="sticky top-16 mt-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 self-start flex-col border-r border-slate-200 bg-white px-4 py-6 dark:border-zinc-800 dark:bg-zinc-900 md:flex">
                    <div className="mb-8 px-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-zinc-500">Workspace</p>
                        <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">Admin panel</p>
                    </div>

                    <nav aria-label="Admin navigation" className="flex flex-col gap-1">
                        <NavigationLinks pathname={pathname} />
                    </nav>

                    <form action={logout} className="mt-auto border-t border-slate-200 pt-4 dark:border-zinc-800">
                        <button
                            type="submit"
                            className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                        >
                            Sign out
                        </button>
                    </form>
                </aside>

                <div className="min-w-0 flex-1">
                    <div className="pt-12 md:pt-0">{children}</div>
                </div>
            </div>

            <div className="fixed left-0 right-0 top-16 z-40 border-b border-slate-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 md:hidden">
                <nav aria-label="Admin navigation" className="flex gap-1 overflow-x-auto px-3 py-2">
                    <NavigationLinks pathname={pathname} />
                    <form action={logout} className="shrink-0">
                        <button
                            type="submit"
                            className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 dark:text-zinc-400"
                        >
                            Sign out
                        </button>
                    </form>
                </nav>
            </div>
        </>
    );
}
