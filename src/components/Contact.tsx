import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-16">
      <div className="rounded-3xl bg-slate-900 p-10 text-white sm:p-14">
        <h2 className="text-3xl font-bold sm:text-4xl">Let's work together</h2>
        <a href={`mailto:${profile.email}`} className="mt-4 inline-block text-xl text-indigo-300 hover:underline">
          {profile.email}
        </a>
        <div className="mt-6 flex gap-6">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-indigo-300">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-indigo-300">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}