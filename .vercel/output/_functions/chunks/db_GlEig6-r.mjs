import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { pgTable, timestamp, varchar } from "drizzle-orm/pg-core";
//#region src/db/schema.ts
var schema_exports = /* @__PURE__ */ __exportAll({ products: () => products });
var products = pgTable("products", {
	slug: varchar("slug", { length: 255 }).primaryKey(),
	name: varchar("name", { length: 255 }).notNull(),
	ral: varchar("ral", { length: 50 }).notNull(),
	company: varchar("company", { length: 255 }),
	ralName: varchar("ral_name", { length: 255 }).notNull(),
	finish: varchar("finish", { length: 100 }).notNull(),
	weight: varchar("weight", { length: 50 }).notNull(),
	price: varchar("price", { length: 50 }).notNull(),
	oldPrice: varchar("old_price", { length: 50 }),
	badge: varchar("badge", { length: 100 }),
	badgeColor: varchar("badge_color", { length: 50 }),
	swatch: varchar("swatch", { length: 50 }).notNull(),
	category: varchar("category", { length: 50 }).notNull(),
	location: varchar("location", { length: 255 }),
	createdAt: timestamp("created_at").defaultNow().notNull()
});
var db = drizzle(neon("postgresql://neondb_owner:npg_MePJm9zt1SHV@ep-calm-night-b2jujk99-pooler.c-6.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"), { schema: schema_exports });
//#endregion
export { products as n, db as t };
