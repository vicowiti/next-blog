import { relations } from "drizzle-orm";
import { serial, varchar, pgTable, integer } from "drizzle-orm/pg-core";

export const blog = pgTable("blogs", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 256 }).notNull(),
  author: varchar("author", { length: 256 }).notNull(),
  url: varchar("url", { length: 256 }).notNull(),
  likes: integer("likes").default(0).notNull(),
  userId: integer("user_id").references(() => users.id),
});

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: varchar("username").unique().notNull(),
  name: varchar("name").notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  blog: many(blog),
}));

export const blogsRelations = relations(blog, ({ one }) => ({
  user: one(users, {
    fields: [blog.userId],
    references: [users.id],
  }),
}));
