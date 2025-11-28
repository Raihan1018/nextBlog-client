"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function BlogGrid() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchBlogs() {
      try {
        setError("");
        setLoading(true);

        // Fetch from your Express backend (same as BlogsPage)
        const res = await fetch("http://localhost:5050/api/blogs");
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch blogs");
        }
        setBlogs(data.sort((a, b) => new Date(b.date) - new Date(a.date)));
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  const visibleBlogs = blogs.slice(0, 6);

  if (loading) {
    return <p className="mt-8 text-center text-gray-600">Loading blogs...</p>;
  }

  if (error) {
    return <p className="mt-8 text-center text-red-500">{error}</p>;
  }

  if (!blogs.length) {
    return <p className="mt-8 text-center text-gray-600">No blogs found.</p>;
  }

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold mb-4">Latest Blogs</h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleBlogs.map((blog) => (
          <article
            key={blog._id}
            className="bg-white rounded-xl shadow hover:shadow-md transition overflow-hidden flex flex-col"
          >
            <div className="relative h-40 w-full">
              <Image
                src={blog.cover_img || "/default-cover.jpg"}
                alt={blog.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-4 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="relative w-9 h-9 rounded-full overflow-hidden bg-gray-200">
                  {blog.user_img && (
                    <Image
                      src={blog.user_img}
                      alt={blog.name}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold">{blog.name}</p>
                  <p className="text-xs text-gray-500">
                    {blog.date ? new Date(blog.date).toLocaleDateString() : ""}
                  </p>
                </div>
              </div>

              <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                {blog.title}
              </h3>

              <p className="text-sm text-gray-600 line-clamp-3 flex-1">
                {blog.description}
              </p>

              <div className="mt-4">
                <button className="text-sm font-semibold text-blue-600 hover:underline">
                  Read more
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Load more → redirects to full blogs page */}
      <div className="flex justify-center mt-8">
        <Link
          href="/blogs"
          className="px-5 py-2 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-800"
        >
          Load more
        </Link>
      </div>
    </section>
  );
}
