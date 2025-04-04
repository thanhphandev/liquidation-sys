import { NextRequest, NextResponse } from 'next/server';
// import { getSessionCookie } from 'better-auth/cookies'
import { betterFetch } from "@better-fetch/fetch";
import { auth } from './lib/auth';

type Session = typeof auth.$Infer.Session;

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const protectedPaths = ['/admin', '/affiliate', '/auth'];
    const authPaths = ['/auth'];

    if (!protectedPaths.some(path => pathname.startsWith(path))) {
        return NextResponse.next();
    }

    if (protectedPaths.some((path) => pathname.startsWith(path))) {

        if (pathname === "/admin") {
            return NextResponse.redirect(new URL('/admin/dashboard', req.url));
        }

        if (pathname === "/affiliate") {
            return NextResponse.redirect(new URL('/affiliate/dashboard', req.url));
        }

        const { data: session } = await betterFetch<Session>("/api/auth/get-session", {
            baseURL: req.nextUrl.origin,
            headers: {
                cookie: req.headers.get("cookie") || "",
            },
        });

        if (session) {
            if ((pathname.startsWith("/admin") ||
                authPaths.some(path => pathname.startsWith(path)))
                && session.user.role === "collaborator") {
                return NextResponse.redirect(new URL('/affiliate/dashboard', req.url));
            }

            if ((pathname.startsWith("/affiliate") ||
                authPaths.some(path => pathname.startsWith(path)))
                && (session.user.role === "admin" || session.user.role === "staff")) {
                return NextResponse.redirect(new URL('/admin/dashboard', req.url));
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
