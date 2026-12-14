import React from "react";
import { getBlogs, getFilteredBlogs } from "../services/blogs";
import Link from "next/link";
import { searchedBlogs } from "../actions/blog";

const Blogs = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) => {
  const { filter } = await searchParams;
  const blogs = filter ? await getFilteredBlogs(filter) : await getBlogs();
  const ordered = blogs.toSorted((a, b) => b.likes - a.likes);
  return (
    <div>
      <h1>Our Blogs</h1>

      <div>
        <div>
          <form action={searchedBlogs}>
            <input type="text" name="search" placeholder="search blogs" />
            <button type="submit">Search</button>
          </form>
        </div>
        {ordered.map((blog) => (
          <div key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>
              <h3>Title :{blog.title}</h3>
              <p>Author: {blog.author}</p>
              <p>Source: {blog.url}</p>
              <p>Likes: {blog.likes}</p>
              <hr />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
