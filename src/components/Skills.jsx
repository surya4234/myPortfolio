const skills = ["JavaScript", "React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Python"];

export default function Skills() {
  return (
    <section id="skills" className="py-20 container mx-auto px-6">
      <h2 className="text-3xl font-bold text-center mb-6">Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {skills.map((skill) => (
          <div key={skill} className="p-4 bg-muted rounded-lg shadow">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
