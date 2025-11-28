"use client";

import { useEffect, useState } from "react";
import BlogForm from "@/components/BlogForm";
import useAuth from "@/hooks/useAuth";
import { CiEdit } from "react-icons/ci";
import { MdOutlineDelete } from "react-icons/md";

export default function BlogsPage() {
  const user = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [editing, setEditing] = useState(null);

  async function loadBlogs() {
    try {
      const res = await fetch("http://localhost:5050/api/blogs", {
        cache: "no-store",
      });
      const data = await res.json();
      setBlogs(data.sort((a, b) => new Date(b.date) - new Date(a.date)));
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadBlogs();
  }, []);

  async function handleDelete(id) {
    if (!user) return alert("You must be logged in!");
    if (!confirm("Are you sure you want to delete this blog?")) return;

    const res = await fetch(`http://localhost:5050/api/blogs/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      const errData = await res.json();
      alert(errData.message || "Failed to delete blog");
    } else {
      loadBlogs();
    }
  }

  function handleEdit(blog) {
    setEditing(blog);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-center">Blogs</h1>

      {user ? (
        <BlogForm user={user} onSuccess={loadBlogs} blog={editing} />
      ) : (
        <p className="text-red-500 text-center mb-4">
          You must log in to post a blog.
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden flex flex-col"
          >
            {blog.cover_img ? (
              <div className="h-40 w-full overflow-hidden">
                <img
                  src={blog.cover_img}
                  alt={blog.title}
                  className="object-cover w-full h-full"
                />
              </div>
            ) : (
              <div className="h-40 w-full bg-gray-200 flex items-center justify-center text-gray-400">
                No Image
              </div>
            )}

            <div className="p-4 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                  {blog.user_img && (
                    <img
                      src={blog.user_img}
                      alt={blog.name}
                      className="object-cover w-full h-full"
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

              <h3 className="font-semibold text-lg mb-2">{blog.title}</h3>
              <p className="text-gray-600 text-sm flex-1">{blog.description}</p>
            </div>

            {/* Edit/Delete buttons */}
            {user && blog.userId === user.uid && (
              <div className="flex justify-end gap-4 p-4 border-t">
                <CiEdit
                  className="cursor-pointer text-2xl text-blue-600 hover:text-blue-800"
                  onClick={() => handleEdit(blog)}
                />
                <MdOutlineDelete
                  className="cursor-pointer text-2xl text-red-600 hover:text-red-800"
                  onClick={() => handleDelete(blog._id)}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
