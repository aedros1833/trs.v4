export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { system, userMessage, mode } = req.body;
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-5",
        max_tokens: 800,
        system,
        messages: [{ role: "user", content: userMessage }],
      }),
    });
    const data = await r.json();
    const text = data.content?.[0]?.text || "";
    if (mode === "flag") {
      try {
        const clean = text.replace(/```json|```/g, "").trim();
        return res.status(200).json({ type: "flag", data: JSON.parse(clean) });
      } catch {
        return res.status(200).json({ type: "flag", data: { suspicious: false, confidence: "low", reason: "Parse error", flaggedTips: [] } });
      }
    }
    return res.status(200).json({ type: "text", text });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
