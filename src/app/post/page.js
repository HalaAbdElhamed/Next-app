"use client";

import React, { useEffect, useState } from "react";

function PostUi() {
  const [posts, setPosts] = useState([]);

  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editImage, setEditImage] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // GET
  async function getData() {
    const res = await fetch("/posts");
    const data = await res.json();

    const updatedData = data.map((post) => ({
      ...post,
      description: "This is a beautiful post description.",
    }));

    setPosts(updatedData);
  }

  useEffect(() => {
    getData();
  }, []);

  // POST
  // async function addPost() {
  //   const newPost = {
  //     id: Date.now(),
  //     title,
  //     image, // ✅ تم التعديل هنا
  //     description,
  //   };

  //   setPosts([newPost, ...posts]);

  //   setTitle("");
  //   setImage("");
  //   setDescription("");
  // }
  async function addPost() {
  if (!title || !image || !description) {
    setError("all requred");
    return;
  }

  setError("");

  const newPost = {
    id: Date.now(),
    title,
    image,
    description,
  };

  setPosts([newPost, ...posts]);

  setTitle("");
  setImage("");
  setDescription("");
}

  // DELETE
  async function deletePost(id) {
    const filteredPosts = posts.filter((post) => post.id !== id);
    setPosts(filteredPosts);
  }

  // PUT
  async function updatePost() {
    const updatedPosts = posts.map((post) => {
      if (post.id === editId) {
        return {
          ...post,
          title: editTitle,
          image: editImage,
          description: editDescription,
        };
      }
      return post;
    });

    setPosts(updatedPosts);

    setEditId(null);
    setEditTitle("");
    setEditImage("");
    setEditDescription("");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-blue-600 mb-10">
          Posts Dashboard
        </h1>
{error && (
  <p className="text-red-500 mb-3">
    {error}
  </p>
)}
        {/* Add Post */}
        <div className="bg-white p-6 rounded-2xl shadow-lg mb-10">
          <h2 className="text-2xl font-semibold mb-5">
            Add New Post
          </h2>

          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Post Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <textarea
              placeholder="Post Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border p-3 rounded-xl h-32"
            />

            <button
              onClick={addPost}
              className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl"
            >
              Add Post
            </button>
          </div>
        </div>

        {/* Posts */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg"
            >
              {/* IMAGE */}
              <img
                src={post.image}   // ✅ التعديل هنا
                alt={post.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-5">
                {editId === post.id ? (
                  <div className="flex flex-col gap-3">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="border p-2 rounded-lg"
                    />

                    <input
                      type="text"
                      value={editImage}
                      onChange={(e) => setEditImage(e.target.value)}
                      className="border p-2 rounded-lg"
                    />

                    <textarea
                      value={editDescription}
                      onChange={(e) =>
                        setEditDescription(e.target.value)
                      }
                      className="border p-2 rounded-lg"
                    />

                    <button
                      onClick={updatePost}
                      className="bg-green-600 text-white p-2 rounded-lg"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold mb-3">
                      {post.title}
                    </h2>

                    <p className="text-gray-600 mb-4">
                      {post.description}
                    </p>

                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setEditId(post.id);
                          setEditTitle(post.title);
                          setEditImage(post.image); // ✅ التعديل هنا
                          setEditDescription(post.description);
                        }}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deletePost(post.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PostUi;