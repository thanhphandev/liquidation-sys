"use server"
import { getCurrentUser } from "./auth.action"
import { redirect } from 'next/navigation';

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
        redirect("/login");
    }

    if(rules) {
        //User have role that prevent
        for(const rule of rules) {
            if(user.role === rule.preventRole) {
                redirect(rule.redirectTo)
            }
        }
    }

    //User have no role in accept list
    if (!(acceptRoles.some(role => role === user.role))) {
            redirect(redirectToIfFail);
    }

    return user;
}

