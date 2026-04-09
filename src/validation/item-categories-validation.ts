import { zValidator } from "@hono/zod-validator";
import * as z from "zod";
import { res } from "../routes/response";

export const insertItemCategoryRequestSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
});

export const updateItemCategoryRequestSchema = insertItemCategoryRequestSchema
  .partial()
  .extend({
    id: z.number().min(1, "id item categories required"),
  });

export const itemCategoryIdParamSchema = z.object({ id: z.number() });


// Validator
export const validateInsertItemCategory = zValidator(
  "json",
  insertItemCategoryRequestSchema,
  (result, c) => {
    if (!result.success) {
      return res.error(c, "Validation Error", 400, result.error.issues);
    }
  },
);

export const validateUpdateItemCategory = zValidator(
  "json",
  updateItemCategoryRequestSchema,
  (result, c) => {
    if (!result.success) {
      return res.error(
        c,
        "Validation Update data Error",
        400,
        result.error.issues,
      );
    }
  },
);

export const validateIdItemCategory = zValidator(
  "param",
  itemCategoryIdParamSchema,
  (result, c) => {
    if (!result.success) {
      return res.error(
        c,
        "validation id item category error",
        400,
        result.error.issues,
      );
    }
  },
);
