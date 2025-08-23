import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20" role="contentinfo">
      <div className="container mx-auto px-6">
        <div className="w-full rounded-t-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500/80 text-white shadow-inner backdrop-blur-sm px-6 py-6">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-90">
              © {year} Surya Charan. All rights reserved.
            </p>

            <nav aria-label="Footer" className="flex items-center gap-4">
              <a href="#projects" className="text-sm hover:underline">
                Projects
              </a>
              <a href="#contact" className="text-sm hover:underline">
                Contact
              </a>
              <a
                href="/resume.pdf"
                className="text-sm hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
            </nav>

            <div className="text-sm opacity-90 flex items-center gap-2">
              <span aria-hidden className="text-pink-200">♥</span>
              <span className="sr-only">Built with love</span>
              <span>Built with Framer Motion & Tailwind</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
