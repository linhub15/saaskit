import { createMiddleware } from "@hono/hono/factory";
import { getSessionId } from "./kv_oauth.ts";

export const withSession = createMiddleware(async (c, next) => {
  const id = await getSessionId(c.req.raw);

  if (!id) {
    return c.text("Unauthorized", 401);
  }

  await next();
});
