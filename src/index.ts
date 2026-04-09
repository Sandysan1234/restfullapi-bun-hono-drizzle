import { Hono } from "hono";
import { itemCategoriesRouter } from "./routes/item-categories-router";
import { authMiddleware } from "./middleware/auth-middleware";

import { bearerAuth } from "hono/bearer-auth";
import { logger as loggerMiddleware } from "hono/logger";
import { itemsRouter } from "./routes/items-router";
import { itemExtrasRouter } from "./routes/item-extras-router";
const app = new Hono();

// global middleware
app.use(loggerMiddleware());

app.get("/", (c) => {
  return c.text("Hello Hono!");
});
//per Route Middleware
app.use("/api/items/*", authMiddleware);

app.route("/api/items", itemsRouter);
app.route("/api/item-categories", itemCategoriesRouter);
app.route("/api/item-extras", itemExtrasRouter);

export default {
  port: process.env.PORT,
  fetch: app.fetch,
};
