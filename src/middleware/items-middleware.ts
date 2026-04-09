import { Context, Next } from "hono";

import { res } from "../routes/response";

export const loggerMiddleware = (c: Context, next: Next) => {
  const time = new Date().getTime();

  console.log(`[NEW] DELETE /items/${c.req.param("id")} - ${time}`);
  return next();
};
