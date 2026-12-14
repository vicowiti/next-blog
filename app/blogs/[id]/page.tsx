import { addLike } from "@/app/actions/blog";
import { getSingleBlog } from "@/app/services/blogs";
import { notFound } from "next/navigation";

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  const blog = await getSingleBlog(Number(id));

  if (!blog) {
    return notFound();
  }

  return (
    <div>
      <div key={blog.id}>
        <h3>Title :{blog.title}</h3>
        <p>Author: {blog.author}</p>
        <p>Source: {blog.url}</p>
        <p>Likes: {blog.likes}</p>
        <hr />
        <form action={addLike}>
          <input type="hidden" name="blogId" value={blog.id} />
          <button type="submit">Like</button>
        </form>
      </div>
    </div>
  );
};

export default BlogPage;
