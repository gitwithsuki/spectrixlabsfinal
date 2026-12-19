import { useState, useRef, useEffect } from "react";
import "./Spectra.css";

type Message = { role: "user" | "assistant"; content: string };

function SparkIcon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#c4b5fd" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} d="M10 3l1.9 5.1L17 10l-5.1 1.9L10 17l-1.9-5.1L3 10l5.1-1.9L10 3z" />
      <path fill={`url(#${id})`} d="M18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9L18 14z" />
      <path fill={`url(#${id})`} d="M18.5 3l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6.6-1.4z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="#e2e8f0"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export default function Spectra() {
  const [ready, setReady] = useState(() =>
    document.documentElement.classList.contains("intro-done")
  );
  const [hint, setHint] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi, I'm Spectra, your AI tutor. What would you like to learn today?",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  // Wait until the intro animation is finished or skipped
  useEffect(() => {
    if (ready) return;
    const id = window.setInterval(() => {
      const done = document.documentElement.classList.contains("intro-done");
      const noIntroOnScreen = !document.querySelector(".intro-skip");
      if (done || noIntroOnScreen) {
        setReady(true);
        window.clearInterval(id);
      }
    }, 400);
    return () => window.clearInterval(id);
  }, [ready]);

  // Show the "Ask Spectra" label briefly when the button first appears
  useEffect(() => {
    if (!ready) return;
    const a = window.setTimeout(() => setHint(true), 900);
    const b = window.setTimeout(() => setHint(false), 6500);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [ready]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, loading]);

  // Press Escape to close the chat
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;

    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages([
        ...next,
        {
          role: "assistant",
          content: data.reply || "Sorry, something went wrong. Please try again.",
        },
      ]);
    } catch {
      setMessages([
        ...next,
        { role: "assistant", content: "Network error. Please try again." },
      ]);
    }
    setLoading(false);
  }

  if (!ready) return null;

  return (
    <>
      {open && (
        <div className="spectra-panel" role="dialog" aria-label="Spectra AI tutor">
          <div className="spectra-header">
            <span className="spectra-avatar">
              <SparkIcon id="spx-b" />
            </span>
            <div className="spectra-title">
              <strong>Spectra</strong>
              <small>AI Tutor · Online</small>
            </div>
            <button
              className="spectra-close"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="spectra-messages">
            {messages.map((m, i) => (
              <div key={i} className={`spectra-msg ${m.role}`}>
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="spectra-msg assistant spectra-typing" aria-label="Spectra is typing">
                <span />
                <span />
                <span />
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="spectra-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask Spectra anything..."
              aria-label="Message Spectra"
            />
            <button onClick={send} aria-label="Send message">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M3 11.5L20 4l-5.5 16-3-6.5L3 11.5z" fill="#fff" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <button
        className={`spectra-fab ${hint && !open ? "show-label" : ""}`}
        onClick={() => {
          setOpen(!open);
          setHint(false);
        }}
        aria-label={open ? "Close Spectra AI tutor" : "Open Spectra AI tutor chat"}
        aria-expanded={open}
      >
        <span className="spectra-inner">
          <span className="spectra-icon">
            {open ? <CloseIcon /> : <SparkIcon id="spx-a" />}
            {!open && <span className="spectra-dot" />}
          </span>
          {!open && <span className="spectra-label">Ask Spectra</span>}
        </span>
      </button>
    </>
  );
}
