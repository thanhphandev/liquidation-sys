import { betterAuth } from 'better-auth'
import { mongodbAdapter } from 'better-auth/adapters/mongodb'
import { nextCookies } from 'better-auth/next-js'
import { admin } from "better-auth/plugins"
import { ac, admin as adminRole, staff, collaborator } from './permissions';
import { env } from '@/env';
import { resend } from './email/resend';
import { templateResetPassword } from '@/email-templates/email-template-string';
import { MongoClient } from 'mongodb';
import page from '../app/loading';
import { signIn } from '@/lib/auth-client';

export const clientMongoDB = new MongoClient(env.MONGO_URI);
const db = clientMongoDB.db();

export const auth = betterAuth({
    database: mongodbAdapter(db, { client: clientMongoDB }),
    emailAndPassword: {
        enabled: true,
        sendResetPassword: async ({ user, url }) => {
            const { error } = await resend.emails.send({
                from: `Thanh Lý Long Xuyên <${env.SENDER_EMAIL}>`,
                to: user.email,
                subject: "Password Reset",
                html: templateResetPassword(url)
            });
            if (error) {
                return console.error({ error });
            }
        }
    },
    user: {
        additionalFields: {
            phone: {
                type: "string",
                required: false,
                input: true
            }
        }
    },
    socialProviders: {
        google: {
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
            disableSignUp: true,
        }
    },
    plugins: [
        nextCookies(),
        admin({
            ac: ac,
            defaultRole: "staff",
            roles: {
                admin: adminRole,
                staff,
                collaborator
            }
        })
    ],
    session: {
        cookieCache: {
            enabled: true,
            maxAge: 60 * 60 * 24,
        }
    },
    onAPIError: {
        throw: true,
        onError: (error, ctx) => {
            // Custom error handling
            console.error("Auth error:", error);
        },
        errorURL: "/auth/sign-in" // Redirect đến trang sign-in của bạn
    },
});

