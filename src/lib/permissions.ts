import { adminAc, defaultStatements } from "better-auth/plugins/admin/access";
import { createAccessControl } from "better-auth/plugins/access";
 
const statement = { 
    ...defaultStatements,
    collaborator: ["create", "update", "delete"],
} as const; 
 
export const ac = createAccessControl(statement); 

export const staff = ac.newRole({
    user: ["list"],
    collaborator: []
});

export const admin = ac.newRole({
    ...adminAc.statements,
    collaborator: ["create", "update", "delete"]
});

export const collaborator = ac.newRole({
    user: [],
    collaborator: []
});
