import { projects } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-16">
      <h2 className="text-3xl font-bold">
        My <span className="text-[#ff9a1f]">Projects</span>
      </h2>
      projects ddd
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}