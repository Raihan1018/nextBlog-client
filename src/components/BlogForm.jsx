"use client";

import { useState, useEffect } from "react";

export default function BlogForm({ onSuccess, user, blog }) {
  const [title, setTitle] = useState(blog?.title || "");
  const [description, setDescription] = useState(blog?.description || "");
  const [coverImg, setCoverImg] = useState(blog?.cover_img || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Reset form when editing a new blog
  useEffect(() => {
    setTitle(blog?.title || "");
    setDescription(blog?.description || "");
    setCoverImg(blog?.cover_img || "");
  }, [blog]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!user) return alert("You must be logged in!");

    setLoading(true);
    setError("");

    const payload = {
      userId: user.uid,
      name: user.displayName || user.email,
      email: user.email,
      user_img: user.photoURL || "",
      cover_img: coverImg || "",
      title,
      description,
      date: new Date(),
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
        throw new Error(errData.message || "Failed to save blog");
      }

      // Reset form after success
      setTitle("");
      setDescription("");
      setCoverImg("");
      onSuccess(); // refresh blog list
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 space-y-4 bg-white p-4 rounded-lg shadow-md"
    >
      {error && <p className="text-red-500">{error}</p>}

      {/* Title */}
      <input
        type="text"
        placeholder="Blog title"
        className="w-full p-2 border rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      {/* Cover Image */}
      <input
        type="text"
        placeholder="Cover Image URL (optional)"
        className="w-full p-2 border rounded"
        value={coverImg}
        onChange={(e) => setCoverImg(e.target.value)}
      />

      {/* Description */}
      <textarea
        placeholder="Blog description"
        className="w-full p-2 border rounded resize-none"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        disabled={loading}
      >
        {loading ? "Saving..." : blog ? "Update Blog" : "Create Blog"}
      </button>
    </form>
  );
}
