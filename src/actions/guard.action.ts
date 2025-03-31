"use server"
import { getCurrentUser } from "./auth.action"
import { permanentRedirect } from 'next/navigation';

type GuardRoleProps = {
    acceptRoles: string[],
    redirectToIfFail: string;
    rules?: {
        preventRole: string,
        redirectTo: string;
    }[]
}

export async function guardRole({
    acceptRoles,
    redirectToIfFail,
    rules
}: GuardRoleProps) {
    const user = await getCurrentUser();

    // User not found
    if (!user) {
        permanentRedirect("/login");
    }

    if(rules) {
        //User have role that prevent
        for(const rule of rules) {
            if(user.role === rule.preventRole) {
                permanentRedirect(rule.redirectTo)
            }
        }
    }

    //User have no role in accept list
    if (!(acceptRoles.some(role => role === user.role))) {
            permanentRedirect(redirectToIfFail);
    }

    return user;
}

