import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-16">
      <h2 className="text-3xl font-bold">
        My <span className="text-[#ff9a1f]">Skills</span>
      </h2>
      <ul className="mt-8 flex flex-wrap gap-3">
        {skills.map((s) => (
          <li key={s} className="rounded-full border border-[#ff9a1f]/40 bg-[#ff9a1f]/10 px-4 py-2 text-sm text-[#ffc47a]">
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}