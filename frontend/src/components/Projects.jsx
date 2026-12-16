import Section from "./Section.jsx";

export default function Projects({ projects }) {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.name}
            className="rounded-sm border border-line bg-surface p-6 transition-colors hover:border-accent"
          >
            <h3 className="font-display text-lg font-medium text-ink">
              {p.name}
            </h3>
            <p className="mt-1 font-mono text-xs text-ink-muted">{p.stack}</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {p.description}
            </p>
            {p.bullets?.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {p.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {p.link && (
              <a href={p.link} target="_blank" rel="noreferrer" className="mt-4 inline-block font-mono text-xs text-accent underline underline-offset-2 hover:text-highlight">
                {p.linkLabel || "View"} &#8599;
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
