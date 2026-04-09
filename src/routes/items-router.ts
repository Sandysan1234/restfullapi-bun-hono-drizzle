import { Hono } from "hono";

import {
  validateInsertItems,
  validateUpdateItems,
  validateItemIdParam,
} from "../validation/items-validation";

import itemsHandler from "../handlers/items-handler";

import { loggerMiddleware } from "../middleware/items-middleware";
import { authMiddleware } from "../middleware/auth-middleware";

// memisahkan router untuk items agar lebih modular dan mudah dikelola

export const itemsRouter = new Hono();

/**
 * [Method]: POST
 * [Path]: "/api/items"
 * [Request Body]: JSON
 * [Validation Schema]: insertItemsRequestSchema
 * [Description]: Insert new item
 */
itemsRouter.post("/", validateInsertItems, itemsHandler.create);

/**
 * [Method]: GET
 * [Path]: "/api/items"
 * [Service Handler]: itemsHandler.getAll
 * [Description]: Get All Items
 */
itemsRouter.get("/", itemsHandler.getAll);

/**
 * [Method]: PATCH
 * [Path]: "/:id"
 * [Params]: `id` - String
 * [Validation Schema]: updateItemsRequestSchema
 * [Middleware]: validateUpdateItems
 * [Service Handler]: itemsHandler.update
 * [Description]: Update single item by id
 */
itemsRouter.patch(
  "/:id{[0-9]+}",
  validateItemIdParam,  //????????????
  validateUpdateItems,
  itemsHandler.update,
);

/**
 * [Method]: DELETE
 * [Params]: `id` - String
 * [Middleware]: validateItemIdParam
 * [Service Handler]: itemsHandler.del
 * [Description]: Delete single item by id
 */
itemsRouter.delete("/:id{[0-9]+}", validateItemIdParam, itemsHandler.del);

//   log rotation
// auth middleware
// untuk service untuk db sendiri
