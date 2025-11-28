import Header from "@/components/Header";
import "./globals.css";

export const metadata = {
  title: "NextBlog",
  description: "Full Stack App with Next.js + Express + MongoDB",
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning fixes the mismatch caused by browser extensions
    <html suppressHydrationWarning>
      <body className="min-h-screen bg-gray-100">
        <Header />
        <main className="max-w-5xl mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
