import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-16">
      <h2 className="mb-6 text-3xl font-bold">Skills</h2>
      <ul className="flex flex-wrap gap-3">
        {skills.map((s) => (
          <li key={s} className="rounded-2xl bg-slate-100 px-4 py-2 font-medium">
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}