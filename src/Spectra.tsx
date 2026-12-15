import { useState, useRef, useEffect } from "react";
import "./Spectra.css";

type Message = { role: "user" | "assistant"; content: string };

export default function Spectra() {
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

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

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

  return (
    <>
      {open && (
        <div className="spectra-panel">
          <div className="spectra-header">
            <span>✨ Spectra · AI Tutor</span>
            <button onClick={() => setOpen(false)} aria-label="Close">×</button>
          </div>
          <div className="spectra-messages">
            {messages.map((m, i) => (
              <div key={i} className={`spectra-msg ${m.role}`}>
                {m.content}
              </div>
            ))}
            {loading && <div className="spectra-msg assistant">Thinking...</div>}
            <div ref={endRef} />
          </div>
          <div className="spectra-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask Spectra..."
            />
            <button onClick={send}>Send</button>
          </div>
        </div>
      )}

      <button className="spectra-fab" onClick={() => setOpen(!open)}>
        ✨ Spectra
      </button>
    </>
  );
}
