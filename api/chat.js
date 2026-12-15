export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: "GROQ_API_KEY is missing on this deployment" });
  }

  const { messages } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Invalid request body" });
  }

  const clean = messages
    .slice(-10)
    .filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string"
    )
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }));

  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content:
              "You are Spectra, the friendly AI tutor of the Spectrix learning website. Explain concepts simply, with short examples. Stay on learning topics.",
          },
          ...clean,
        ],
      }),
    });

    const data = await r.json();
    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      return res.status(502).json({
        error: "No reply from AI",
        detail: data?.error?.message || JSON.stringify(data),
      });
    }

    res.status(200).json({ reply });
  } catch (e) {
    res.status(500).json({ error: "Server error", detail: String(e) });
  }
}
