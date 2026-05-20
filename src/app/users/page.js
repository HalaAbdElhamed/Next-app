import UserCard from "../components/UserCard";

async function getPosts() {

  const res = await fetch(
    "https://api.vercel.app/blog"
  );

  return res.json();
}

export default async function Users() {

   const posts = await getPosts();
// const res = await fetch(
//    "https://api.vercel.app/blog"
//   );

// const posts = await res.json();
  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        Blog Posts
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {posts.map((post) => (

          <UserCard id={post.id}
            key={post.id}
            title={post.title}
            author={post.author}
            date={post.date}
          />

        ))}

      </div>

    </div>
  );
}