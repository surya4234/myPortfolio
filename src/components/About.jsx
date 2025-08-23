export default function About() {
  return (
    <section id="about" className="py-20 container mx-auto px-6" aria-labelledby="about-title">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Visual */}
        <div className="flex justify-center md:justify-end">
          <div
            className="w-64 h-64 rounded-2xl shadow-2xl overflow-hidden bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 transform-gpu hover:scale-105 transition-transform duration-500"
            role="img"
            aria-label="Decorative gradient avatar"
          >
            {/* optional image slot */}
            <div className="w-full h-full bg-[linear-gradient(135deg,#ffffff12,transparent)] flex items-end p-4">
              <div className="bg-white/20 text-white text-sm px-3 py-1 rounded-full backdrop-blur-sm">
                Creative developer
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          <h2 id="about-title" className="text-3xl font-extrabold text-center md:text-left mb-4">
            About Me
          </h2>

          <p className="text-muted-foreground max-w-2xl">
            I&apos;m a software developer focused on building interactive, accessible,
            and visually engaging web applications. I enjoy turning ideas into
            polished user experiences using modern tools and thoughtful design.
          </p>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-600 mb-3">Core skills</h3>
            <ul className="flex flex-wrap gap-2">
              {[
                "React",
                "TypeScript",
                "Tailwind CSS",
                "Node.js",
                "Framer Motion",
                "Next.js",
              ].map((s) => (
                <li
                  key={s}
                  className="bg-gray-100 dark:bg-gray-800 text-sm text-gray-800 dark:text-gray-100 px-3 py-1 rounded-full shadow-sm"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium shadow-md hover:opacity-95 transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-900 transition"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
