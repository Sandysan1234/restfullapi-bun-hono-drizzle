import { Hono } from "hono";
import {
  validateIdItemExtra,
  validateInsertItemExtra,
  validateUpdateItemExtra,
} from "../validation/item-extras-validation";
import itemExtrasHandler from "../handlers/item-extras-handler";
import { validateIdItemCategory } from "../validation/item-categories-validation";

export const itemExtrasRouter = new Hono()
  .post("/", validateInsertItemExtra, itemExtrasHandler.create)
  .get("/", itemExtrasHandler.getall)
  .get("/:id{[0-9]+}", validateIdItemCategory, itemExtrasHandler.getById)
  .patch(
    "/:id{[0-9]+}",
    validateIdItemExtra,
    validateUpdateItemExtra,
    itemExtrasHandler.update,
  )
  .delete("/:id{[0-9]+}", validateIdItemExtra, itemExtrasHandler.del);
