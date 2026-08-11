import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "./SectionHeading";
import { experience } from "@/data/profile";

export function Experience() {
  return (
    <section id="experience" className="border-t border-border py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          index="02 / Experience"
          title="Professional experience"
          lead="Roles, responsibilities and the stack behind them."
        />
        <ol className="mt-12 space-y-8 border-l border-border pl-6 sm:pl-8">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.company + i} delay={i * 80} className="relative">
              <span className="absolute top-2 -left-[calc(1.5rem+1px)] size-2.5 -translate-x-1/2 rounded-full bg-primary sm:-left-[calc(2rem+1px)]" />
              <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">{job.company}</h3>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
                    {job.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{job.role}</p>
                <ul className="mt-5 space-y-2.5">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {job.stack.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}