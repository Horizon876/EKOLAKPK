import { pgTable, varchar, timestamp } from 'drizzle-orm/pg-core';

export const products = pgTable('products', {
  slug: varchar('slug', { length: 255 }).primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  ral: varchar('ral', { length: 50 }).notNull(),
  company: varchar('company', { length: 255 }),
  ralName: varchar('ral_name', { length: 255 }).notNull(),
  finish: varchar('finish', { length: 100 }).notNull(),
  weight: varchar('weight', { length: 50 }).notNull(),
  price: varchar('price', { length: 50 }).notNull(),
  oldPrice: varchar('old_price', { length: 50 }),
  badge: varchar('badge', { length: 100 }),
  badgeColor: varchar('badge_color', { length: 50 }),
  swatch: varchar('swatch', { length: 50 }).notNull(),
  category: varchar('category', { length: 50 }).notNull(),
  location: varchar('location', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
