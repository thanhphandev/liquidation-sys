import 'server-only';

// import {
//     SignJWT,
//     jwtVerify,
// } from "jose"
// import { env } from '@/env';
// import { cookies } from "next/headers"
// import { JwtPayload } from '@/types';
import { auth } from "@/lib/auth"
import { headers } from "next/headers";
import { SessionPayload } from '@/types';

// const key = new TextEncoder().encode(env.AUTH_JWT!)

// const cookieConfig = {
//     name: "sessionToken",
//     options: {
//         httpOnly: true,
//         sameSite: "lax",
//         path: "/",
//         secure: env.NODE_ENV === "production"
//     },
//     duration: 48 * 60 * 60 * 1000
// }


// export async function createSession(userId: string, email: string, role: string) {
//     try {
//         const expires = new Date(Date.now() + cookieConfig.duration);
//         const token = await new SignJWT({ userId, email, role })
//             .setProtectedHeader({ alg: 'HS256' })
//             .setIssuedAt()
//             .setExpirationTime('2d')
//             .sign(key);
//
//         (await cookies()).set(cookieConfig.name, token, {
//             ...cookieConfig.options,
//             sameSite: 'lax',
//             expires
//         });
//
//         console.log('✅ Session created.');
//     } catch (error) {
//         console.log('❌ Failed to create session:', error);
//     }
// }
//

// export async function verifySession(): Promise<JwtPayload | null> {
//     const cookie = (await cookies()).get(cookieConfig.name)?.value;
//     console.log('cookie', cookie);
//     if (!cookie) {
//         console.log('⚠️ No session token found.');
//         return null;
//     }
//     try {
//         const { payload } = await jwtVerify(cookie, key);
//         return payload as JwtPayload;
//     } catch (error) {
//         console.log(`❌ Failed to verify session:`, error);
//         return null;
//     }
// }
//

export async function verifySession(): Promise<SessionPayload | null> {
    return await auth.api.getSession({
        headers: await headers()
    })
}

// export async function deleteSession() {
//     (await cookies()).delete(cookieConfig.name);
// }
