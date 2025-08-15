import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Download, Menu, X, ExternalLink, ChevronDown, Sparkles, Phone, Mail, MapPin, Github, Linkedin, Send} from "lucide-react";

// Smooth scroll helper
const useSmoothScroll = () => {
  useEffect(() => {
    const handler = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);
};

const CursorGlow = () => {
  const ref = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (!ref.current) return;
      const x = e.clientX - 150;
      const y = e.clientY - 150;
      ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 h-[300px] w-[300px] rounded-full bg-fuchsia-500/20 blur-3xl mix-blend-screen z-10"
    />
  );
};

const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`scroll-mt-24 min-h-screen py-24 ${className}`}>{children}</section>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-white/90 backdrop-blur">
    <Sparkles className="h-3 w-3" /> {children}
  </span>
);

const GlassCard = ({ children, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className={`rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 backdrop-blur shadow-xl ${className}`}
  >
    {children}
  </motion.div>
);

const Nav = ({ onToggle, open }) => {
  const items = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-xl">
          <a href="#home" className="font-semibold tracking-tight text-white">Naga Surya Charan</a>
          <div className="hidden gap-1 md:flex">
            {items.map((it) => (
              <a key={it.href} href={it.href} className="rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white transition">{it.label}</a>
            ))}
            <a href="#contact" className="group inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-black transition hover:translate-y-[-2px]">Say hi <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></a>
          </div>
          <button onClick={onToggle} className="md:hidden rounded-xl border border-white/20 p-2 text-white/80">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="mx-auto mt-2 max-w-6xl px-4 md:hidden">
            <div className="rounded-2xl border border-white/10 bg-black/60 p-3 backdrop-blur-xl">
              <div className="grid">
                {items.map((it) => (
                  <a key={it.href} href={it.href} className="rounded-xl px-3 py-3 text-white/80 hover:bg-white/10">{it.label}</a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <Section id="home" className="relative grid place-items-center overflow-hidden">
      <motion.div style={{ y }} className="pointer-events-none absolute inset-0 -z-10 select-none">
        <div className="absolute -left-1/3 top-[-10%] h-[60vmax] w-[60vmax] rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute -right-1/3 bottom-[-10%] h-[60vmax] w-[60vmax] rounded-full bg-sky-500/20 blur-3xl" />
      </motion.div>
      <motion.div ref={ref} style={{ scale }} className="mx-auto grid max-w-5xl place-items-center text-center">
        <Badge>AI/ML • Web Development • React</Badge>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">Hi, I'm <span className="bg-gradient-to-r from-fuchsia-400 to-sky-400 bg-clip-text text-transparent">Naga Surya Charan Masimukku</span></motion.h1>
        <p className="mt-4 max-w-2xl text-balance text-white/70">A detail-oriented CS undergraduate aspiring to contribute in AI/ML. Skilled in algorithms, data handling, and model building with a passion for real-world applications.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#projects" className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-black transition hover:translate-y-[-2px]">View Projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></a>
          <a href="#contact" className="rounded-xl border border-white/20 px-5 py-3 text-white/90 hover:bg-white/10">Contact</a>
          <a href="/RenderCV_sb2nov_Theme.pdf" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-white/90 hover:bg-white/10"><Download className="h-4 w-4" /> Resume</a>
        </div>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="mt-16 flex items-center gap-2 text-white/60">Scroll <ChevronDown className="h-4 w-4" /></motion.div>
      </motion.div>
    </Section>
  );
};

const projects = [
  { title: "News Aggregator", desc: "Aggregates news from 20+ sources via APIs and JavaScript with responsive UI, increasing engagement by 40%.", tags: ["JavaScript", "APIs", "Responsive UI"], link: "#", img: "/images/news-aggregator.jpg" },
  { title: "Cervical Cancer Prediction", desc: "ML model predicting cervical cancer risk with 92% accuracy using Random Forest and cross-validation.", tags: ["Python", "Scikit-learn", "Random Forest"], link: "#", img: "/images/cervical-cancer.jpg" },
  { title: "Smart Agriculture Prototype", desc: "An IoT and AI-powered agriculture monitoring system with FPGA-based control for smart irrigation.", tags: ["IoT", "FPGA", "Sensors"], link: "#", img: "/images/smart-agriculture.jpg" }
];

const ProjectCard = ({ p, i }) => (
  <GlassCard className="group relative overflow-hidden">
    <img src={p.img} alt={p.title} className="mb-4 h-40 w-full rounded-xl object-cover" />
    <div className="flex items-start justify-between gap-4">
      <div>
        <h4 className="text-xl font-bold text-white">{p.title}</h4>
        <p className="mt-1 max-w-prose text-white/70">{p.desc}</p>
      </div>
      <a href={p.link} className="rounded-lg border border-white/20 p-2 text-white/80 hover:bg-white/10"><ExternalLink className="h-4 w-4" /></a>
    </div>
    <div className="mt-4 flex flex-wrap gap-2">
      {p.tags.map((t) => (<span key={t} className="rounded-full bg-white/10 px-2 py-1 text-xs text-white/80">{t}</span>))}
    </div>
  </GlassCard>
);

const Projects = () => (
  <Section id="projects">
    <div className="mx-auto max-w-6xl px-4">
      <h2 className="mb-6 text-2xl font-bold text-white">Projects</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((p, i) => (<ProjectCard key={p.title} p={p} i={i} />))}
      </div>
    </div>
  </Section>
);

const About = () => (
  <Section id="about" className="bg-gradient-to-b from-transparent to-white/5">
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 md:grid-cols-2">
      <GlassCard>
        <h2 className="text-2xl font-bold text-white">About Me</h2>
        <p className="mt-3 text-white/70">A detail-oriented and inquisitive computer science undergraduate with a focus on AI/ML. Experienced in algorithms, data handling, and model building. I have led and participated in hackathons, built innovative prototypes, and contributed to open-source projects. My interests span across AI research, full-stack development, and embedded systems.</p>
      </GlassCard>
      <GlassCard>
        <h3 className="text-lg font-semibold text-white">Services</h3>
        <ul className="mt-3 space-y-3 text-white/80">
          <li>• AI/ML model development</li>
          <li>• Full-stack web application development</li>
          <li>• Database design and optimization</li>
          <li>• IoT and embedded systems integration</li>
          <li>• UI/UX design with responsive layouts</li>
        </ul>
      </GlassCard>
    </div>
  </Section>
);

const skills = [
  { name: "Python", level: 90 },
  { name: "Java", level: 85 },
  { name: "HTML/CSS/JavaScript", level: 88 },
  { name: "React.js", level: 85 },
  { name: "MongoDB/SQL", level: 80 },
  { name: "Git/GitHub", level: 85 }
];

const Skills = () => (
  <Section id="skills" className="bg-gradient-to-b from-white/5 to-transparent">
    <div className="mx-auto max-w-6xl px-4">
      <h2 className="mb-6 text-2xl font-bold text-white">Skills</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {skills.map((s, i) => (
          <GlassCard key={s.name}>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">{s.name}</span>
              <span className="text-white/70">{s.level}%</span>
            </div>
            <div className="mt-3 h-2 w-full rounded-full bg-white/10">
              <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.05 }} className="h-full rounded-full bg-gradient-to-r from-fuchsia-400 to-sky-400" />
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  </Section>
);

const Contact = () => (
  <Section id="contact" className="bg-gradient-to-b from-transparent to-white/5">
    <div className="mx-auto max-w-6xl px-4">
      <h2 className="text-3xl font-bold text-center text-white">Get in Touch</h2>
      <p className="mt-2 text-center text-white/70">Have a question or want to work together? Feel free to reach out!</p>
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Contact Info */}
        <GlassCard className="flex flex-col gap-4 justify-center">
          <h3 className="text-xl font-semibold text-white">Contact Information</h3>
          <div className="flex items-center gap-3 text-white/80">
            <Phone className="h-5 w-5 text-teal-400" /> <span>+91 79939 26673</span>
          </div>
          <div className="flex items-center gap-3 text-white/80">
            <Mail className="h-5 w-5 text-teal-400" /> <span>suryacharans.j@gmail.com</span>
          </div>
          <div className="flex items-center gap-3 text-white/80">
            <MapPin className="h-5 w-5 text-teal-400" /> <span>Machilipatnam, India</span>
          </div>
          <div className="mt-4 flex gap-3">
            <a href="https://github.com/suryacharansj" className="rounded-lg border border-white/20 p-2 hover:bg-white/10"><Github className="h-5 w-5"/></a>
            <a href="https://www.linkedin.com/in/surya-charan-59748526a" className="rounded-lg border border-white/20 p-2 hover:bg-white/10"><Linkedin className="h-5 w-5"/></a>
          </div>
        </GlassCard>

        {/* Contact Form */}
        <GlassCard>
          <form className="grid gap-3">
            <input placeholder="Your Name" className="rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/40" />
            <input placeholder="Your Email" type="email" className="rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/40" />
            <input placeholder="Subject" className="rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/40" />
            <textarea placeholder="Your Message" rows={4} className="rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/40" />
            <button type="submit" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-teal-500 px-5 py-3 font-semibold text-white transition hover:bg-teal-400">Send Message <Send className="h-4 w-4 transition group-hover:translate-x-0.5" /></button>
          </form>
        </GlassCard>
      </div>
    </div>
  </Section>
);


const Footer = () => (
  <footer className="border-t border-white/10 py-10 text-center text-white/60">© {new Date().getFullYear()} Naga Surya Charan Masimukku. Built with React + Tailwind + Framer Motion.</footer>
);

export default function PortfolioApp() {
  useSmoothScroll();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onHash = () => setOpen(false);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <div className="relative min-h-screen bg-neutral-950 text-white selection:bg-fuchsia-500">
      <CursorGlow />
      <Nav open={open} onToggle={() => setOpen((s) => !s)} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <style>{`
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar{ width: 10px; height: 10px }
        ::-webkit-scrollbar-thumb{ background: linear-gradient(180deg, #f0abfc66, #38bdf866); border-radius: 9999px }
      `}</style>
    </div>
  );
}
