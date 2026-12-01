import Image from "next/image";
import { profile, stats } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
      <div>
        <h1 className="text-4xl font-extrabold sm:text-6xl">
          Hi, I&apos;m <span className="text-[#ff9a1f]">{profile.firstName}</span> 👋
        </h1>
        <p className="mt-3 text-lg font-medium text-white/90">{profile.role}</p>
        <p className="mt-4 max-w-lg text-white/60">{profile.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="rounded-lg bg-[#ff9a1f] px-6 py-3 font-semibold text-black hover:bg-[#ffb04d]">
            Contact Me
          </a>
          <a href={profile.cv} download className="rounded-lg border border-[#ff9a1f] px-6 py-3 font-semibold text-[#ff9a1f] hover:bg-[#ff9a1f]/10">
            Download CV
          </a>
        </div>
        <div className="mt-10 flex gap-10">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-bold text-[#ff9a1f]">{s.value}</p>
              <p className="text-sm text-white/60">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center">
        <div className="relative h-72 w-72 overflow-hidden rounded-[42%_58%_55%_45%/50%_45%_55%_50%] bg-gradient-to-br from-[#ff9a1f] to-[#c2410c] sm:h-96 sm:w-96">
          <Image src="/photo.jpg" alt="Anakha S" fill priority className="object-cover object-top" />
        </div>
      </div>
    </section>
  );
}