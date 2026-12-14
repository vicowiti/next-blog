import { db } from "@/db";
import { blog } from "@/db/schema";
import { eq } from "drizzle-orm";

const blogs = [
  {
    id: 1,
    title: "first blog",
    author: "Victor Owiti",
    url: "www.example.com",
    likes: 3,
  },
  {
    id: 2,
    title: "second blog",
    author: "Owiti Victor",
    url: "www.example2.com",
    likes: 5,
  },
];

export const getBlogs = async () => {
  return db.query.blog.findMany();
};

export const getFilteredBlogs = async (term: string) => {
  return db.query.blog.findMany({
    where: (blog, { ilike }) => ilike(blog.title, `%${term}%`),
  });
};

export const addBlog = async (title: string, author: string, url: string) => {
  const newBlog = {
    title,
    author,
    url,
    likes: 0,
  };

  await db.insert(blog).values(newBlog);
};

export const getSingleBlog = async (id: number) => {
  return db.query.blog.findFirst({
    where: eq(blog.id, id),
  });
};

export const likeBlog = async (id: number) => {
  const blog1 = await getSingleBlog(id);

  if (blog1) {
    await db
      .update(blog)
      .set({ likes: blog1.likes + 1 })
      .where(eq(blog.id, id));
  }
};
