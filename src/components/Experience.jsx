import React from "react";
import { motion } from "framer-motion";

const experiences = [
	{
		role: "Intern - Hospital Training",
		company: "Local Hospital",
		period: "Summer 2024",
		details:
			"Completed hands-on training in patient care workflows, medical record systems, and cross-team communication.",
		tech: ["Clinical workflows", "Team collaboration"],
	},
	{
		role: "Front-end Developer (Freelance)",
		company: "Self-employed",
		period: "2023 — Present",
		details:
			"Built responsive single-page apps with React, Tailwind CSS and Framer Motion focusing on accessibility and performance.",
		tech: ["React", "Tailwind CSS", "Framer Motion"],
	},
];

export default function Experience() {
	return (
		<section
			id="experience"
			className="py-20 container mx-auto px-6"
			aria-labelledby="experience-title"
		>
			<h2
				id="experience-title"
				className="text-3xl font-bold text-center mb-10"
			>
				Experience
			</h2>

			<div className="max-w-4xl mx-auto space-y-6">
				{experiences.map((exp, i) => (
					<motion.article
						key={i}
						initial={{ opacity: 0, y: 12 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.2 }}
						transition={{ duration: 0.45, delay: i * 0.08 }}
						className="p-6 bg-white/90 dark:bg-gray-900/80 rounded-xl shadow-md border border-gray-100 dark:border-gray-800"
					>
						<div className="flex items-start justify-between gap-4">
							<div>
								<h3 className="text-lg font-semibold">{exp.role}</h3>
								<p className="text-sm text-muted-foreground">
									{exp.company}
								</p>
							</div>
							<time className="text-sm text-gray-500">{exp.period}</time>
						</div>

						<p className="mt-3 text-gray-700 dark:text-gray-200">
							{exp.details}
						</p>

						<ul className="mt-4 flex flex-wrap gap-2">
							{exp.tech.map((t) => (
								<li
									key={t}
									className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-700 dark:text-gray-200"
								>
									{t}
								</li>
							))}
						</ul>
					</motion.article>
				))}
			</div>
		</section>
	);
}
