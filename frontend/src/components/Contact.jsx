import Section from "./Section.jsx";

export default function Contact({ resume }) {
  const { name, email, phone, links } = resume;
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk">
      <p className="max-w-xl text-sm leading-relaxed text-ink-muted md:text-base">
        I'm open to backend engineering, software testing, and ML-adjacent
        roles. The easiest way to reach me is by email - or ask my AI
        Interview Copilot (bottom-right) anything about my resume.
      </p>
      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm text-ink">
        <a href={`mailto:${email}`} className="hover:text-accent">
          {email}
        </a>
        <a href={`tel:${phone}`} className="hover:text-accent">
          {phone}
        </a>
        <a href={links.github} target="_blank" rel="noreferrer" className="hover:text-accent">
          GitHub
        </a>
        <a href={links.leetcode} target="_blank" rel="noreferrer" className="hover:text-accent">
          LeetCode
        </a>
        <a href={links.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent">
          LinkedIn
        </a>
      </div>
      <p className="mt-16 font-mono text-xs text-ink-muted">
        {name} &middot; built with React &amp; Three.js
      </p>
    </Section>
  );
}
