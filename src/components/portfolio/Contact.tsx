import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { certifications, hasLink, profile } from "@/data/profile";

export function Certifications() {
  if (certifications.length === 0) return null;
  return (
    <section id="certifications" className="border-t border-border py-20 sm:py-28">
      <div className="section-shell">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.28em] text-primary uppercase">06 / Certifications</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Certifications</h2>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal as="li" key={c.name} delay={i * 60}>
              <div className="h-full rounded-xl border border-border bg-surface p-5">
                <h3 className="text-sm font-semibold">{c.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{c.issuer}</p>
                <p className="mt-3 font-mono text-[11px] tracking-[0.18em] text-primary uppercase">
                  {c.topic}
                  {c.year ? ` · ${c.year}` : ""}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="section-shell relative">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.28em] text-primary uppercase">07 / Contact</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">Let's build something</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Open to React and MERN stack work, product engineering roles and collaborations. The fastest
            way to reach me is email.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-10">
          <div className="flex flex-wrap items-center gap-3">
            {hasLink(profile.email) ? (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <Mail className="size-4" /> {profile.email}
              </a>
            ) : null}
            {hasLink(profile.linkedin) ? (
              <a href={profile.linkedin} className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-5 text-sm font-medium transition-colors hover:bg-accent">
                <Linkedin className="size-4" /> LinkedIn
              </a>
            ) : null}
            {hasLink(profile.github) ? (
              <a href={profile.github} className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-5 text-sm font-medium transition-colors hover:bg-accent">
                <Github className="size-4" /> GitHub
              </a>
            ) : null}
          </div>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4" /> {profile.location}
          </p>
        </Reveal>
      </div>

      <footer className="section-shell relative mt-20 border-t border-border pt-8">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name} — {profile.headline}
        </p>
      </footer>
    </section>
  );
}