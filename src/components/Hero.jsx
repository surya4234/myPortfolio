import { motion } from "framer-motion";
import FloatingBadge from "./ui/FloatingBadge";
import MagneticButton from "./ui/MagneticButton";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
      aria-labelledby="hero-title"
    >
      {/* animated gradient background (falls back to static gradient if no global animation) */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 opacity-90"
        aria-hidden
      />

      <div className="z-10 w-full max-w-4xl mx-auto px-6">
        <div className="bg-white/80 dark:bg-gray-900/70 rounded-2xl shadow-2xl backdrop-blur-md p-10 text-center">
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white"
          >
            Hi, I&apos;m Naga Surya Charan
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-4 text-lg text-gray-700 dark:text-gray-200 max-w-2xl mx-auto"
          >
            Passionate software developer crafting modern, accessible, and delightful web
            experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-8 flex justify-center gap-4"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="inline-block rounded-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium shadow-lg"
              ariaLabel="View projects"
            >
              View Projects
            </MagneticButton>

            <MagneticButton
              as="a"
              href="/resume.pdf"
              className="inline-block rounded-full px-6 py-3 border border-white/40 text-white bg-white/10 hover:bg-white/20 font-medium shadow"
              ariaLabel="Download resume"
            >
              Resume
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Floating badges (decorative) */}
      <FloatingBadge
        className="top-28 left-10"
        text="React"
        ariaLabel="React badge"
        pointerEvents={false}
      />
      <FloatingBadge
        className="bottom-28 right-10"
        text="JavaScript"
        ariaLabel="JavaScript badge"
        pointerEvents={false}
      />
    </section>
  );
}
