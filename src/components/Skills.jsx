import React from "react";
import { motion } from "framer-motion";

const skills = [
  "JavaScript",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "Python",
];

const gradients = [
  "from-blue-500 to-indigo-500",
  "from-green-400 to-teal-400",
  "from-purple-500 to-pink-500",
  "from-yellow-400 to-orange-400",
  "from-pink-500 to-red-500",
  "from-cyan-400 to-blue-400",
  "from-slate-600 to-gray-500",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 container mx-auto px-6"
      aria-labelledby="skills-title"
    >
      <h2 id="skills-title" className="text-3xl font-bold text-center mb-8">
        Skills
      </h2>

      <div className="max-w-4xl mx-auto">
        <ul
          role="list"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
        >
          {skills.map((skill, i) => (
            <motion.li
              key={skill}
              role="listitem"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="flex items-center justify-center"
            >
              <div
                className={`w-full text-center px-3 py-3 rounded-xl text-sm font-medium text-white shadow-md transform transition hover:-translate-y-1`}
                title={skill}
                aria-label={skill}
                style={{ backgroundImage: `linear-gradient(135deg,var(--g1),var(--g2))` }}
              >
                {/* apply Tailwind gradient classes via utility element for consistent colors */}
                <span
                  className={`inline-block w-full rounded-xl px-3 py-2 bg-gradient-to-tr ${gradients[i % gradients.length]} bg-clip-padding`}
                >
                  {skill}
                </span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
