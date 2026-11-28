module.exports = async (req, res) => {
  const allowed = ["https://koekenpan333.github.io", "https://ai-robot-html.vercel.app"];
  const origin = req.headers.origin;
  if (allowed.indexOf(origin) !== -1) res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "authorization, content-type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).end();
  try {
    const up = await fetch("https://api.z.ai/api/paas/v4/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": req.headers.authorization || "" },
      body: JSON.stringify(req.body)
    });
    const text = await up.text();
    res.status(up.status);
    res.setHeader("Content-Type", up.headers.get("content-type") || "application/json");
    res.send(text);
  } catch (e) {
    res.status(502).json({ error: { message: String(e) } });
  }
};
