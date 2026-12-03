import type { Project } from "@/data/portfolio";

export default function ProjectCard({ title, tech, points }: Project) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-[#ff9a1f]/60">
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-1 text-sm text-[#ff9a1f]">{tech}</p>
      <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-white/65">
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
}