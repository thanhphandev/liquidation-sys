import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, adminClient, apiKeyClient } from "better-auth/client/plugins";
import { auth } from "./auth";

export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields<typeof auth>(),
    adminClient(),
    apiKeyClient()
  ]
});

export const {
  signIn,
  signUp,
  useSession,
  signOut,
  admin
} = authClient;
