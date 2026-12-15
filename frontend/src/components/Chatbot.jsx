import { useEffect, useRef, useState } from "react";

// Same-origin by default (works locally via the Vite proxy and in production
// when the backend serves the site). Set VITE_API_URL only if the backend is
// hosted on a different domain than the frontend.
const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "") + "/api/chat";

const SUGGESTIONS = [
  "What did she work on at C-DAC?",
  "What is she studying now?",
  "What's her tech stack?",
];

export default function Chatbot({ name }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Hi, I'm ${name}'s interview copilot. Ask me about her experience, projects, or skills.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  async function send(text) {
    const question = text.trim();
    if (!question || loading) return;

    const nextMessages = [...messages, { role: "user", content: question }];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        // The backend sends a readable reason (e.g. missing API key).
        throw new Error(data.error || `Server responded with ${res.status}`);
      }

      setMessages([...nextMessages, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Couldn't reach the assistant backend. Make sure the server is running (see README)."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 flex h-[28rem] w-80 flex-col overflow-hidden rounded-md border border-line bg-surface shadow-xl sm:w-96">
          <div className="flex items-center justify-between border-b border-line bg-accent px-4 py-3">
            <p className="font-mono text-xs uppercase tracking-wide text-white">
              Interview Copilot
            </p>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-white/80 hover:text-white"
            >
              &times;
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "user"
                    ? "ml-auto max-w-[85%] rounded-sm bg-accent px-3 py-2 text-sm text-white"
                    : "mr-auto max-w-[85%] rounded-sm bg-accent-tint px-3 py-2 text-sm text-ink"
                }
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="mr-auto max-w-[85%] rounded-sm bg-accent-tint px-3 py-2 text-sm text-ink-muted">
                Thinking&hellip;
              </div>
            )}
            {error && (
              <div className="rounded-sm border border-highlight/40 bg-highlight/10 px-3 py-2 text-xs text-ink-muted">
                {error}
              </div>
            )}
          </div>

          {messages.length < 2 && (
            <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-line px-3 py-1 text-xs text-ink-muted hover:border-accent hover:text-accent"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex gap-2 border-t border-line p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about the resume..."
              className="flex-1 rounded-sm border border-line bg-bg px-3 py-2 text-sm text-ink outline-none focus-visible:border-accent"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-sm bg-accent px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-lg transition-transform hover:scale-105"
        aria-label={open ? "Close interview copilot" : "Open interview copilot"}
      >
        {open ? "\u2715" : "\u2318"}
      </button>
    </div>
  );
}
