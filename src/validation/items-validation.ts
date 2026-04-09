import * as z from "zod";
import { zValidator } from "@hono/zod-validator";
import { res } from "../routes/response";

export const insertItemsRequestSchema = z.object({
  // id: z.number(),
  name: z.string(),
  price: z.string(),
  caution: z.string().optional(),
  description: z.string().optional(),
});

export const updateItemsRequestSchema = insertItemsRequestSchema.partial();

export const itemIdParamSchema = z.object({ id: z.string() });

// Validator middlewares
export const validateInsertItems = zValidator(
  "json",
  insertItemsRequestSchema,
  (result, c) => {
    if (!result.success) {
      return res.error(c, "Validation Error", 400, result.error.issues);
    }
  },
);

export const validateUpdateItems = zValidator(
  "json",
  updateItemsRequestSchema,
  (result, c) => {
    if (!result.success) {
      return res.error(c, "Validation Error", 400, result.error.issues);
    }
  },
);

export const validateItemIdParam = zValidator(
  "param",
  itemIdParamSchema,
  (result, c) => {
    if (!result.success) {
      return res.error(c, "Validation Error", 400, result.error.issues);
    }
  },
);
