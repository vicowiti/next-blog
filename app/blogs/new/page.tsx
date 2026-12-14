import { createBlog } from "@/app/actions/blog";

const New = () => {
  return (
    <div>
      <h1>New Blog</h1>
      <div>
        <form action={createBlog}>
          <div>
            <input type="text" placeholder="Title" name="title" />
          </div>
          <div>
            {" "}
            <input type="text" placeholder="Author" name="author" />
          </div>
          <div>
            <input type="text" placeholder="Url" name="url" />
          </div>

          <button type="submit">Create</button>
        </form>
      </div>
    </div>
  );
};

export default New;
