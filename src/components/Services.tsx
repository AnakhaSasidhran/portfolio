import { services } from "@/data/portfolio";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-16">
      <h2 className="text-center text-3xl font-bold">
        My <span className="text-[#ff9a1f]">Services</span>
      </h2>
      <p className="mt-2 text-center text-white/60">What I can build for you</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <div key={s.title} className="rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-[#ff9a1f]/60">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ff9a1f]/20 font-bold text-[#ff9a1f]">
              {s.icon}
            </div>
            <h3 className="mt-4 font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-white/60">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}