// ⚠️ CONFIRM: values marked TODO were not present in anything shared yet.
// Replace them with your real links/details (or send them and I'll fill them in).

export const profile = {
  name: "Mohan Ram",
  headline: "React & MERN Stack Developer",
  secondary: "AI-Assessed Full Stack Developer",
  company: "Colan Infotech Private Limited",
  valueProp:
    "I build scalable, responsive web applications with React, Node.js and MongoDB — and use modern AI-assisted workflows to ship them faster without cutting corners on code quality.",
  location: "India",
  email: "mohanrampbt2002@gmail.com",
  github: "https://github.com/mohanram143",
  linkedin: "https://www.linkedin.com/in/mohan-ram-055342314/",
  resumeUrl: "TODO_RESUME_PDF_URL",
};

export const hasLink = (v: string) => !!v && !v.startsWith("TODO_");

export const about = [
  "I'm a software developer at Colan Infotech Private Limited, working across the React and MERN stack. My day-to-day is building reusable component libraries, wiring interfaces to REST APIs, and turning designs into responsive, production-ready screens.",
  "I care about the parts of a codebase that outlive a sprint: predictable state, readable components, sensible folder structure, and UI that behaves the same on a 13-inch laptop and a mid-range phone.",
  "I also work with AI-assisted development tools as part of my normal workflow — for scaffolding, refactoring, debugging and reviewing — which keeps delivery fast while I stay responsible for the architecture and the final code.",
];

export const experience = [
  {
    company: "Colan Infotech Private Limited",
    role: "React / MERN Stack Developer — AI-Assessed Full Stack Developer",
    period: "Current",
    points: [
      "Develop reusable React components and feature modules for client-facing web applications.",
      "Integrate REST APIs and handle application state, form validation and error handling on the frontend.",
      "Build and consume Node.js/Express endpoints backed by MongoDB for full-stack features.",
      "Implement responsive, cross-browser layouts from design specifications.",
      "Debug and refactor existing code to improve readability and maintainability.",
      "Collaborate with designers and backend developers through Git-based workflows.",
    ],
    stack: ["React.js", "JavaScript (ES6+)", "Node.js", "Express.js", "MongoDB", "REST APIs", "Git"],
  },
];

export const skills = [
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Bootstrap", "Responsive Web Design", "REST API Integration"],
  },
  { title: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { title: "Database", items: ["MongoDB"] },
  { title: "Programming", items: ["JavaScript", "Python"] },
  {
    title: "AI-Assisted Development",
    items: ["AI coding assistants", "AI-assisted refactoring & debugging", "Prompt-driven scaffolding", "API integration workflows"],
  },
  { title: "Tools & Workflow", items: ["Git", "GitHub", "VS Code", "npm", "Chrome DevTools"] },
];

export const services = [
  {
    title: "Frontend Development",
    body: "Modern, responsive interfaces built with React and JavaScript, structured as reusable components.",
  },
  {
    title: "Full Stack Development",
    body: "End-to-end features across the MERN stack — from MongoDB models to the screens that consume them.",
  },
  {
    title: "API Integration",
    body: "REST API integration, data shaping, authentication flows and reliable error handling.",
  },
  {
    title: "Responsive Web Development",
    body: "Mobile-first layouts that hold up across phones, tablets, laptops and large displays.",
  },
  {
    title: "AI-Assisted Development",
    body: "Using AI tooling inside a normal engineering workflow to speed up delivery, reviews and debugging.",
  },
];

// Populated from the old portfolio once the zip is shared.
export const projects: {
  name: string;
  kind: string;
  description: string;
  stack: string[];
  features: string[];
  demo?: string;
  repo?: string;
}[] = [];

export const certifications: { name: string; issuer: string; topic: string; year?: string }[] = [];