import { betterAuth } from 'better-auth'
import { mongodbAdapter } from 'better-auth/adapters/mongodb'
import { nextCookies } from 'better-auth/next-js'
import { admin, apiKey } from "better-auth/plugins"
import { ac, admin as adminRole, staff, collaborator } from './permissions';
import { env } from '@/env';
import { resend } from './email/resend';
import { MongoClient } from 'mongodb';
import ResetPasswordEmail from '@/email-templates/reset-password';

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
                react: ResetPasswordEmail({ email: user.email!, resetUrl: url }),
            });
            if (error) {
                return console.error({ error });
            }
        },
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
    rateLimit: {
        enabled: false,
    },
    plugins: [
        nextCookies(),
        apiKey({
            defaultPrefix: "tl_",
            rateLimit: {
                enabled: false,
            }
        }),
        admin({
            ac: ac,
            defaultRole: "staff",
            adminRoles: ["admin"],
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
    trustedOrigins: ["https://thanhlylongxuyen.com", "http://localhost:3000", "https://www.thanhlylongxuyen.com"],
    onAPIError: {
        throw: true,
        errorURL: "/auth/sign-in"
    },
});

