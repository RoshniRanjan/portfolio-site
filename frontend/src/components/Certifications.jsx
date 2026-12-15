import Section from "./Section.jsx";

export default function Certifications({ certifications }) {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications & Achievements"
      title="Beyond the day job"
    >
      <ul className="space-y-4">
        {certifications.map((c, i) => (
          <li key={i} className="flex gap-3 border-b border-line pb-4 text-sm text-ink-muted last:border-none md:text-base">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-highlight" />
            <span>{c}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
