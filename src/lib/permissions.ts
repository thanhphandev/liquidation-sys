import { adminAc, defaultStatements } from "better-auth/plugins/admin/access";
import { createAccessControl } from "better-auth/plugins/access";
 
const statement = { 
    ...defaultStatements,
} as const; 
 
export const ac = createAccessControl(statement); 

export const staff = ac.newRole({
    user: ["list"]
});

export const admin = ac.newRole({
    ...adminAc.statements
});

export const collaborator = ac.newRole({
    user: []
});

