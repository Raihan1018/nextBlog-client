"use client";

import { useState, useEffect } from "react";

export default function BlogForm({ user, onSuccess, blog }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [coverImg, setCoverImg] = useState("");

  useEffect(() => {
    if (blog) {
      setTitle(blog.title);
      setDescription(blog.description);
      setCoverImg(blog.cover_img || "");
    }
  }, [blog]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title || !description) return alert("Title & description required");

    const payload = {
      userId: user.uid,
      name: user.displayName || user.email,
      email: user.email,
      user_img: user.photoURL || "",
      cover_img: coverImg,
      title,
      description,
    };

    try {
      const url = blog
        ? `http://localhost:5050/api/blogs/${blog._id}`
        : "http://localhost:5050/api/blogs";

      const method = blog ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Error saving blog");
      }

      // reset form
      setTitle("");
      setDescription("");
      setCoverImg("");

      onSuccess();
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-xl shadow-md flex flex-col gap-3 mb-6"
    >
      <h2 className="text-lg font-semibold">
        {blog ? "Edit Blog" : "Create Blog"}
      </h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border px-3 py-2 rounded"
      />
      <input
        type="text"
        placeholder="Cover Image URL (optional)"
        value={coverImg}
        onChange={(e) => setCoverImg(e.target.value)}
        className="border px-3 py-2 rounded"
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border px-3 py-2 rounded resize-none"
      />
      <button
        type="submit"
        className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900 transition"
      >
        {blog ? "Update Blog" : "Post Blog"}
      </button>
    </form>
  );
}
