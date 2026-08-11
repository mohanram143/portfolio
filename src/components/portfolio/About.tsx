import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "./SectionHeading";
import { about, profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="border-t border-border py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading index="01 / About" title="A developer who ships maintainable work" />
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_0.7fr]">
          <div className="space-y-5">
            {about.map((p, i) => (
              <Reveal key={i} delay={i * 70}>
                <p className="text-base leading-relaxed text-muted-foreground">{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <dl className="rounded-xl border border-border bg-surface p-6">
              <div className="flex items-center gap-4">
                <img
                  src="/images/mohan-ram.png"
                  alt="Portrait of Mohan Ram"
                  width={64}
                  height={64}
                  loading="lazy"
                  className="size-16 rounded-full border border-border object-cover object-top"
                />
                <div>
                  <p className="font-display text-sm font-semibold">{profile.name}</p>
                  <p className="text-xs text-muted-foreground">{profile.headline}</p>
                </div>
              </div>
              <div className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Currently</dt>
                  <dd className="mt-1">{profile.company}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Focus</dt>
                  <dd className="mt-1">React, MERN stack, AI-assisted development</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Based in</dt>
                  <dd className="mt-1">{profile.location}</dd>
                </div>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}