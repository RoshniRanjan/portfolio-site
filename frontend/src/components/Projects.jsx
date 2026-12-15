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
          </article>
        ))}
      </div>
    </Section>
  );
}
