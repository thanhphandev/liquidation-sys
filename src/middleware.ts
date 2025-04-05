import { NextRequest, NextResponse } from 'next/server';
import { SessionDataCookie } from './types';

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const protectedPaths = ['/admin', '/affiliate', '/auth'];
    const authPaths = ['/auth'];

    if (protectedPaths.some((path) => pathname.startsWith(path))) {

        if (pathname === "/admin") {
            return NextResponse.redirect(new URL('/admin/dashboard', req.url));
        }

        if (pathname === "/affiliate") {
            return NextResponse.redirect(new URL('/affiliate/dashboard', req.url));
        }

        const session = req.cookies.get("better-auth.session_data")?.value

        if (session) {
            try {
                const data = JSON.parse(atob(session)) as SessionDataCookie;
                if ((pathname.startsWith("/admin") ||
                    authPaths.some(path => pathname.startsWith(path)))
                    && data.session.user.role === "collaborator") {
                    return NextResponse.redirect(new URL('/affiliate/dashboard', req.url));
                }

                if ((pathname.startsWith("/affiliate") ||
                    authPaths.some(path => pathname.startsWith(path)))
                    && (data.session.user.role === "admin" || data.session.user.role === "staff")) {
                    return NextResponse.redirect(new URL('/admin/dashboard', req.url));
                }
            } catch {
                console.error("[Middleware Error] Fail to parse cookies")
                return NextResponse.redirect(new URL('/', req.url));
            }
        } else {
            if (!authPaths.some(path => pathname.startsWith(path))) {
                return NextResponse.redirect(new URL('/auth/sign-in', req.url));
            }
        }

    }

    return NextResponse.next();
}


export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|.*\\.png$).*)'
    ],
};
