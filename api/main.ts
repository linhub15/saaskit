import "@std/dotenv/load";

import { type Context, Hono } from "@hono/hono";
import { serveStatic } from "@hono/hono/deno";
import { getSessionId } from "./auth/kv_oauth.ts";
import { authRoutes } from "./auth/routes.ts";
import { withSession } from "./auth/auth.middleware.ts";

const app = new Hono();

app.get("/api", (c: Context) => c.text("ok"));
app.route("/api/auth", authRoutes);

app.get("/protected", withSession, async (c: Context) => {
  return c.text(JSON.stringify(await getSessionId(c.req.raw)));
});

app.use(
  "/*",
  serveStatic({
    rewriteRequestPath: (path) => `./ui/dist${path}`,
  }),
);

app.get("*", serveStatic({ rewriteRequestPath: () => "./ui/dist/index.html" }));

Deno.serve({
  // biome-ignore lint/style/noNonNullAssertion: <explanation>
  hostname: new URL(Deno.env.get("ORIGIN")!).hostname,
  cert: Deno.readTextFileSync("./api/cert.pem"),
  key: Deno.readTextFileSync("./api/key.pem"),
}, app.fetch);
