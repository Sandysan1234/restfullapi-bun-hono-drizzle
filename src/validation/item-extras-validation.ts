import { zValidator } from "@hono/zod-validator";
import z from "zod";
import { res } from "../routes/response";

const insertItemExtraRequestSchema = z.object({
  name: z.string().min(2).max(100),
  price: z.number().positive(),
});

export const updateItemExtraRequestSchema =
  insertItemExtraRequestSchema.partial();
export const idItemExtraParamSchema = z.object({
  id: z.number().positive(),
  //   id: z.number().min(1, "string required"),
});

export const validateInsertItemExtra = zValidator(
  "json",
  insertItemExtraRequestSchema,
  (result, c) => {
    if (!result.success) {
      return res.error(c, "validation insert error", 400, result.error.issues);
    }
  },
);

export const validateUpdateItemExtra = zValidator(
  "json",
  updateItemExtraRequestSchema,
  (result, c) => {
    if (!result.success) {
      return res.error(
        c,
        "validatatioin update error",
        400,
        result.error.issues,
      );
    }
  },
);

export const validateIdItemExtra = zValidator(
  "param",
  idItemExtraParamSchema,
  (result, c) => {
    if (!result.success) {
      return res.error(c, "validation param error", 400, result.error.issues);
    }
  },
);
