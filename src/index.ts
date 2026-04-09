import { Hono } from "hono";
import { itemCategories } from "./routes/item-categories";
import { authMiddleware } from "./middleware/auth-middleware";

import { bearerAuth } from "hono/bearer-auth";
import { logger as loggerMiddleware } from "hono/logger";
import { itemsRouter } from "./routes/items-router";
const app = new Hono();

// global middleware
app.use(loggerMiddleware());

app.get("/", (c) => {
  return c.text("Hello Hono!");
});
//per Route Middleware
app.use("/api/items/*", authMiddleware);

app.route("/api/items", itemsRouter);
app.route("/api/item-categories", itemCategories);

export default {
  port: process.env.PORT,
  fetch: app.fetch,
};
