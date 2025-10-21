import { adminAc, defaultStatements } from "better-auth/plugins/admin/access";
import { createAccessControl } from "better-auth/plugins/access";
 
const statement = { 
    ...defaultStatements,
    collaborator: ["create", "update", "delete"],
    setting: ["update"],
    order: ["delete"],
    blacklist: ["create", "delete"]
} as const; 
 
export const ac = createAccessControl(statement); 

export const staff = ac.newRole({
    user: ["list"],
    collaborator: [],
    setting: ["update"],
    order: [],
    blacklist: []
});

export const admin = ac.newRole({
    ...adminAc.statements,
    collaborator: ["create", "update", "delete"],
    setting: ["update"],
    order: ["delete"],
    blacklist: ["create", "delete"]
});

export const collaborator = ac.newRole({
    user: [],
    collaborator: [],
    setting: [],
    order: [],
    blacklist: []
});
