import { betterAuth } from 'better-auth'
import { mongodbAdapter } from 'better-auth/adapters/mongodb'
import { nextCookies } from 'better-auth/next-js'
import { getMongoDbClient } from './mongodb';
import { admin } from "better-auth/plugins"
import { ac, admin as adminRole, staff, collaborator } from './permissions';
import { env } from '@/env';
import { resend } from './email/resend';
import { templateResetPassword } from '@/email-templates/email-template-string';

const client = await getMongoDbClient();

export const auth = betterAuth({
    database: mongodbAdapter(client.db()),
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
    rateLimit: {
        enabled: false
    }
});

