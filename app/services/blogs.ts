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

let lastId = 1;

export const getBlogs = () => {
  return blogs;
};

export const getFilteredBlogs = (term: string) => {
  return blogs.filter((blog) => blog.title.includes(term));
};

export const addBlog = (title: string, author: string, url: string) => {
  const newBlog = {
    id: ++lastId,
    title,
    author,
    url,
    likes: 0,
  };
  blogs.push(newBlog);
};

export const getSingleBlog = (id: number) => {
  return blogs.find((blog) => blog.id === id);
};

export const likeBlog = (id: number) => {
  const blog = blogs.find((blog) => blog.id === id);
  if (blog) {
    blog.likes += 1;
  }
};
