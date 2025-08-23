import React, { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

const skills = [
  "JavaScript",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "Python",
  "TypeScript",
  "Framer Motion",
  "Next.js",
];

// color pairs (two colors per gradient) - any two colors per request
const colorPairs = [
  ["#06b6d4", "#7c3aed"], // teal -> violet
  ["#06d6a0", "#118ab2"], // mint -> blue
  ["#ff7a18", "#af002d"], // orange -> deep red
  ["#00c9ff", "#92fe9d"], // cyan -> green
  ["#f7971e", "#ffd200"], // amber -> yellow
  ["#8e2de2", "#4a00e0"], // purple -> deep purple
  ["#3a7bd5", "#00d2ff"], // blue -> light blue
  ["#f953c6", "#b91c1c"], // pink -> red
  ["#00b09b", "#96c93d"], // green -> lime
  ["#ff512f", "#dd2476"], // coral -> magenta
];

function IconGlyph({ label }) {
  const char = label
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("");
  return (
    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-white/16 text-white font-semibold">
      {char}
    </div>
  );
}

function InfoCard({ skill, i }) {
  const percent = 70 + (i % 5) * 5;
  const prog = useMotionValue(0);
  const width = useTransform(prog, (v) => `${v}%`);

  useEffect(() => {
    const controls = animate(prog, percent, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [percent, prog]);

  const [c1, c2] = colorPairs[i % colorPairs.length];
  const gradientStyle = {
    width,
    background: `linear-gradient(90deg, ${c1} 0%, ${c2} 100%)`,
    boxShadow: "inset 0 -6px 12px rgba(0,0,0,0.12)",
    transition: "box-shadow 300ms ease",
  };

  return (
    <motion.article
      initial={{ y: 8, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl p-5 bg-gradient-to-tr from-white/6 to-white/4 dark:from-black/30 dark:to-black/20 border border-white/8 shadow-lg"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`p-2 rounded-md bg-white/6`}
            aria-hidden
            style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
          >
            <IconGlyph label={skill} />
          </div>
          <div>
            <h5 className="text-sm font-semibold truncate text-foreground">{skill}</h5>
            <p className="text-xs text-muted-foreground mt-1">Used in production</p>
          </div>
        </div>

        <div className="w-24 text-right">
          <div className="text-sm font-medium">{percent}%</div>
        </div>
      </div>

      <div
        className="mt-3 h-3 rounded-full bg-gray-200/30 overflow-hidden"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={`${skill} proficiency`}
      >
        <motion.div className="h-3 rounded-full" style={gradientStyle} />
      </div>

    </motion.article>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen py-24 bg-gradient-to-b from-white/60 via-white/30 to-transparent dark:from-black/60"
      aria-labelledby="skills-title"
    >
      <div className="container mx-auto px-6">
        <h2 id="skills-title" className="text-4xl font-extrabold text-center mb-6 text-foreground">
          Skills
        </h2>
        <p className="max-w-2xl mx-auto text-center text-muted-foreground mb-12">
          Info-rich cards with animated, two-color gradient percentage fills.
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <InfoCard key={skill} skill={skill} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
