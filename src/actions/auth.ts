'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const SESSION_COOKIE_NAME = 'admin_session';

export async function login(prevState: { error?: string } | undefined, formData: FormData) {
    const adminUser = process.env.ADMIN_USER;
    const adminPass = process.env.ADMIN_PASS;

    if (!adminUser || !adminPass) {
        console.error('Admin login is not configured: ADMIN_USER and ADMIN_PASS are required.');
        return { error: 'Admin login is not configured. Set ADMIN_USER and ADMIN_PASS in .env.local.' };
    }

    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    if (username === adminUser && password === adminPass) {
        (await cookies()).set(SESSION_COOKIE_NAME, 'true', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            path: '/',
            maxAge: 60 * 60 * 24, // 1 day
        });
        redirect('/admin');
    }

    return { error: 'Invalid credentials' };
}

export async function logout() {
    (await cookies()).delete(SESSION_COOKIE_NAME);
    redirect('/admin/login');
}
