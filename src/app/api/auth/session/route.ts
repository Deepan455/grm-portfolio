import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';

export function GET(request: NextRequest) {
    return NextResponse.json(
        { isLoggedIn: request.cookies.has('admin_session') },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } },
    );
}
