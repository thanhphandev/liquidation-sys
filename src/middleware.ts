import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/lib/session';

export async function middleware(req: NextRequest) {

    const session = await verifySession();
    if (!session && req.nextUrl.pathname.startsWith('/admin')) {
        return NextResponse.redirect(new URL(`/login`, req.url));
    }

    return NextResponse.next();

}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}