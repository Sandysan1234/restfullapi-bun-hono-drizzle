import {
  integer,
  numeric,
  pgTable,
  smallserial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const itemsTable = pgTable("items", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  slug: varchar({ length: 255 }).notNull(),
  caution: text(),
  description: text(),
  price: numeric({ precision: 102, scale: 3 }),
  status: smallserial().notNull(),
  item_type: smallserial().notNull(),
  is_featured: smallserial().notNull(),
  created_at: timestamp({ precision: 6, withTimezone: true }).defaultNow(),
  updated_at: timestamp({ precision: 6, withTimezone: true }).defaultNow(),
});

export type InsertItems = typeof itemsTable.$inferInsert;
export type SelectItems = typeof itemsTable.$inferSelect;

export const itemCategoriesTable = pgTable("item_categories", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  slug: varchar({ length: 255 }).notNull(),
  description: text(),
  status: integer("status").default(1).notNull(),
  created_at: timestamp({ precision: 6, withTimezone: true }).defaultNow(),
  updated_at: timestamp({ precision: 6, withTimezone: true }).defaultNow(),
});

export type InsertItemCategories = typeof itemCategoriesTable.$inferInsert;
export type SelectItemCategories = typeof itemCategoriesTable.$inferSelect;
