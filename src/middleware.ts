import { NextRequest, NextResponse } from 'next/server';
import { auth } from './lib/auth';
import { headers } from 'next/headers';

const AUTH_PATHS = ['/auth'];
const PROTECTED_PATHS = ['/admin', '/affiliate'];
const ADMIN_ROOT = '/admin';
const AFFILIATE_ROOT = '/affiliate';

const ADMIN_DASHBOARD = '/admin/dashboard';
const AFFILIATE_DASHBOARD = '/affiliate/dashboard';
const SIGN_IN_URL = '/auth/sign-in';

const isPath = (paths: string[], pathname: string) =>
    paths.some(path => pathname.startsWith(path));

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    const originUrl = req.url;

    if (!isPath([...PROTECTED_PATHS, ...AUTH_PATHS], pathname)) {
        return NextResponse.next();
    }

     const session = await auth.api.getSession({
        headers: await headers()
    })
    if (pathname === ADMIN_ROOT) {
        return NextResponse.redirect(new URL(ADMIN_DASHBOARD, originUrl));
    }
    if (pathname === AFFILIATE_ROOT) {
        return NextResponse.redirect(new URL(AFFILIATE_DASHBOARD, originUrl));
    }

    if (session) {
        const userRole = session.user.role;
        const isAdminOrStaff = userRole === "admin" || userRole === "staff";
        const isCollaborator = userRole === "collaborator";

        if (isPath(AUTH_PATHS, pathname)) {
            if (isAdminOrStaff) {
                return NextResponse.redirect(new URL(ADMIN_DASHBOARD, originUrl));
            }
            if (isCollaborator) {
                return NextResponse.redirect(new URL(AFFILIATE_DASHBOARD, originUrl));
            }
        }

        if (isCollaborator && pathname.startsWith(ADMIN_ROOT)) {
            return NextResponse.redirect(new URL(AFFILIATE_DASHBOARD, originUrl));
        }

        if (isAdminOrStaff && pathname.startsWith(AFFILIATE_ROOT)) {
            return NextResponse.redirect(new URL(ADMIN_DASHBOARD, originUrl));
        }

        return NextResponse.next();
    }

    if (!session) {
        if (isPath(PROTECTED_PATHS, pathname)) {
            return NextResponse.redirect(new URL(SIGN_IN_URL, originUrl));
        }

        return NextResponse.next();
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
    runtime: "nodejs",
};