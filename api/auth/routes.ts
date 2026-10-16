import { type Context, Hono } from "@hono/hono";
import { getSessionId, handleCallback, signIn, signOut } from "./kv_oauth.ts";

export const authRoutes = new Hono();

authRoutes.use("callback/google", async (c: Context) => {
  const { response } = await handleCallback(c.req.raw);
  return response;
});

authRoutes.get("signin", async (c: Context) => {
  // ?success
  return await signIn(c.req.raw);
});

authRoutes.get("signout", async (c: Context) => {
  return await signOut(c.req.raw);
});

authRoutes.get("me", async (c: Context) => {
  const id = await getSessionId(c.req.raw);
  return Response.json({ id });
});
