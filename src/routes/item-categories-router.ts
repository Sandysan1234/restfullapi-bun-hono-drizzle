import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import {
  updateItemCategoryRequestSchema,
  validateIdItemCategory,
  validateInsertItemCategory,
  validateUpdateItemCategory,
} from "../validation/item-categories-validation";
import { res } from "./response";

import { db } from "../db/conn";
import { itemCategoriesTable } from "../db/schema";
import itemsCategoriesHandler from "../handlers/item-categories-handler";

export const itemCategoriesRouter = new Hono()

  /**
   * [Method]: POST
   * [Path]: "/api/item-categories"
   * [Request Body]: JSON
   * [Validation Schema]: insertItemsRequestSchema
   * [Description]: Insert new item
   */

  .post("/", validateInsertItemCategory, itemsCategoriesHandler.create)
  /**
   * [Method]: GET
   * [Path]: "/api/item-categories"
   * [Service Handler]: itemsCategoriesHandler.getAll
   * [Description]: Get All Item Categories
   */
  .get("/", itemsCategoriesHandler.getAll)
  /**
   * [Method]: GET
   * [Path]: "/:id{[0-9]+}"
   * [Request Body]: JSON
   * [Validation Schema]: insertItemsRequestSchema
   * [Description]: Insert new item
   */
  .get("/:id{[0-9]+}", validateIdItemCategory, itemsCategoriesHandler.getById)
  /**
   * [Method]: GET
   * [Path]: "/api/item-categories"
   * [Request Body]: JSON
   * [Validation Schema]: insertItemsRequestSchema
   * [Description]: Insert new item
   */
  .patch(
    "/:id{[0-9]+}",
    validateUpdateItemCategory,
    itemsCategoriesHandler.update,
  )
  /**
   * [Method]: GET
   * [Path]: "/api/item-categories"
   * [Request Body]: JSON
   * [Validation Schema]: insertItemsRequestSchema
   * [Description]: Insert new item
   */
  .delete("/:id{[0-9]+}", validateIdItemCategory, itemsCategoriesHandler.del);
