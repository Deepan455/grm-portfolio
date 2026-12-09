'use client';

import { usePathname } from 'next/navigation';

export function ConditionalFooter({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');

  return isAdminRoute ? null : children;
}
