import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Experience } from "@/components/portfolio/Experience";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Services } from "@/components/portfolio/Services";
import { Certifications, Contact } from "@/components/portfolio/Contact";

const title = "Mohan Ram — React & MERN Stack Developer";
const description =
  "Mohan Ram is a React, MERN stack and AI-assessed full stack developer at Colan Infotech, building scalable, responsive web applications with React, Node.js and MongoDB.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "Mohan Ram, React Developer, React.js Developer, MERN Stack Developer, Full Stack Developer, JavaScript Developer, Node.js Developer, AI-Assessed Full Stack Developer",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Mohan Ram",
          jobTitle: "React / MERN Stack Developer",
          worksFor: { "@type": "Organization", name: "Colan Infotech Private Limited" },
          knowsAbout: ["React.js", "JavaScript", "Node.js", "Express.js", "MongoDB", "REST APIs"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Services />
        <Certifications />
        <Contact />
      </main>
    </div>
  );
}
