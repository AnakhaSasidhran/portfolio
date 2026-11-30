import type { Project } from "@/data/portfolio";

export default function ProjectCard({ title, desc, stack, color, link }: Project) {
  return (
    <a href={link} className={`${color} rounded-3xl p-8 transition hover:-translate-y-1`}>
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="mt-3 text-slate-700">{desc}</p>
      <p className="mt-6 text-sm font-semibold">{stack}</p>
    </a>
  );
}