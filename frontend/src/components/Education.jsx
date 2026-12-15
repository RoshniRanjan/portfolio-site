import Section from "./Section.jsx";

export default function Education({ education }) {
  return (
    <Section id="education" eyebrow="Education" title="Where I've studied">
      <ol className="space-y-10">
        {education.map((ed) => (
          <li key={ed.degree} className="grid gap-2 md:grid-cols-[180px_1fr] md:gap-8">
            <p className="font-mono text-xs text-ink-muted md:pt-1">{ed.date}</p>
            <div>
              <h3 className="font-display text-xl font-medium text-ink">{ed.degree}</h3>
              <p className="mt-1 text-sm text-accent">{ed.institution}</p>
              {ed.detail && (
                <p className="mt-2 text-sm text-ink-muted md:text-base">{ed.detail}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
