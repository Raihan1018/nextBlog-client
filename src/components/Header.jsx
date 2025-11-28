"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/app/lib/firebase.init"; // Correct path and correct import name

export default function Header() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Listen to Firebase Auth state
  useEffect(() => {
    // This now works because the 'auth' object is correctly exported and defined.
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  return (
    <header className="border-b">
      <nav className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold">
          NextBlog
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-6 text-sm">
            <li>
              <Link href="/" className="hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:underline">
                About
              </Link>
            </li>
            <li>
              <Link href="/blogs" className="hover:underline">
                Blogs
              </Link>
            </li>
          </ul>

          {/* Auth buttons */}
          <div className="flex items-center gap-3 ml-4">
            {user ? (
              <>
                <span className="text-sm font-medium">
                  Hello, {user.displayName || user.email}
                </span>
                <button
                  onClick={() => signOut(auth)}
                  className="text-sm px-4 py-1.5 rounded-full border hover:bg-gray-100 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm px-4 py-1.5 rounded-full border hover:bg-gray-100 transition"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="text-sm px-4 py-1.5 rounded-full border hover:bg-gray-100 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t">
          <ul className="px-4 py-3 space-y-2 text-sm">
            <li>
              <Link href="/" onClick={() => setOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" onClick={() => setOpen(false)}>
                About
              </Link>
            </li>
            <li>
              <Link href="/blogs" onClick={() => setOpen(false)}>
                Blogs
              </Link>
            </li>
          </ul>
          <div className="px-4 pb-4 flex items-center gap-3">
            {user ? (
              <>
                <span className="flex-1 text-center">
                  {user.displayName || user.email}
                </span>
                <button
                  onClick={() => {
                    signOut(auth);
                    setOpen(false);
                  }}
                  className="flex-1 text-center text-sm px-4 py-1.5 rounded-full border hover:bg-gray-100 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 text-center text-sm px-4 py-1.5 rounded-full border hover:bg-gray-100 transition"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="flex-1 text-center text-sm px-4 py-1.5 rounded-full bg-black text-white hover:bg-gray-900 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
