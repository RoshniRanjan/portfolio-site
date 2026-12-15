export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="border-b border-line py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10 flex items-baseline gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {eyebrow}
          </span>
          <span className="h-px flex-1 bg-line" />
        </div>
        <h2 className="mb-10 font-display text-2xl font-medium text-ink md:text-3xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
