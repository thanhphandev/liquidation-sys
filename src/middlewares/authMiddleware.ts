import { verifySession } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";


export default async function authMiddleware(
    req: NextRequest,
    res: NextResponse
): Promise<{ res: NextResponse, stop: boolean }> {

    const session = await verifySession();

    if (!session && req.nextUrl.pathname.startsWith('/admin')) {
        return { res: NextResponse.redirect(new URL(`/login`, req.url)), stop: true };
    }

    return { res: res, stop: false };
}

