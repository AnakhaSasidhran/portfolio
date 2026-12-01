import { profile } from "@/data/portfolio";

export default function Contact() {
  const items = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    // { label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
    { label: "Location", value: profile.location, href: undefined },
  ];
  return (
    <section id="contact" className="scroll-mt-20 py-16">
      <div className="rounded-2xl border border-[#ff9a1f]/30 bg-[#ff9a1f]/10 p-8 sm:p-12">
        <h2 className="text-3xl font-bold">
          Get In <span className="text-[#ff9a1f]">Touch</span>
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {items.map((i) => (
            <div key={i.label}>
              <p className="text-sm text-white/60">{i.label}</p>
              {i.href ? (
                <a href={i.href} className="font-medium hover:text-[#ff9a1f]">{i.value}</a>
              ) : (
                <p className="font-medium">{i.value}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}