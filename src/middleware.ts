import { NextRequest, NextResponse } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies'

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const protectedPaths = ['/admin', '/affiliate'];

    if (protectedPaths.some((path) => pathname.startsWith(path))) {
        const session = getSessionCookie(req, {})

        if (!session) {
            return NextResponse.redirect(new URL('/login', req.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    // runtime: "nodejs",
    matcher: [
        '/((?!api|_next/static|_next/image|.*\\.png$).*)'
    ],
};
