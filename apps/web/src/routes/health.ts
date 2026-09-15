import { createFileRoute } from "@tanstack/react-router";
import { env } from "cloudflare:workers";
import { Client } from "pg";

export const Route = createFileRoute("/health")({
  server: {
    handlers: {
      GET: async () => {
        const bindings = env as Partial<Env>;
        if (!bindings.APP_URL || !bindings.BETTER_AUTH_SECRET || !bindings.HYPERDRIVE) {
          console.error("Health check failed: required Worker bindings are unavailable.");
          return new Response("Service Unavailable", { status: 503 });
        }

        const client = new Client({ connectionString: bindings.HYPERDRIVE.connectionString });
        try {
          await client.connect();
          await client.query("SELECT 1");
          return new Response("OK");
        } catch (error) {
          console.error("Health check database probe failed.", error);
          return new Response("Service Unavailable", { status: 503 });
        } finally {
          await client.end().catch(() => undefined);
        }
      },
    },
  },
});
