import { Context } from "hono";
import { db } from "../db/conn";
import { InsertItems, itemsTable } from "../db/schema/items-schema";
import { eq } from "drizzle-orm";
import { res } from "../routes/response";

const create = async (c: Context) => {
  const newItemData = (await c.req.json()) as InsertItems;
  const finalData: InsertItems = {
    ...newItemData,
    slug: newItemData.name.toLowerCase().replace(/ /g, "-"),
  };
  const [createdItem] = await db
    .insert(itemsTable)
    .values(finalData)
    .returning();

  return res.success(c, createdItem, "data created successfully", 201);
};

const getAll = async (c: Context) => {
  const result = await db.select().from(itemsTable);
  return res.success(c, result);
};

const update = async (c: Context) => {
  const id = Number(c.req.param("id"));
  const validatedData = c.req.valid("json" as never) as Partial<InsertItems>;

  const finalData = {
    ...validatedData,
    slug: validatedData.name?.toLowerCase().replace(/ /g, "-"),
    updated_at: new Date(),
  };

  const result = await db
    .update(itemsTable)
    .set(finalData)
    .where(eq(itemsTable.id, id))
    .returning();

  if (result.length === 0) {
    return res.error(c, "Item not found", 404);
  }
  return res.success(c, result, "data updated successfully");
};

const del = async (c: Context) => {
  const id = Number(c.req.param("id"));
  const result = await db
    .delete(itemsTable)
    .where(eq(itemsTable.id, id))
    .returning();

  if (result.length === 0) {
    return res.error(c, "Item not found", 404);
  }

  return res.success(c, result, "data deleted successfully");
};

export default {
  create,
  update,
  del,
  getAll,
};
