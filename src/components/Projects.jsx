import React from "react";
import TiltCard from "./ui/TiltCard";
import { motion } from "framer-motion";

const projects = [
  {
    name: "Portfolio Website",
    description: "Personal website built with React & Tailwind.",
    tech: ["React", "Tailwind", "Framer Motion"],
    demo: "#home",
    repo: "https://github.com/yourname/portfolio",
    image: "/images/portfolio.png", // 🔹 Add your images here
  },
  {
    name: "Lab Management System",
    description: "Web app to manage lab equipment and bookings.",
    tech: ["React", "Node.js", "MongoDB"],
    demo: "#projects",
    repo: "https://github.com/yourname/lab-management",
    image: "/images/lab.png",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 container mx-auto px-6"
      aria-labelledby="projects-title"
    >
      <h2
        id="projects-title"
        className="text-4xl font-extrabold text-center mb-12 text-gray-900 dark:text-white"
      >
        🚀 Projects
      </h2>

      <motion.div
        className="grid gap-10 md:grid-cols-2"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.12 } },
        }}
      >
        {projects.map((project) => (
          <motion.article
            key={project.name}
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
          >
            <TiltCard className="block h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl shadow-xl bg-white/80 dark:bg-gray-900/70 backdrop-blur-md border border-gray-200/40 dark:border-gray-700/40 transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
                
                {/* Project Image */}
                <div className="relative w-full h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80"></div>
                  <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white">
                    {project.name}
                  </h3>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col justify-between h-[calc(100%-13rem)]">
                  <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <ul
                    className="mt-4 flex flex-wrap gap-2"
                    aria-label={`Technologies used in ${project.name}`}
                  >
                    {project.tech.map((t) => (
                      <li
                        key={t}
                        className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-blue-600/10 to-purple-600/10 text-blue-700 dark:text-purple-300 border border-blue-400/20 dark:border-purple-400/20"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  {/* Buttons */}
                  <div className="mt-6 flex gap-4">
                    <a
                      href={project.demo}
                      className="flex-1 text-center px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium shadow-md hover:opacity-90 transition"
                      aria-label={`View demo of ${project.name}`}
                    >
                      🔗 Live Demo
                    </a>
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                      aria-label={`Open repository for ${project.name}`}
                    >
                      💻 Source
                    </a>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
