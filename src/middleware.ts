import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/lib/session';

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const protectedPaths = ['/admin', '/affiliate'];

    if (protectedPaths.some((path) => pathname.startsWith(path))) {
        const session = await verifySession();
        if (!session) {
            return NextResponse.redirect(new URL('/login', req.url));
        }

        // Chặn cộng tác viên truy cập /admin/*
        if (pathname.startsWith('/admin') && session.role === 'collaborator') {
            return NextResponse.redirect(new URL('/affiliate/dashboard', req.url));
        }

        // Chỉ cho phép cộng tác viên truy cập /affiliate/*
        if (pathname.startsWith('/affiliate') && session.role !== 'collaborator') {
            return NextResponse.redirect(new URL('/admin/dashboard', req.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|.*\\.png$).*)'
    ],
};
