import { Context } from "hono";
import { res } from "../routes/response";
import { InsertItemCategories, itemCategoriesTable } from "../db/schema";
import { db } from "../db/conn";
import { eq } from "drizzle-orm";

const create = async (c: Context) => {
  const validatedData = (c.req.valid as any)("json");
  const finalData = {
    ...validatedData,
    slug: validatedData.name.toLowerCase().replace(/ /g, "-"),
  };

  const result = await db
    .insert(itemCategoriesTable)
    .values(finalData)
    .returning();
  return res.success(c, result, "data created successfully");
};

const getAll = async (c: Context) => {
  const data = await db.select().from(itemCategoriesTable);
  return res.success(c, data, "get all data succesfully");
};

const getById = async (c: Context) => {
  const id = Number(c.req.param("id"));

  const result = await db
    .select()
    .from(itemCategoriesTable)
    .where(eq(itemCategoriesTable.id, id));
  if (result.length === 0) {
    return res.error(c, "Item not found", 404);
  }
  return res.success(c, result, "Data retrieved successfully");
};

const update = async (c: Context) => {
  const id = Number(c.req.param("id"));
  // console.log(typeof(id));

  // const validatedData = (c.req.valid as any)("json");
  const validatedData = c.req.valid(
    "json" as never,
  ) as Partial<InsertItemCategories>;
  const finalData = {
    ...validatedData,
    slug: validatedData.name?.toLowerCase().replace(/ /g, "-"),
    updated_at: new Date(),
  };
  const result = await db
    .update(itemCategoriesTable)
    .set(finalData)
    .where(eq(itemCategoriesTable.id, id))
    .returning();
  if (result.length === 0) {
    return res.error(c, "Item not found", 404);
  }
  return res.success(c, result, "Data Updated Successfully");
};

const del = async (c: Context) => {
  const id = Number(c.req.param("id"));

  const result = await db
    .delete(itemCategoriesTable)
    .where(eq(itemCategoriesTable.id, id))
    .returning();
  if (result.length === 0) {
    return res.error(c, "Item Not found", 404);
  }
  return res.success(c, result, "data deleted succesfully");
};

export default {
  create,
  getAll,
  getById,
  update,
  del,
};
