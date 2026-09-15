import "@tanstack/react-start/server-only";
import { createAuth } from "@saaskit/auth";
import { createDatabase } from "@saaskit/db";

const databaseUrl = process.env.DATABASE_URL;
const authSecret = process.env.BETTER_AUTH_SECRET;

if (!databaseUrl) throw new Error("DATABASE_URL is required");
if (!authSecret) throw new Error("BETTER_AUTH_SECRET is required");

export const auth = createAuth(createDatabase(databaseUrl), {
  baseUrl: process.env.BETTER_AUTH_URL,
  secret: authSecret,
});
