import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-white/50">
      © {new Date().getFullYear()} {profile.name}. All rights reserved.
    </footer>
  );
}