import { NextRequest, NextResponse } from 'next/server';
import { betterFetch } from "@better-fetch/fetch";
import { auth } from './lib/auth';

type Session = typeof auth.$Infer.Session;

// Cache session trong memory với TTL
const sessionCache = new Map<string, { session: Session | null; expires: number }>();
const CACHE_TTL = 30 * 1000; // 30 giây

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const protectedPaths = ['/admin', '/affiliate', '/auth'];
    const authPaths = ['/auth'];

    if (!protectedPaths.some(path => pathname.startsWith(path))) {
        return NextResponse.next();
    }

    if (pathname === "/admin") return NextResponse.redirect(new URL('/admin/dashboard', req.url));
    if (pathname === "/affiliate") return NextResponse.redirect(new URL('/affiliate/dashboard', req.url));

    // Lấy cookie string để dùng làm cache key
    const cookieStr = req.headers.get("cookie") || "";
    const cacheKey = `${cookieStr}:${pathname}`;
    
    // Check cache trước
    const cached = sessionCache.get(cacheKey);
    if (cached && cached.expires > Date.now()) {
        const session = cached.session;
        return handleSessionRedirect(session, pathname, req, authPaths);
    }

    const { data: session } = await betterFetch<Session>("/api/auth/get-session", {
        baseURL: req.nextUrl.origin,
        headers: { cookie: cookieStr },
        cache: 'no-store',
    });

    // Lưu vào cache
    sessionCache.set(cacheKey, {
        session,
        expires: Date.now() + CACHE_TTL
    });

    return handleSessionRedirect(session, pathname, req, authPaths);
}

function handleSessionRedirect(session: Session | null, pathname: string, req: NextRequest, authPaths: string[]) {
    if (!session && !authPaths.some(path => pathname.startsWith(path))) {
        return NextResponse.redirect(new URL('/auth/sign-in', req.url));
    }

    if (!session) return NextResponse.next();

    // Xử lý redirect dựa trên role
    if (session.user.role === "collaborator" && 
        (pathname.startsWith("/admin") || authPaths.some(path => pathname.startsWith(path)))) {
        return NextResponse.redirect(new URL('/affiliate/dashboard', req.url));
    }

    if ((session.user.role === "admin" || session.user.role === "staff") &&
        (pathname.startsWith("/affiliate") || authPaths.some(path => pathname.startsWith(path)))) {
        return NextResponse.redirect(new URL('/admin/dashboard', req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};