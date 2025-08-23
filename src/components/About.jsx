export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
      <section
        id="about"
        className="py-20 container mx-auto px-6"
        aria-labelledby="about-title"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Visual */}
          <div className="flex justify-center md:justify-end">
            <div
              className="w-72 h-72 rounded-2xl shadow-2xl overflow-hidden bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 transform-gpu hover:scale-105 transition-transform duration-500"
              role="img"
              aria-label="Decorative gradient avatar"
            >
              <div className="w-full h-full bg-[linear-gradient(135deg,#ffffff12,transparent)] flex items-end p-4">
                <div className="bg-white/20 text-white text-sm px-3 py-1 rounded-full backdrop-blur-sm">
                  Web & AI/ML Developer
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2
              id="about-title"
              className="text-4xl font-extrabold text-center md:text-left mb-6"
            >
              About Me
            </h2>

            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              I&apos;m a developer passionate about both{" "}
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                Web Development
              </span>{" "}
              and{" "}
              <span className="font-semibold text-purple-600 dark:text-purple-400">
                Artificial Intelligence / Machine Learning
              </span>
              . I love building interactive, accessible, and visually engaging
              applications while also exploring the power of AI to solve
              real-world problems.
            </p>

            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              On the{" "}
              <span className="font-semibold">web development side</span>, I
              enjoy crafting responsive frontends, building scalable backends,
              and integrating modern tools to create smooth user experiences.
              My projects often involve technologies like{" "}
              <span className="italic">React, Next.js, Node.js, and Tailwind</span>.
            </p>

            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              On the{" "}
              <span className="font-semibold">AI/ML side</span>, I focus on{" "}
              <span className="italic">deep learning, NLP, and computer vision</span>. 
              I like working on models that enable intelligent decision-making, 
              generative AI systems, and applications that bridge the gap between 
              research and real-world usage.
            </p>

            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              My goal is to combine{" "}
              <span className="font-semibold">design-driven web development</span> 
              with{" "}
              <span className="font-semibold">data-driven AI solutions</span>, 
              creating applications that are both visually appealing and smart.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium shadow-md hover:opacity-95 transition"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-900 transition"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
