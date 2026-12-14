"use server";

import { revalidatePath } from "next/cache";
import { addBlog, getFilteredBlogs, likeBlog } from "../services/blogs";
import { redirect } from "next/navigation";

export const createBlog = async (formData: FormData) => {
  const title = formData.get("title")?.toString() || "";
  const author = formData.get("author")?.toString() || "";
  const url = formData.get("url")?.toString() || "";
  await addBlog(title, author, url);
  revalidatePath("/blogs");
  redirect("/blogs");
};
export const searchedBlogs = async (formData: FormData) => {
  const searchTerm = formData.get("search")?.toString() || "";
  await getFilteredBlogs(searchTerm);

  redirect(`/blogs?filter=${encodeURIComponent(searchTerm)}`);
};

export const addLike = async (formData: FormData) => {
  const id = formData.get("blogId")?.toString() || "";
  await likeBlog(Number(id));
  revalidatePath(`/blogs/${id}`);
  revalidatePath("/blogs");
  redirect(`/blogs/${id}`);
};
