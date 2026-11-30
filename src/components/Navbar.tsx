import { navLinks } from "@/data/portfolio";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-lg font-bold">Full Stack Developer</a>
        <div className="flex gap-5 text-sm font-medium">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-indigo-600">
              {l.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}