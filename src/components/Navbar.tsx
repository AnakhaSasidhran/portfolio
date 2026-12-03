import { navLinks, profile } from "@/data/portfolio";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-[#1a0d08]/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-lg font-bold text-[#ff9a1f]">{profile.name}</a>
        <div className="hidden gap-6 text-sm text-white/70 md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white">{l.label}</a>
          ))}
        </div>
        <a href="#contact" className="rounded-full bg-[#ff9a1f] px-4 py-2 text-sm font-semibold text-black hover:bg-[#ffb04d]">
          Let&apos;s Talk
        </a>
      </nav>
    </header>
  );
}