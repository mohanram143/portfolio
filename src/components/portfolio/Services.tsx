import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "./SectionHeading";
import { services } from "@/data/profile";

export function Services() {
  return (
    <section id="services" className="border-t border-border py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading index="05 / Capabilities" title="What I do" />
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <div className="h-full bg-surface p-6">
                <p className="font-mono text-[11px] tracking-[0.2em] text-primary">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-base font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}