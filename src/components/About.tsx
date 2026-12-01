import { education, languages, profile } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-16">
      <h2 className="text-3xl font-bold">
        About <span className="text-[#ff9a1f]">Me</span>
      </h2>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div>
          <p className="text-white/70">{profile.summary}</p>
          <p className="mt-4 text-white/70">
            Applying the technologies learned at Zoople Technologies to build reliable web solutions.
          </p>
          <p className="mt-6 text-sm text-white/60">
            Languages: <span className="text-white">{languages.join(", ")}</span>
          </p>
        </div>
        <div className="space-y-4">
          {education.map((e) => (
            <div key={e.title} className="rounded-xl border-l-4 border-[#ff9a1f] bg-white/5 p-5">
              <p className="text-sm text-[#ff9a1f]">{e.period}</p>
              <h3 className="font-semibold">{e.title}</h3>
              <p className="text-sm text-white/60">{e.place}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}