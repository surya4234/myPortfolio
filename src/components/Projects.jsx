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
	},
	{
		name: "Lab Management System",
		description: "Web app to manage lab equipment and bookings.",
		tech: ["React", "Node.js", "MongoDB"],
		demo: "#projects",
		repo: "https://github.com/yourname/lab-management",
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
				className="text-3xl font-bold text-center mb-8"
			>
				Projects
			</h2>

			<motion.div
				className="grid gap-6 md:grid-cols-2"
				initial="hidden"
				whileInView="show"
				viewport={{ once: true, amount: 0.15 }}
				variants={{
					hidden: {},
					show: { transition: { staggerChildren: 0.08 } },
				}}
			>
				{projects.map((project, index) => (
					<motion.article
						key={project.name}
						variants={{
							hidden: { opacity: 0, y: 12 },
							show: { opacity: 1, y: 0 },
						}}
					>
						<TiltCard className="block">
							<div className="p-6 bg-white/90 dark:bg-gray-900/80 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800">
								<div className="flex items-start justify-between gap-4">
									<div>
										<h3 className="text-xl font-semibold">
											{project.name}
										</h3>
										<p className="text-sm text-muted-foreground mt-1">
											{project.description}
										</p>
									</div>

									<div className="flex flex-col items-end gap-2">
										<span className="text-xs text-gray-500">
											{/* place for period or badge if needed */}
										</span>
										<div className="flex gap-2">
											<a
												href={project.demo}
												className="inline-flex items-center px-3 py-1.5 rounded-md bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm shadow-sm hover:opacity-95"
												aria-label={`View demo of ${project.name}`}
											>
												View
											</a>
											<a
												href={project.repo}
												target="_blank"
												rel="noopener noreferrer"
												className="inline-flex items-center px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
												aria-label={`Open repository for ${project.name}`}
											>
												Source
											</a>
										</div>
									</div>
								</div>

								<ul
									className="mt-4 flex flex-wrap gap-2"
									aria-label={`Technologies used in ${project.name}`}
								>
									{project.tech.map((t) => (
										<li
											key={t}
											className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-700 dark:text-gray-200"
										>
											{t}
										</li>
									))}
								</ul>
							</div>
						</TiltCard>
					</motion.article>
				))}
			</motion.div>
		</section>
	);
}
