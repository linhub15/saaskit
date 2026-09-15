import { drizzle } from "drizzle-orm/node-postgres";
import { Pool, type Client } from "pg";

import * as authSchema from "./auth_schema.ts";
import * as applicationSchema from "./schema.ts";

export * from "./auth_schema.ts";
export * from "./schema.ts";

export const schema = { ...applicationSchema, ...authSchema };

export function createDatabase(connectionString: string) {
  return drizzle(new Pool({ connectionString }), { schema });
}

export function createDatabaseFromClient(client: Client) {
  return drizzle(client, { schema });
}

export type Database = ReturnType<typeof createDatabaseFromClient>;
