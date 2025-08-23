import TiltCard from "./ui/TiltCard";

const projects = [
  { name: "Portfolio Website", description: "Personal website built with React & Tailwind." },
  { name: "Lab Management System", description: "Web app to manage lab equipment and bookings." },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 container mx-auto px-6">
      <h2 className="text-3xl font-bold text-center mb-6">Projects</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <TiltCard key={index}>
            <div className="p-6 bg-muted rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold">{project.name}</h3>
              <p className="text-muted-foreground">{project.description}</p>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
