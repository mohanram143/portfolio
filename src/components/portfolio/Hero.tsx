import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { hasLink, profile } from "@/data/profile";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="section-shell relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-primary" />
              {profile.company}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-6xl">
              {profile.name}
              <span className="mt-3 block text-2xl text-muted-foreground sm:text-3xl">
                {profile.headline}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-4 font-mono text-xs tracking-[0.2em] text-primary uppercase">
              {profile.secondary}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.valueProp}
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                View Projects <ArrowUpRight className="size-4" />
              </a>
              {hasLink(profile.resumeUrl) ? (
                <a
                  href={profile.resumeUrl}
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-5 text-sm font-medium transition-colors hover:bg-accent"
                >
                  <Download className="size-4" /> Download Resume
                </a>
              ) : null}
              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-5 text-sm font-medium transition-colors hover:bg-accent"
              >
                Contact Me
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-8 flex items-center gap-4">
              {hasLink(profile.github) ? (
                <a href={profile.github} aria-label="GitHub" className="text-muted-foreground transition-colors hover:text-foreground">
                  <Github className="size-5" />
                </a>
              ) : null}
              {hasLink(profile.linkedin) ? (
                <a href={profile.linkedin} aria-label="LinkedIn" className="text-muted-foreground transition-colors hover:text-foreground">
                  <Linkedin className="size-5" />
                </a>
              ) : null}
              {hasLink(profile.email) ? (
                <a href={`mailto:${profile.email}`} aria-label="Email" className="text-muted-foreground transition-colors hover:text-foreground">
                  <Mail className="size-5" />
                </a>
              ) : null}
            </div>
          </Reveal>
        </div>

        <Reveal delay={160} className="justify-self-center lg:justify-self-end">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-2xl border border-border"
              style={{ boxShadow: "var(--shadow-card)" }}
            />
            <img
              src="/images/mohan-ram.png"
              alt="Mohan Ram, React and MERN stack developer"
              width={420}
              height={520}
              loading="eager"
              className="relative w-[260px] rounded-xl border border-border bg-surface object-cover object-top sm:w-[320px] lg:w-[360px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}