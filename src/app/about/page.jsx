export default function AboutPage() {
  return (
    <div className="py-10 space-y-10">
      {/* Top section */}
      <section className="grid gap-8 md:grid-cols-2 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            About This Blog App
          </h1>
          <p className="text-gray-600 text-sm md:text-base mb-4">
            This blog application is a full stack project built using{" "}
            <span className="font-semibold">Next.js</span> on the frontend and{" "}
            <span className="font-semibold">Express + MongoDB</span> on the backend.
            It demonstrates routing, authentication-ready structure, reusable
            components, and API-driven data.
          </p>
          <p className="text-gray-600 text-sm md:text-base">
            The goal is to create a clean, modern, and responsive UI where users
            can explore blogs, view details, and eventually manage content once
            authentication and CRUD features are fully integrated.
          </p>
        </div>

        {/* Card on the right */}
        <div className="bg-white rounded-2xl shadow p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-4">Project Highlights</h2>
          <ul className="space-y-3 text-sm text-gray-700">
            <li>• Next.js App Router with modern file-based routing</li>
            <li>• Reusable components like header, slider, and blog cards</li>
            <li>• Blog data powered by JSON / API (ready for MongoDB)</li>
            <li>• Responsive layout with Tailwind CSS</li>
            <li>• Architecture prepared for JWT-based authentication</li>
          </ul>
        </div>
      </section>

      {/* Tech stack section */}
      <section className="bg-white rounded-2xl shadow p-6 md:p-8">
        <h2 className="text-2xl font-semibold mb-4">Tech Stack</h2>
        <div className="grid gap-6 md:grid-cols-3 text-sm">
          <div>
            <h3 className="font-semibold mb-2">Frontend</h3>
            <ul className="space-y-1 text-gray-600">
              <li>Next.js (App Router)</li>
              <li>React Components</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Backend</h3>
            <ul className="space-y-1 text-gray-600">
              <li>Express.js (Node.js)</li>
              <li>REST API structure</li>
              <li>JWT-ready middleware (planned)</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Database & Other</h3>
            <ul className="space-y-1 text-gray-600">
              <li>MongoDB (via Mongoose / API)</li>
              <li>JSON-based blog seeding</li>
              <li>Responsive & mobile-friendly UI</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Future plans */}
      <section className="rounded-2xl border border-dashed border-gray-300 p-6 md:p-8">
        <h2 className="text-2xl font-semibold mb-3">Future Improvements</h2>
        <p className="text-sm text-gray-600 mb-4">
          This project is designed to grow. Some planned features include:
        </p>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>• User registration and login with JWT authentication</li>
          <li>• Private blog management dashboard</li>
          <li>• Creating, editing, and deleting blog posts</li>
          <li>• Comments, categories, and search functionality</li>
        </ul>
      </section>
    </div>
  );
}
