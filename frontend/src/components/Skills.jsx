import Section from "./Section.jsx";

const GROUP_LABELS = {
  languages: "Programming Languages",
  frameworks: "Frameworks & Libraries",
  databases: "Databases",
  operatingSystems: "Operating Systems",
  tools: "Tools",
  testing: "Testing",
  coreConcepts: "Core Concepts",
};

export default function Skills({ skills }) {
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with">
      <div className="grid gap-8 md:grid-cols-2">
        {Object.entries(skills).map(([key, items]) => (
          <div key={key}>
            <h3 className="font-mono text-xs uppercase tracking-wide text-ink-muted">
              {GROUP_LABELS[key] || key}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="rounded-sm border border-line bg-accent-tint px-3 py-1 text-sm text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
