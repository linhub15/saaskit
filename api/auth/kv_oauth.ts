import { createGoogleOAuthConfig, createHelpers } from "jsr:@deno/kv-oauth";

const oauthConfig = createGoogleOAuthConfig({
    redirectUri: `${Deno.env.get("ORIGIN")}/api/auth/callback/google`,
    scope: "https://www.googleapis.com/auth/userinfo.profile",
});

export const {
    signIn,
    signOut,
    handleCallback,
    getSessionId,
} = createHelpers(oauthConfig);
