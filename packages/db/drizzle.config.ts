import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config({ path: process.env.SAASKIT_DB_ENV ?? ".env" });

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to run Drizzle Kit");
}

export default defineConfig({
  out: "./migrations",
  schema: ["./src/schema.ts", "./src/auth_schema.ts"],
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
});
