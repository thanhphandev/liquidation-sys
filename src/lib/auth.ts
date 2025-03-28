import { betterAuth } from 'better-auth'
import { mongodbAdapter } from 'better-auth/adapters/mongodb'
import { nextCookies } from 'better-auth/next-js'
import { getMongoDbClient } from './mongodb';
import { admin } from "better-auth/plugins"
import { ac, admin as adminRole, staff, collaborator } from './permissions';

const client = await getMongoDbClient();

export const auth = betterAuth({
    database: mongodbAdapter(client.db()),
    emailAndPassword: {
        enabled: true,
    },
    user: {
        additionalFields: {
            role: {
                type: "string",
                required: true,
                input: false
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
    }
});

