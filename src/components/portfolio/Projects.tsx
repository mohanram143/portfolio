import { ArrowUpRight, Github } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "./SectionHeading";
import { projects } from "@/data/profile";

export function Projects() {
  return (
    <section id="projects" className="border-t border-border py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          index="04 / Projects"
          title="Featured projects"
          lead="Real applications, the problems they solve and the stack behind each one."
        />

        {projects.length === 0 ? (
          <Reveal className="mt-12">
            <div className="rounded-xl border border-dashed border-border bg-surface p-8">
              <h3 className="text-lg font-semibold">Projects are being added</h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Project entries are populated from verified sources only — no invented names, links or
                metrics. Share the old portfolio archive (project screenshots, descriptions, GitHub and
                live URLs) and each project will appear here with its screenshot, tech stack, key
                features and links.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal as="article" key={p.name} delay={i * 70}>
                <div className="group h-full overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-primary/50">
                  <div className="flex items-start justify-between gap-4 p-6">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
                        {p.kind}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold">{p.name}</h3>
                    </div>
                    <div className="flex gap-2">
                      {p.repo ? (
                        <a href={p.repo} aria-label={`${p.name} on GitHub`} className="text-muted-foreground hover:text-foreground">
                          <Github className="size-5" />
                        </a>
                      ) : null}
                      {p.demo ? (
                        <a href={p.demo} aria-label={`${p.name} live demo`} className="text-muted-foreground hover:text-foreground">
                          <ArrowUpRight className="size-5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                    <ul className="mt-5 space-y-2">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-3 text-sm text-muted-foreground">
                          <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <li key={t} className="rounded-md border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}