import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "./SectionHeading";
import { skills } from "@/data/profile";

export function Skills() {
  return (
    <section id="skills" className="border-t border-border py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          index="03 / Skills"
          title="Technical skills"
          lead="Technologies I use in day-to-day development work."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={i * 60}>
              <div className="h-full rounded-xl border border-border bg-surface p-6 transition-colors hover:border-primary/50">
                <h3 className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <li key={s} className="rounded-md bg-accent px-2.5 py-1 text-xs text-accent-foreground">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}