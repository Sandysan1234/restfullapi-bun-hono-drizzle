import { Context } from "hono";
import { InsertItemExtras, itemExtrasTable } from "../db/schema";
import { res } from "../routes/response";
import { db } from "../db/conn";
import { eq } from "drizzle-orm";

const create = async (c: Context) => {
  const validatedData = (c.req.valid as any)("json");
  const finalData: InsertItemExtras = {
    ...validatedData,
  };
  const result = await db.insert(itemExtrasTable).values(finalData).returning();
  return res.success(c, result, "data created successfully");
};

const getall = async (c: Context) => {
  const result = await db.select().from(itemExtrasTable);
  return res.success(c, result, "get all data successfully");
};

const getById = async (c: Context) => {
  const id = Number(c.req.param("id"));
  const validatedData = (c.req.valid as any)("json");

  const finalData = {
    ...validatedData,
  };
  const result = await db
    .update(itemExtrasTable)
    .set(finalData)
    .where(eq(itemExtrasTable.id, id))
    .returning();
  if (result.length === 0) {
    return res.error(c, "gagal", 404);
  }
};
const update = async (c: Context) => {
  const id = Number(c.req.param("id"));
  const validatedData = (c.req.valid as any)("json");
  const finalData = {
    ...validatedData,
  };
  const result = await db
    .update(itemExtrasTable)
    .set(finalData)
    .where(eq(itemExtrasTable.id, id))
    .returning();
  if (result.length === 0) {
    return res.error(c, "data nothing", 404);
  }
  return res.success(c, result, "data updated successfully");
};

const del = async (c: Context) => {
  const id = Number(c.req.param("id"));
  const result = await db
    .delete(itemExtrasTable)
    .where(eq(itemExtrasTable.id, id))
    .returning();
  return res.success(c, result, "data deleted successfully");
};
export default {
  create,
  getall,
  getById,
  update,
  del,
};
