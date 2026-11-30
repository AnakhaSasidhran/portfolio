export type Project = {
  title: string;
  desc: string;
  stack: string;
  color: string;
  link: string;
};

export const profile = {
  name: "Anakha_Sasidharan_ ",
  hello: "Hi, I'm Anakha Sasidharan",
  about:
    "A developer from Kerala who builds simple, fast websites with Next.js,Tailwind.",
  email: "anakha@gmail.com",
  github: "https://github.com/anakha",
  linkedin: "https://linkedin.com/in/anakha",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const skills = [
  "TypeScript",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Node.js",
  
  "Git",
];

export const projects: Project[] = [
  { title: "Expense Tracker", desc: "Track daily expenses with charts and monthly reports.", stack: "Next.js, Prisma", color: "bg-yellow-200", link: "#" },
  { title: "Task Board", desc: "Drag and drop kanban board with user login.", stack: "React, Node.js", color: "bg-pink-200", link: "#" },
  { title: "Weather App", desc: "Search any city to see the current weather.", stack: "Next.js, REST API", color: "bg-sky-200", link: "#" },
  { title: "Blog", desc: "A personal blog written in MDX.", stack: "Next.js, MDX", color: "bg-emerald-200", link: "#" },
];