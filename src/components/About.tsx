import { profile } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-16">
      <h2 className="mb-6 text-3xl font-bold">About</h2>
      <p className="max-w-2xl text-lg text-slate-600">{profile.about}</p>
    </section>
  );
}