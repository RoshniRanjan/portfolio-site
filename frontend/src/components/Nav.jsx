const LINKS = [
  ["Education", "#education"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
];

export default function Nav({ name }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-mono text-sm tracking-tight text-ink hover:text-accent transition-colors"
        >
          {name}
        </a>
        <div className="flex items-center gap-7">
        <ul className="hidden gap-7 text-sm text-ink-muted md:flex">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="hover:text-accent transition-colors">
                {label}
              </a>
            </li>
          ))}
        </ul>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-copilot"))}
            className="rounded-full bg-highlight px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-105"
          >
            &#10022; Ask AI
          </button>
        </div>
      </nav>
    </header>
  );
}
