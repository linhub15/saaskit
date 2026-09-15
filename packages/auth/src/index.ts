import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { betterAuth } from "better-auth/minimal";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import type { Database } from "@saaskit/db";
import * as schema from "@saaskit/db/auth-schema";

export type CreateAuthOptions = {
  baseUrl?: string;
  secret: string;
};

export function createAuth(db: Database, options: CreateAuthOptions) {
  return betterAuth({
    baseURL: options.baseUrl,
    secret: options.secret,
    database: drizzleAdapter(db, {
      provider: "pg",
      schema,
    }),
    emailAndPassword: { enabled: true },
    plugins: [tanstackStartCookies()],
  });
}
