import { motion } from "framer-motion";
import FloatingBadge from "./ui/FloatingBadge";
import MagneticButton from "./ui/MagneticButton";

export default function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      <div className="text-center space-y-6 z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold"
        >
          Hi, I&apos;M Naga Surya Charan
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-muted-foreground max-w-lg mx-auto"
        >
          Passionate software developer crafting modern web experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex gap-4 justify-center"
        >
          <MagneticButton>
            <a href="#projects" className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium shadow-md">
              View Projects
            </a>
          </MagneticButton>
          <MagneticButton>
            <a href="/resume.pdf" className="border border-primary px-6 py-3 rounded-full font-medium hover:bg-primary hover:text-primary-foreground">
              Resume
            </a>
          </MagneticButton>
        </motion.div>
      </div>

      <FloatingBadge className="top-1/3 left-[20%]" text="React" />
      <FloatingBadge className="top-2/3 right-[20%]" text="JavaScript" />
    </section>
  );
}
