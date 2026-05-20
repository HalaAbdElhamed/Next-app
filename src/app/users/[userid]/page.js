async function getPost(id) {
  const res = await fetch(
    `https://api.vercel.app/blog/${id}`
  );

  return res.json();
}

export default async function PostDetails({ params }) {

  const { id } = params;

  console.log(id);

  const post = await getPost(id);

  return (
    <div className="max-w-2xl mx-auto border rounded-lg p-6 shadow-md">

      <h1 className="text-3xl font-bold mb-4">
        {post.title}
      </h1>

      <p className="mb-3 text-gray-600">
        {post.author}
      </p>

      <p className="mb-3 text-gray-600">
        {post.date}
      </p>

      <p className="leading-7">
        {post.content}
      </p>

    </div>
  );
}