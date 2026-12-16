import Section from "./Section.jsx";

export default function Experience({ experience }) {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="space-y-12">
        {experience.map((job) => (
          <li key={job.company} className="grid gap-2 md:grid-cols-[180px_1fr] md:gap-8">
            <p className="font-mono text-xs text-ink-muted md:pt-1">{job.date}</p>
            <div>
              <h3 className="font-display text-xl font-medium text-ink">
                {job.role}
              </h3>
              <p className="mt-1 text-sm text-accent">
                {job.company}
                {job.link && (
                  <>
                    {" · "}
                    <a href={job.link} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-highlight">
                      {job.linkLabel || "Link"} &#8599;
                    </a>
                  </>
                )}
              </p>
              <ul className="mt-4 space-y-2">
                {job.bullets.map((b, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm leading-relaxed text-ink-muted md:text-base"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
