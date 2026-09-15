import "@tanstack/react-start/server-only";
import { createAuth } from "@saaskit/auth";
import { createDatabaseFromClient } from "@saaskit/db";
import { env } from "cloudflare:workers";
import { Client } from "pg";

const bindings = env as Env;

export async function handleAuthRequest(request: Request) {
  const client = new Client({ connectionString: bindings.HYPERDRIVE.connectionString });
  await client.connect();
  try {
    const auth = createAuth(createDatabaseFromClient(client), {
      baseUrl: bindings.APP_URL,
      secret: bindings.BETTER_AUTH_SECRET,
    });
    return await auth.handler(request);
  } finally {
    await client.end();
  }
}
