import { serial, varchar, pgTable, integer } from "drizzle-orm/pg-core";

export const blog = pgTable("blogs", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 256 }).notNull(),
  author: varchar("author", { length: 256 }).notNull(),
  url: varchar("url", { length: 256 }).notNull(),
  likes: integer("likes").default(0).notNull(),
});
