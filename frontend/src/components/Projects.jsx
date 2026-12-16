import Section from "./Section.jsx";

export default function Projects({ projects, github }) {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => {
          // Older entries used a single link/linkLabel; newer ones a links list.
          const links = p.links || (p.link ? [{ label: p.linkLabel || "View", url: p.link }] : []);
          return (
            <article
              key={p.name}
              className="flex flex-col rounded-sm border border-line bg-surface p-6 transition-colors hover:border-accent"
            >
              <h3 className="font-display text-lg font-medium text-ink">{p.name}</h3>
              <p className="mt-1 font-mono text-xs text-ink-muted">{p.stack}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">{p.description}</p>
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
              {links.length > 0 && (
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-sm border border-line px-3 py-1 font-mono text-xs text-accent transition-colors hover:border-accent hover:bg-accent hover:text-white"
                    >
                      {l.label} &#8599;
                    </a>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
      {github && (
        <p className="mt-8 text-sm text-ink-muted">
          See all my code on{" "}
          <a href={github} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-2 hover:text-highlight">
            GitHub &#8599;
          </a>
        </p>
      )}
    </Section>
  );
}
