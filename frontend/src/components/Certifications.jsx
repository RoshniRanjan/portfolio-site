import Section from "./Section.jsx";

export default function Certifications({ certifications }) {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications & Achievements"
      title="Beyond the day job"
    >
      <ul className="space-y-4">
        {certifications.map((cert, i) => {
          const c = typeof cert === "string" ? { text: cert } : cert;
          return (
          <li key={i} className="flex gap-3 border-b border-line pb-4 text-sm text-ink-muted last:border-none md:text-base">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-highlight" />
            <span>
              {c.text}
              {c.link && (
                <>
                  {" "}
                  <a href={c.link} target="_blank" rel="noreferrer" className="whitespace-nowrap text-accent underline underline-offset-2 hover:text-highlight">
                    View &#8599;
                  </a>
                </>
              )}
            </span>
          </li>
          );
        })}
      </ul>
    </Section>
  );
}
