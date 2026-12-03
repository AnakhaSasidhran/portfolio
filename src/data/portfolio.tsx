export const profile = {
  name: "Anakha Sasidharan",
  firstName: "Anakha ",
  role: "Full Stack Developer (Python)",
  summary:
    "Motivated and project-driven Python Full Stack Developer who builds end-to-end web applications using Python, Django, React, HTML, CSS, Bootstrap, JavaScript and SQL databases.",
  email: "anakhas@750gmail.com",
  // phone: "8157956521",
  location: "Pandalam, Kerala",
  cv: "/Anakha_S.pdf",
};

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "4", label: "Projects" },
  { value: "10", label: "Skills" },
  { value: "3", label: "Languages" },
];

export const services = [
  { icon: "</>", title: "Web Development", desc: "End-to-end web applications built with Python, Django and React." },
  { icon: "⚙", title: "Backend with Django", desc: "Clean views, ORM models and dynamic CRUD functionality." },
  { icon: "◧", title: "Frontend with React", desc: "Interactive user interfaces built with React and JavaScript." },
  { icon: "▤", title: "SQL Databases", desc: "Designing and working with SQL databases for reliable data." },
  { icon: "▭", title: "Responsive Design", desc: "Mobile friendly layouts using HTML, CSS and Bootstrap." },
  { icon: "✓", title: "Problem Solving", desc: "Breaking down problems and shipping working solutions." },
];

export const education = [
  { title: "Full Stack Developer (Python)", place: "Zoople Technologies", period: "Ongoing" },
  { title: "BSc Electronics", place: "Sree Ayyappa College, University of Kerala", period: "Oct 2023 - Mar 2026" },
];

export const skills = [
  "Python", "Django", "HTML", "CSS", "Bootstrap", "JavaScript",
  "SQL Databases", "React", "Problem Solving", "Teamwork", "Communication",
];

export const languages = ["Malayalam", "English", "Tamil"];

export type Project = { title: string; tech: string; points: string[] };

export const projects: Project[] = [
  {
    title: "VillaAgency",
    tech: "Python, Django, HTML, CSS, JavaScript",
    points: [
      "User registration, villa registration and login",
      "Appointment booking and payment features",
      "Admin panel to manage villas and bookings",
    ],
  },
  {
    title: "MediPro",
    tech: "Python, Django, React, HTML, CSS, JavaScript",
    points: [
      "Separate doctor and user registration and login",
      "Booking feature to book doctor appointments",
      "Admin panel to manage doctors and data",
    ],
  },
  {
    title: "Portfolio Website",
    tech: "React, JavaScript",
    points: [
      "Multi-page site with navigation bar",
      "About page with introduction and profile image",
      "Dark themed UI with background image",
    ],
  },
  {
    title: "Login Page",
    tech: "React, JavaScript",
    points: [
      "Username and password fields",
      "Error message for invalid credentials",
      "Dark themed login card",
    ],
  },
];