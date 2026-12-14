import { db } from "@/db";
import { blog, users } from "@/db/schema";
import { eq } from "drizzle-orm";

export const getUsers = async () => {
  return db.query.users.findMany();
};

export const getUserWithBlogs = async (id: string) => {
  return db.query.users.findFirst({
    where: eq(users.username, id),
    with: { blog: true },
  });
};
