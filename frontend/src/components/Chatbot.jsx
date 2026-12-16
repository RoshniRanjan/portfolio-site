import { useEffect, useRef, useState } from "react";

// Same-origin by default (works locally via the Vite proxy and in production
// when the backend serves the site). Set VITE_API_URL only if the backend is
// hosted on a different domain than the frontend.
const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "") + "/api/chat";

const SUGGESTIONS = [
  "What is she studying now?",
  "What does she do at C-DAC?",
  "Tell me about the NLAMS project.",
  "What's her tech stack?",
];

export default function Chatbot({ name }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Hi! I'm ${name}'s AI Interview Copilot. Ask me anything about her education, experience, projects, or skills - or tap a question below.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [teaser, setTeaser] = useState(false);
  const scrollRef = useRef(null);

  // Other buttons on the page (hero, nav) open the chat via this event.
  useEffect(() => {
    const openChat = () => {
      setOpen(true);
      setTeaser(false);
    };
    window.addEventListener("open-copilot", openChat);
    return () => window.removeEventListener("open-copilot", openChat);
  }, []);

  // Greet visitors with a short bubble so interviewers notice the copilot.
  useEffect(() => {
    const t = setTimeout(() => setTeaser(true), 2500);
    return () => clearTimeout(t);
  }, []);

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
        <div className="mb-3 flex h-[min(36rem,calc(100vh-8rem))] w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-2xl sm:w-[26rem]">
          <div className="flex items-center justify-between border-b border-line bg-accent px-5 py-4">
            <div>
              <p className="font-display text-lg font-medium text-white">
                &#10022; AI Interview Copilot
              </p>
              <p className="text-xs text-white/75">
                Answers questions about {name}'s resume
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-2xl leading-none text-white/80 hover:text-white"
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
                    ? "ml-auto max-w-[85%] whitespace-pre-line rounded-lg bg-accent px-3 py-2 text-sm text-white"
                    : "mr-auto max-w-[85%] whitespace-pre-line rounded-lg bg-accent-tint px-3 py-2 text-sm text-ink"
                }
              >
                {m.role === "assistant" ? m.content.replace(/\*\*(.+?)\*\*/g, "$1") : m.content}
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

      {!open && teaser && (
        <div className="mb-3 ml-auto max-w-[17rem] rounded-xl border border-line bg-surface p-4 text-sm text-ink shadow-xl">
          <button
            onClick={() => setTeaser(false)}
            aria-label="Dismiss"
            className="float-right ml-2 text-ink-muted hover:text-ink"
          >
            &times;
          </button>
          <p className="font-medium">Interviewing {name}?</p>
          <p className="mt-1 text-ink-muted">
            Ask my AI copilot anything about her resume - experience, projects, skills.
          </p>
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={() => {
            setOpen((v) => !v);
            setTeaser(false);
          }}
          className={`flex items-center gap-2 rounded-full bg-accent px-5 py-4 text-base font-semibold text-white shadow-2xl ring-4 ring-highlight/40 transition-transform hover:scale-105 ${open ? "" : "copilot-glow"}`}
          aria-label={open ? "Close interview copilot" : "Open interview copilot"}
        >
          {open ? (
            <>&#10005; Close</>
          ) : (
            <>
              <span className="text-xl" aria-hidden="true">&#128172;</span>
              <span className="sm:hidden">Ask my AI Copilot</span>
              <span className="hidden sm:inline">Ask my AI Interview Copilot</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
