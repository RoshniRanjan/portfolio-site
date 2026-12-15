import ParticleField from "./ParticleField.jsx";

export default function Hero({ resume }) {
  const { name, title, location, summary, links } = resume;

  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <ParticleField className="pointer-events-none absolute inset-0" />
      <div className="relative mx-auto flex max-w-5xl flex-col-reverse items-start gap-10 px-6 pb-20 pt-16 md:flex-row md:items-center md:justify-between md:pb-28 md:pt-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            $ whoami
          </p>
          <h1 className="mt-5 font-display text-4xl font-medium leading-[1.1] text-ink md:text-6xl">
            {name}
          </h1>
          <p className="mt-4 font-mono text-sm text-ink-muted md:text-base">
            {title} &middot; {location}
          </p>
          <p className="mt-6 text-base leading-relaxed text-ink-muted md:text-lg">
            {summary}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Get in touch
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/*
          Profile photo: frontend/public/photo.jpg. To change it, replace that
          file (same name). The photo is cropped to a circle; objectPosition
          keeps the face centred in the crop for a tall portrait photo.
        */}
        <div className="shrink-0">
          <img
            src="/photo.jpg"
            alt={name}
            width={176}
            height={176}
            style={{ objectPosition: "45% 35%" }}
            className="h-32 w-32 rounded-full border border-line object-cover shadow-sm md:h-44 md:w-44"
          />
        </div>
      </div>
    </section>
  );
}
