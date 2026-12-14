import React from "react";
import { getUsers } from "../services/users";
import Link from "next/link";

const Page = async () => {
  const users = await getUsers();
  return (
    <div>
      <section>
        <h1>App Users</h1>
      </section>

      <section>
        {users.map((user) => (
          <Link key={user.id} href={`/users/${user.username}`}>
            {user.name}
          </Link>
        ))}
      </section>
    </div>
  );
};

export default Page;
