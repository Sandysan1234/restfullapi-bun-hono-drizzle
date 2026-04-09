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

export const itemCategories = new Hono()

  /**
   * [Method]: POST
   * [Path]: "/api/item-categories"
   * [Request Body]: JSON
   * [Validation Schema]: insertItemsRequestSchema
   * [Description]: Insert new item
   */
  // .post("/", validateInsertItemCategory, itemCategoriesHandler.create)

  .post("/", validateInsertItemCategory, itemsCategoriesHandler.create)
  /**
   * [Method]: POST
   * [Path]: "/api/items"
   * [Request Body]: JSON
   * [Validation Schema]: insertItemsRequestSchema
   * [Description]: Insert new item
   */
  .get("/", itemsCategoriesHandler.getAll)
  .patch(
    "/:id{[0-9]+}",
    validateUpdateItemCategory,
    itemsCategoriesHandler.update,
  )
  .delete("/:id{[0-9]+}",validateIdItemCategory);
