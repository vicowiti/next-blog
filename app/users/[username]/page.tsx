import { getUserWithBlogs } from "@/app/services/users";
import Link from "next/link";
import { notFound } from "next/navigation";

const UserPage = async ({
  params,
}: {
  params: Promise<{ username: string }>;
}) => {
  const { username } = await params;

  const user = await getUserWithBlogs(username);

  if (!user) {
    notFound();
  }

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Username: {user.username}</p>
      <h3>Notes</h3>
      <ul>
        {user.blog.map((note) => (
          <li key={note.id}>
            {note.title && (
              <strong>
                {note.title} - {note.url}
              </strong>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserPage;
