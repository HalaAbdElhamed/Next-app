import { posts } from "./data";
import { v4 as uuidv4 } from "uuid";

// GET
export function GET() {
  return Response.json(posts);
}

// POST
export async function POST(req) {
  const post = await req.json();

  const newPost = {
    id: uuidv4(),
    title: post.title,
    image: post.image,
    description: post.description,
  };

  posts.push(newPost);

  return Response.json(posts);
}

// PUT
export async function PUT(req) {
  const updatedPost = await req.json();

  const index = posts.findIndex(
    (post) => post.id === updatedPost.id
  );

  if (index !== -1) {
    posts[index].title = updatedPost.title;

    posts[index].image = updatedPost.image;

    posts[index].description =
      updatedPost.description;
  }

  return Response.json(posts);
}

// DELETE
export async function DELETE(req) {
  const deletedPost = await req.json();

  const index = posts.findIndex(
    (post) => post.id === deletedPost.id
  );

  if (index !== -1) {
    posts.splice(index, 1);
  }

  return Response.json(posts);
}