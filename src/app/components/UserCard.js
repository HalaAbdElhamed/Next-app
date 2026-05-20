import Link from "next/link";

export default function UserCard({
  id,
  title,
  author,
  date,
}) {
  return (

    <Link href={`/users/${id}`}>

      <div className="border rounded-lg p-4 shadow-md hover:shadow-xl transition cursor-pointer">

        <h2 className="text-xl font-bold mb-3">
          {title}
        </h2>

        <p className="mb-2">
           {author}
        </p>

        <p>
          {date}
        </p>

      </div>

    </Link>
  );
}