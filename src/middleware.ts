import { NextRequest, NextResponse } from 'next/server';
import { middlewareList } from './middlewares/middlewareList';

export async function middleware(req: NextRequest) {

    let res = NextResponse.next();

    for(const middleware of middlewareList) {
        const { res: resNext, stop} = await middleware(req, res);
        if(stop) {
            return resNext;
        } else {
            res = resNext;
        }
    }
    return res;
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}
